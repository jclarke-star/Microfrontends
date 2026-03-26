/**
 * Cloudflare "Vertical Microfrontend" Router
 *
 * Based on the official Cloudflare microfrontend template:
 * https://github.com/cloudflare/templates/tree/main/microfrontend-template
 *
 * Routes requests to separate Worker services based on configurable path expressions,
 * while handling all URL rewriting needed to make multiple apps appear as a unified application.
 */
import { env } from "cloudflare:workers";

const DEFAULT_ASSET_PREFIXES = [
  "/assets/",
  "/static/",
  "/build/",
  "/_astro/",
  "/_next",
  "/fonts/",
];

function buildAssetPrefixes(envObj: typeof env = env): string[] {
  const defaults = [...DEFAULT_ASSET_PREFIXES];
  if (
    "ASSET_PREFIXES" in envObj &&
    typeof (envObj as any).ASSET_PREFIXES === "string"
  ) {
    try {
      const custom = JSON.parse((envObj as any).ASSET_PREFIXES);
      if (Array.isArray(custom)) {
        const normalized = custom
          .filter((p): p is string => typeof p === "string" && p.trim() !== "")
          .map((p) => {
            let n = p.trim();
            if (!n.startsWith("/")) n = "/" + n;
            if (!n.endsWith("/")) n = n + "/";
            return n;
          });
        return [...new Set([...defaults, ...normalized])];
      }
    } catch (e) {
      console.warn(`Failed to parse ASSET_PREFIXES: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  return defaults;
}

type RouteConfig = { binding: string; path: string; preload?: boolean };
type RoutesConfig = { smoothTransitions?: boolean; routes: RouteConfig[] };
type CompiledRoute = {
  expr: string;
  binding: Fetcher;
  preload?: boolean;
  re: RegExp;
  isStaticMount: boolean;
  staticMount?: string;
  baseSpecificity: number;
};

function hasAssetPrefix(path: string, assetPrefixes: string[]): boolean {
  return assetPrefixes.some((p) => path.startsWith(p));
}

function normalizePath(path: string): string {
  if (!path.startsWith("/")) path = "/" + path;
  if (path !== "/" && path.endsWith("/")) path = path.slice(0, -1);
  return path;
}

function escapeRegexLiteral(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function unescapePathLiterals(s: string): string {
  return s.replace(/\\(.)/g, "$1");
}

function segmentToRegex(segmentExpr: string): string {
  let out = "";
  let i = 0;
  while (i < segmentExpr.length) {
    const ch = segmentExpr[i];
    if (ch === "\\") {
      if (i + 1 < segmentExpr.length) {
        out += escapeRegexLiteral(segmentExpr[i + 1]);
        i += 2;
      } else { i += 1; }
      continue;
    }
    if (ch === ":") {
      const nameMatch = segmentExpr.slice(i).match(/^:([A-Za-z0-9_]+)/);
      if (!nameMatch) throw new Error(`Invalid param in segment: "${segmentExpr}"`);
      const name = nameMatch[1];
      i += 1 + name.length;
      if (segmentExpr[i] === "(") {
        let depth = 0, j = i;
        for (; j < segmentExpr.length; j++) {
          const c = segmentExpr[j];
          if (c === "\\" && j + 1 < segmentExpr.length) { j++; continue; }
          if (c === "(") depth++;
          if (c === ")") { depth--; if (depth === 0) break; }
        }
        if (j >= segmentExpr.length) throw new Error(`Unclosed (...) in segment: "${segmentExpr}"`);
        const inner = segmentExpr.slice(i + 1, j);
        out += `(${unescapePathLiterals(inner)})`;
        i = j + 1;
      } else {
        out += "([^/]+)";
      }
      continue;
    }
    out += escapeRegexLiteral(ch);
    i++;
  }
  return out;
}

function computeBaseSpecificity(expr: string): number {
  const idx = expr.indexOf(":");
  return (idx === -1 ? expr : expr.slice(0, idx)).length;
}

function compilePathExpr(exprRaw: string) {
  const expr = normalizePath(exprRaw.trim());
  const isStaticMount = !expr.includes(":") && !expr.includes("(") && !expr.includes(")") && !expr.includes("\\");
  if (isStaticMount) {
    const re = new RegExp(`^(${escapeRegexLiteral(expr)})(?:/.*)?$`);
    return { re, isStaticMount: true, staticMount: expr };
  }
  const parts = expr.split("/").filter(Boolean);
  const last = parts[parts.length - 1] ?? "";
  const mStarPlus = last.match(/^:([A-Za-z0-9_]+)([*+])$/);
  let mountPattern = "^/";
  for (let i = 0; i < parts.length; i++) {
    if (mStarPlus && i === parts.length - 1) break;
    mountPattern += segmentToRegex(parts[i]);
    if (i < parts.length - 1 && !(mStarPlus && i === parts.length - 2)) mountPattern += "/";
  }
  mountPattern = mountPattern.replace(/\/$/, "");
  if (mStarPlus) {
    return mStarPlus[2] === "*"
      ? { re: new RegExp(`^(${mountPattern})(?:/.*)?$`), isStaticMount: false }
      : { re: new RegExp(`^(${mountPattern})/.+$`), isStaticMount: false };
  }
  return { re: new RegExp(`^(${mountPattern})(?:/.*)?$`), isStaticMount: false };
}

class AllAttributesRewriter {
  constructor(private mount: string, private assetPrefixes: string[]) {
    this.mount = normalizePath(mount);
  }
  private prependMount(path: string): string {
    return this.mount === "/" ? path : this.mount + path;
  }
  private isScopedToMount(path: string): boolean {
    if (this.mount === "/") return true;
    return path.startsWith(this.mount + "/");
  }
  element(el: Element) {
    const tagName = el.tagName?.toLowerCase();
    if (tagName === "link") {
      const rel = el.getAttribute("rel")?.toLowerCase();
      const href = el.getAttribute("href");
      if (rel && (rel.includes("icon") || rel.includes("shortcut")) && href) {
        if (href.startsWith("/") && !this.isScopedToMount(href)) {
          el.setAttribute("href", this.prependMount(href));
        }
      }
    }
    const commonAttrs = [
      "href", "src", "poster", "content", "action", "cite", "formaction",
      "manifest", "ping", "archive", "code", "codebase", "data", "url", "srcset",
      "data-src", "data-href", "data-url", "data-srcset", "data-background",
      "data-image", "data-link", "data-poster", "data-video", "data-audio",
      "component-url", "astro-component-url", "sveltekit-url", "renderer-url",
      "background", "xlink:href",
    ];
    for (const attrName of commonAttrs) {
      const val = el.getAttribute(attrName);
      if (!val) continue;
      if (attrName === "srcset") {
        const rewritten = val.split(",").map((src) => {
          const trimmed = src.trim();
          const parts = trimmed.split(/\s+/);
          const url = parts[0];
          if (url.startsWith("/") && !this.isScopedToMount(url) && hasAssetPrefix(url, this.assetPrefixes)) {
            return this.prependMount(url) + (parts[1] ? " " + parts[1] : "");
          }
          return trimmed;
        }).join(", ");
        if (rewritten !== val) el.setAttribute(attrName, rewritten);
        continue;
      }
      if (!val.startsWith("/")) continue;
      if (this.isScopedToMount(val)) continue;
      if (!hasAssetPrefix(val, this.assetPrefixes)) continue;
      el.setAttribute(attrName, this.prependMount(val));
    }
  }
}

class SmoothTransitionsInjector {
  private injected = false;
  element(el: Element) {
    if (this.injected) return;
    this.injected = true;
    el.append(`<style>@supports(view-transition-name:none){::view-transition-old(root),::view-transition-new(root){animation-duration:.3s;animation-timing-function:ease-in-out}main{view-transition-name:main-content}nav{view-transition-name:navigation}}</style>`, { html: true });
  }
}

class SpeculationRulesInjector {
  private injected = false;
  private rulesJson: string;
  constructor(preloadMounts: string[]) {
    this.rulesJson = JSON.stringify({ prefetch: [{ urls: preloadMounts }] });
  }
  element(el: Element) {
    if (this.injected) return;
    this.injected = true;
    el.append(`<script type="speculationrules">${this.rulesJson}</script>`, { html: true });
  }
}

class PreloadScriptInjector {
  private injected = false;
  private scriptPath: string;
  constructor(mountActual: string) {
    this.scriptPath = mountActual === "/" ? "/__mf-preload.js" : `${mountActual}/__mf-preload.js`;
  }
  element(el: Element) {
    if (this.injected) return;
    this.injected = true;
    el.append(`<script src="${this.scriptPath}" defer></script>`, { html: true });
  }
}

function cloneHeadersForTransform(original: Headers): Headers {
  const headers = new Headers(original);
  headers.delete("content-length");
  headers.delete("etag");
  headers.delete("content-encoding");
  return headers;
}

function rewriteLocation(location: string, mount: string, requestUrl: URL): string {
  mount = normalizePath(mount);
  try {
    const url = new URL(location, requestUrl.origin);
    if (url.origin === requestUrl.origin && url.pathname.startsWith("/")) {
      url.pathname = mount === "/" ? url.pathname : mount + url.pathname;
      return url.toString();
    }
  } catch {}
  return location;
}

function rewriteSetCookie(headers: Headers, mount: string) {
  mount = normalizePath(mount);
  const getSetCookie = (headers as any).getSetCookie as undefined | (() => string[]);
  if (!getSetCookie) return;
  const cookies = getSetCookie.call(headers);
  if (!cookies || cookies.length === 0) return;
  headers.delete("Set-Cookie");
  for (const cookie of cookies) {
    if (/;\s*Path=\//i.test(cookie)) {
      const newPath = mount === "/" ? "/" : `${mount}/`;
      headers.append("Set-Cookie", cookie.replace(/;\s*Path=\//i, `; Path=${newPath}`));
    } else {
      headers.append("Set-Cookie", cookie);
    }
  }
}

function getPreloadScriptResponse(preloadMounts: string[]): Response {
  const json = JSON.stringify(preloadMounts);
  const js = `(()=>{const routes=${json};const run=()=>{for(const p of routes){fetch(p,{method:"GET",credentials:"same-origin",cache:"default"}).catch(()=>{});}};if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",run,{once:true});}else{run();}})();`;
  return new Response(js, { status: 200, headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300" } });
}

function isChromiumBrowser(userAgent: string): boolean {
  if (!userAgent) return false;
  const ua = userAgent.toLowerCase();
  const hasChrome = ua.includes("chrome");
  const hasEdge = ua.includes("edg/");
  const hasOpera = ua.includes("opr/");
  const hasBrave = ua.includes("brave");
  const isFirefox = ua.includes("firefox");
  const isSafari = ua.includes("safari") && !ua.includes("chrome");
  return (hasChrome || hasEdge || hasOpera || hasBrave) && !isFirefox && !isSafari;
}

async function handleMountedApp(
  request: Request, upstream: Fetcher, mountActual: string, assetPrefixes: string[],
  options?: { smoothTransitions?: boolean; preloadStaticMounts?: string[] }
): Promise<Response> {
  mountActual = normalizePath(mountActual);
  const forwardUrl = new URL(request.url);
  if (mountActual !== "/") {
    if (forwardUrl.pathname === mountActual) {
      forwardUrl.pathname = "/";
    } else if (forwardUrl.pathname.startsWith(mountActual + "/")) {
      forwardUrl.pathname = forwardUrl.pathname.slice(mountActual.length) || "/";
    }
  }
  if (options?.preloadStaticMounts?.length && forwardUrl.pathname === "/__mf-preload.js") {
    return getPreloadScriptResponse(options.preloadStaticMounts);
  }
  const upstreamResp = await upstream.fetch(new Request(forwardUrl.toString(), request));
  const headers = new Headers(upstreamResp.headers);
  const contentType = headers.get("content-type") || "";
  if (upstreamResp.status >= 300 && upstreamResp.status < 400) {
    const loc = headers.get("location");
    if (loc) headers.set("location", rewriteLocation(loc, mountActual, new URL(request.url)));
    rewriteSetCookie(headers, mountActual);
    return new Response(null, { status: upstreamResp.status, headers });
  }
  if (contentType.includes("text/html")) {
    const htmlText = await upstreamResp.text();
    const headersOut = cloneHeadersForTransform(headers);
    rewriteSetCookie(headersOut, mountActual);
    const userAgent = request.headers.get("user-agent") || "";
    const isChromium = isChromiumBrowser(userAgent);
    const rewriter = new HTMLRewriter().on("*", new AllAttributesRewriter(mountActual, assetPrefixes));
    if (options?.smoothTransitions) rewriter.on("head", new SmoothTransitionsInjector());
    if (options?.preloadStaticMounts?.length) {
      if (isChromium) {
        rewriter.on("head", new SpeculationRulesInjector(options.preloadStaticMounts));
      } else {
        rewriter.on("body", new PreloadScriptInjector(mountActual));
      }
    }
    return rewriter.transform(new Response(htmlText, { status: upstreamResp.status, statusText: upstreamResp.statusText, headers: headersOut }));
  }
  if (contentType.includes("text/css")) {
    const cssText = await upstreamResp.text();
    const headersOut = cloneHeadersForTransform(headers);
    rewriteSetCookie(headersOut, mountActual);
    const cssMountPrefix = mountActual === "/" ? "" : mountActual;
    const prefixPattern = assetPrefixes.map((p) => p.slice(1, -1)).map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    const regex = new RegExp(`url\\(\\s*(['"]?)(/(?:${prefixPattern})/)`, "g");
    const rewrittenCss = cssText.replace(regex, `url($1${cssMountPrefix}$2`);
    return new Response(rewrittenCss, { status: upstreamResp.status, statusText: upstreamResp.statusText, headers: headersOut });
  }
  rewriteSetCookie(headers, mountActual);
  return new Response(upstreamResp.body, { status: upstreamResp.status, statusText: upstreamResp.statusText, headers });
}

function buildRoutes(envObj: typeof env = env) {
  if (!("ROUTES" in envObj) || typeof (envObj as any).ROUTES !== "string") {
    throw new Error("ROUTES environment variable is required.");
  }
  let parsed: any;
  try { parsed = JSON.parse((envObj as any).ROUTES); }
  catch (e) { throw new Error(`Failed to parse ROUTES: ${e instanceof Error ? e.message : String(e)}`); }
  const smoothTransitions = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed.smoothTransitions : undefined;
  const routeDefs: RouteConfig[] = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.routes) ? parsed.routes : [];
  if (!routeDefs.length) throw new Error("ROUTES must contain at least one route definition.");
  const compiled: CompiledRoute[] = [];
  for (const r of routeDefs) {
    if (!r.binding || !r.path) throw new Error(`Invalid route configuration: ${JSON.stringify(r)}`);
    const binding = (envObj as any)[r.binding];
    if (!binding || typeof binding.fetch !== "function") throw new Error(`Binding "${r.binding}" not found.`);
    const expr = normalizePath(r.path);
    const { re, isStaticMount, staticMount } = compilePathExpr(expr);
    compiled.push({ expr, binding: binding as Fetcher, preload: r.preload, re, isStaticMount, staticMount, baseSpecificity: computeBaseSpecificity(expr) });
  }
  compiled.sort((a, b) => b.baseSpecificity !== a.baseSpecificity ? b.baseSpecificity - a.baseSpecificity : b.expr.length - a.expr.length);
  return { routes: compiled, smoothTransitions };
}

export default {
  async fetch(request: Request, envParam?: typeof env): Promise<Response> {
    const envObj = envParam || env;
    const url = new URL(request.url);
    const { routes, smoothTransitions } = buildRoutes(envObj);
    let best: { route: CompiledRoute; mountActual: string; score: number } | null = null;
    let rootRoute: CompiledRoute | null = null;
    for (const route of routes) {
      if (route.staticMount === "/" || route.expr === "/") rootRoute = route;
      const m = route.re.exec(url.pathname);
      if (!m) continue;
      const mountActual = normalizePath(m[1]);
      const score = mountActual.length * 1000000 + route.baseSpecificity * 1000 + route.expr.length;
      if (!best || score > best.score) best = { route, mountActual, score };
    }
    const assetPrefixes = buildAssetPrefixes(envObj);
    if (!best && rootRoute) best = { route: rootRoute, mountActual: "/", score: 0 };
    if (!best) return new Response("Not found", { status: 404 });
    const preloadStaticMounts = routes
      .filter((r) => r.preload && r.isStaticMount && r.staticMount && r.staticMount !== best!.mountActual)
      .map((r) => r.staticMount!)
      .map(normalizePath);
    return handleMountedApp(request, best.route.binding, best.mountActual, assetPrefixes, {
      smoothTransitions,
      preloadStaticMounts: preloadStaticMounts.length ? preloadStaticMounts : undefined,
    });
  },
};
