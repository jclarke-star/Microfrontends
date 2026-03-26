-- Migration: Seed database with sample data

-- Artists
INSERT INTO artists (id, name, genre, formed_year, bio, image_url) VALUES
(1, 'Radiohead', 'Alternative Rock', 1985, 'Radiohead are an English rock band formed in Abingdon, Oxfordshire, in 1985. The band consists of Thom Yorke, brothers Jonny and Colin Greenwood, Ed O''Brien, and Philip Selway.', 'https://placehold.co/400x400/1e1b4b/c084fc?text=Radiohead'),
(2, 'Daft Punk', 'Electronic', 1993, 'Daft Punk were a French electronic music duo formed in 1993 in Paris by Thomas Bangalter and Guy-Manuel de Homem-Christo. They achieved popularity in the late 1990s as part of the French house movement.', 'https://placehold.co/400x400/581c87/fb923c?text=Daft+Punk'),
(3, 'Fleetwood Mac', 'Classic Rock', 1967, 'Fleetwood Mac are a British-American rock band, formed in London in 1967. The band have sold more than 120 million records worldwide, making them one of the world''s best-selling bands.', 'https://placehold.co/400x400/7e22ce/e9d5ff?text=Fleetwood+Mac'),
(4, 'Kendrick Lamar', 'Hip Hop', 2003, 'Kendrick Lamar Duckworth is an American rapper and songwriter. Often regarded as one of the most influential rappers of his generation, he is known for his progressive musical styles and introspective songwriting.', 'https://placehold.co/400x400/ea580c/faf5ff?text=Kendrick+Lamar'),
(5, 'Arctic Monkeys', 'Indie Rock', 2002, 'Arctic Monkeys are an English rock band formed in Sheffield in 2002. The group consists of Alex Turner, Jamie Cook, Matt Helders, and Nick O''Malley. Known for witty lyrics and evolving sound.', 'https://placehold.co/400x400/1e1b4b/d8b4fe?text=Arctic+Monkeys');

-- Albums
INSERT INTO albums (id, title, release_year, cover_url) VALUES
(1, 'OK Computer', 1997, 'https://placehold.co/300x300/1e1b4b/c084fc?text=OK+Computer'),
(2, 'In Rainbows', 2007, 'https://placehold.co/300x300/581c87/fb923c?text=In+Rainbows'),
(3, 'Kid A', 2000, 'https://placehold.co/300x300/7e22ce/e9d5ff?text=Kid+A'),
(4, 'Random Access Memories', 2013, 'https://placehold.co/300x300/581c87/fb923c?text=RAM'),
(5, 'Discovery', 2001, 'https://placehold.co/300x300/ea580c/faf5ff?text=Discovery'),
(6, 'Rumours', 1977, 'https://placehold.co/300x300/7e22ce/e9d5ff?text=Rumours'),
(7, 'To Pimp a Butterfly', 2015, 'https://placehold.co/300x300/ea580c/faf5ff?text=TPAB'),
(8, 'good kid, m.A.A.d city', 2012, 'https://placehold.co/300x300/1e1b4b/d8b4fe?text=GKMC'),
(9, 'Whatever People Say I Am, That''s What I''m Not', 2006, 'https://placehold.co/300x300/1e1b4b/c084fc?text=WPSIATWIN'),
(10, 'AM', 2013, 'https://placehold.co/300x300/581c87/fb923c?text=AM');

-- Artist-Album associations
INSERT INTO artist_album (artist_id, album_id) VALUES
(1, 1), -- Radiohead -> OK Computer
(1, 2), -- Radiohead -> In Rainbows
(1, 3), -- Radiohead -> Kid A
(2, 4), -- Daft Punk -> Random Access Memories
(2, 5), -- Daft Punk -> Discovery
(3, 6), -- Fleetwood Mac -> Rumours
(4, 7), -- Kendrick Lamar -> To Pimp a Butterfly
(4, 8), -- Kendrick Lamar -> good kid, m.A.A.d city
(5, 9), -- Arctic Monkeys -> WPSIATWIN
(5, 10); -- Arctic Monkeys -> AM

-- Songs for OK Computer (Album 1)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(1, 'Airbag', 284, 1),
(2, 'Paranoid Android', 386, 2),
(3, 'Subterranean Homesick Alien', 272, 3),
(4, 'Exit Music (For a Film)', 260, 4),
(5, 'Let Down', 295, 5),
(6, 'Karma Police', 264, 6);

-- Songs for In Rainbows (Album 2)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(7, '15 Step', 237, 1),
(8, 'Bodysnatchers', 242, 2),
(9, 'Nude', 255, 3),
(10, 'Weird Fishes/Arpeggi', 318, 4),
(11, 'All I Need', 228, 5),
(12, 'Reckoner', 290, 6);

-- Songs for Kid A (Album 3)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(13, 'Everything in Its Right Place', 252, 1),
(14, 'Kid A', 267, 2),
(15, 'The National Anthem', 350, 3),
(16, 'How to Disappear Completely', 346, 4),
(17, 'Idioteque', 303, 5);

-- Songs for Random Access Memories (Album 4)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(18, 'Give Life Back to Music', 275, 1),
(19, 'The Game of Love', 321, 2),
(20, 'Giorgio by Moroder', 544, 3),
(21, 'Instant Crush', 337, 4),
(22, 'Get Lucky', 369, 5),
(23, 'Doin'' It Right', 251, 6);

-- Songs for Discovery (Album 5)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(24, 'One More Time', 320, 1),
(25, 'Aerodynamic', 213, 2),
(26, 'Digital Love', 301, 3),
(27, 'Harder, Better, Faster, Stronger', 226, 4),
(28, 'Something About Us', 233, 5);

-- Songs for Rumours (Album 6)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(29, 'Second Hand News', 163, 1),
(30, 'Dreams', 253, 2),
(31, 'Never Going Back Again', 134, 3),
(32, 'Don''t Stop', 190, 4),
(33, 'Go Your Own Way', 217, 5),
(34, 'The Chain', 270, 6),
(35, 'Gold Dust Woman', 296, 7);

-- Songs for To Pimp a Butterfly (Album 7)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(36, 'Wesley''s Theory', 289, 1),
(37, 'King Kunta', 234, 2),
(38, 'Alright', 219, 3),
(39, 'The Blacker the Berry', 330, 4),
(40, 'How Much a Dollar Cost', 265, 5);

-- Songs for good kid, m.A.A.d city (Album 8)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(41, 'Sherane a.k.a Master Splinter''s Daughter', 268, 1),
(42, 'Bitch, Don''t Kill My Vibe', 312, 2),
(43, 'Money Trees', 387, 3),
(44, 'Swimming Pools (Drank)', 313, 4),
(45, 'm.A.A.d city', 350, 5);

-- Songs for WPSIATWIN (Album 9)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(46, 'The View from the Afternoon', 228, 1),
(47, 'I Bet You Look Good on the Dancefloor', 173, 2),
(48, 'Fake Tales of San Francisco', 178, 3),
(49, 'A Certain Romance', 318, 4),
(50, 'When the Sun Goes Down', 211, 5);

-- Songs for AM (Album 10)
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(51, 'Do I Wanna Know?', 272, 1),
(52, 'R U Mine?', 200, 2),
(53, 'One for the Road', 207, 3),
(54, 'Arabella', 207, 4),
(55, 'Why''d You Only Call Me When You''re High?', 162, 5);

-- Album-Song associations
INSERT INTO album_song (album_id, song_id) VALUES
-- OK Computer
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6),
-- In Rainbows
(2, 7), (2, 8), (2, 9), (2, 10), (2, 11), (2, 12),
-- Kid A
(3, 13), (3, 14), (3, 15), (3, 16), (3, 17),
-- Random Access Memories
(4, 18), (4, 19), (4, 20), (4, 21), (4, 22), (4, 23),
-- Discovery
(5, 24), (5, 25), (5, 26), (5, 27), (5, 28),
-- Rumours
(6, 29), (6, 30), (6, 31), (6, 32), (6, 33), (6, 34), (6, 35),
-- To Pimp a Butterfly
(7, 36), (7, 37), (7, 38), (7, 39), (7, 40),
-- good kid, m.A.A.d city
(8, 41), (8, 42), (8, 43), (8, 44), (8, 45),
-- WPSIATWIN
(9, 46), (9, 47), (9, 48), (9, 49), (9, 50),
-- AM
(10, 51), (10, 52), (10, 53), (10, 54), (10, 55);
