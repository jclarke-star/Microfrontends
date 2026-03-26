-- Migration: Seed 10 additional artists with albums and songs

-- Artists (IDs 6–15)
INSERT INTO artists (id, name, genre, formed_year, bio, image_url) VALUES
(6,  'The Beatles',             'Rock',             1960, 'The Beatles were an English rock band formed in Liverpool in 1960, comprising John Lennon, Paul McCartney, George Harrison, and Ringo Starr. They are regarded as the most influential band in history.',          'https://placehold.co/400x400/1e1b4b/c084fc?text=The+Beatles'),
(7,  'Pink Floyd',              'Progressive Rock',  1965, 'Pink Floyd were an English rock band formed in London in 1965. Distinguished by their use of philosophical lyrics, sonic experimentation, and elaborate live shows, they became one of the best-selling music artists of all time.',  'https://placehold.co/400x400/0f172a/38bdf8?text=Pink+Floyd'),
(8,  'Taylor Swift',            'Pop',               2003, 'Taylor Alison Swift is an American singer-songwriter. Her discography spans multiple genres including country, pop, folk, and alternative. She is one of the best-selling music artists of all time with over 200 million records sold.', 'https://placehold.co/400x400/fdf2f8/ec4899?text=Taylor+Swift'),
(9,  'The Weeknd',              'R&B',               2009, 'Abel Makkonen Tesfaye, known professionally as The Weeknd, is a Canadian singer, songwriter, and record producer. His music blends R&B, synth-pop, new wave, and post-disco with dark lyrical themes.', 'https://placehold.co/400x400/0c0a09/ef4444?text=The+Weeknd'),
(10, 'Nirvana',                 'Grunge',            1987, 'Nirvana were an American rock band formed in Aberdeen, Washington in 1987 by vocalist and guitarist Kurt Cobain and bassist Krist Novoselic. Their arrival on the mainstream marked the popularisation of alternative rock.', 'https://placehold.co/400x400/1e3a5f/fbbf24?text=Nirvana'),
(11, 'Red Hot Chili Peppers',   'Alternative Rock',  1983, 'Red Hot Chili Peppers are an American rock band formed in Los Angeles in 1983. Their distinctive sound blends funk rock, punk rock, and psychedelic rock. They are one of the best-selling bands of all time with over 80 million records sold.', 'https://placehold.co/400x400/7f1d1d/fca5a5?text=RHCP'),
(12, 'Eminem',                  'Hip Hop',           1996, 'Marshall Bruce Mathers III, known professionally as Eminem, is an American rapper, songwriter, and record producer. He is credited with popularising hip hop in middle America and is frequently cited as one of the greatest rappers of all time.', 'https://placehold.co/400x400/1c1917/d6d3d1?text=Eminem'),
(13, 'Bob Dylan',               'Folk Rock',         1961, 'Bob Dylan is an American singer-songwriter, author and visual artist. Often regarded as one of the greatest songwriters of all time, Dylan has been a major figure in popular culture for more than 60 years.', 'https://placehold.co/400x400/292524/a8a29e?text=Bob+Dylan'),
(14, 'Beyoncé',                 'R&B',               1997, 'Beyoncé Giselle Knowles-Carter is an American singer, songwriter, and businesswoman. Regarded as one of the greatest entertainers of all time, she has sold over 100 million records worldwide and won 32 Grammy Awards.', 'https://placehold.co/400x400/713f12/fde68a?text=Beyonce'),
(15, 'Led Zeppelin',            'Hard Rock',         1968, 'Led Zeppelin were an English rock band formed in London in 1968, comprising vocalist Robert Plant, guitarist Jimmy Page, bassist John Paul Jones, and drummer John Bonham. Widely considered one of the greatest and most influential rock bands in history.', 'https://placehold.co/400x400/1c1917/fb923c?text=Led+Zeppelin');

-- Albums (IDs 11–30, 2 per artist)
INSERT INTO albums (id, title, release_year, cover_url) VALUES
(11, 'Abbey Road',                                   1969, 'https://placehold.co/300x300/1e1b4b/c084fc?text=Abbey+Road'),
(12, 'Sgt. Pepper''s Lonely Hearts Club Band',       1967, 'https://placehold.co/300x300/0f172a/38bdf8?text=Sgt+Peppers'),
(13, 'The Dark Side of the Moon',                    1973, 'https://placehold.co/300x300/0f172a/38bdf8?text=Dark+Side'),
(14, 'The Wall',                                     1979, 'https://placehold.co/300x300/1c1917/d6d3d1?text=The+Wall'),
(15, '1989',                                         2014, 'https://placehold.co/300x300/fdf2f8/ec4899?text=1989'),
(16, 'Folklore',                                     2020, 'https://placehold.co/300x300/e7e5e4/44403c?text=Folklore'),
(17, 'After Hours',                                  2020, 'https://placehold.co/300x300/0c0a09/ef4444?text=After+Hours'),
(18, 'Starboy',                                      2016, 'https://placehold.co/300x300/1c1917/fbbf24?text=Starboy'),
(19, 'Nevermind',                                    1991, 'https://placehold.co/300x300/1e3a5f/fbbf24?text=Nevermind'),
(20, 'In Utero',                                     1993, 'https://placehold.co/300x300/374151/f9fafb?text=In+Utero'),
(21, 'Californication',                              1999, 'https://placehold.co/300x300/7f1d1d/fca5a5?text=Californication'),
(22, 'Blood Sugar Sex Magik',                        1991, 'https://placehold.co/300x300/450a0a/fecaca?text=BSSM'),
(23, 'The Marshall Mathers LP',                      2000, 'https://placehold.co/300x300/1c1917/d6d3d1?text=MMLP'),
(24, 'The Slim Shady LP',                            1999, 'https://placehold.co/300x300/292524/f5f5f4?text=Slim+Shady'),
(25, 'Highway 61 Revisited',                         1965, 'https://placehold.co/300x300/292524/a8a29e?text=Highway+61'),
(26, 'Blood on the Tracks',                          1975, 'https://placehold.co/300x300/78350f/fde68a?text=Blood+Tracks'),
(27, 'Lemonade',                                     2016, 'https://placehold.co/300x300/713f12/fde68a?text=Lemonade'),
(28, 'Dangerously in Love',                          2003, 'https://placehold.co/300x300/3b1a78/e9d5ff?text=Dangerously'),
(29, 'Led Zeppelin IV',                              1971, 'https://placehold.co/300x300/1c1917/fb923c?text=Zeppelin+IV'),
(30, 'Physical Graffiti',                            1975, 'https://placehold.co/300x300/292524/fbbf24?text=Phys+Graffiti');

-- Artist-Album associations
INSERT INTO artist_album (artist_id, album_id) VALUES
(6,  11), -- The Beatles        -> Abbey Road
(6,  12), -- The Beatles        -> Sgt. Pepper's
(7,  13), -- Pink Floyd         -> The Dark Side of the Moon
(7,  14), -- Pink Floyd         -> The Wall
(8,  15), -- Taylor Swift       -> 1989
(8,  16), -- Taylor Swift       -> Folklore
(9,  17), -- The Weeknd         -> After Hours
(9,  18), -- The Weeknd         -> Starboy
(10, 19), -- Nirvana            -> Nevermind
(10, 20), -- Nirvana            -> In Utero
(11, 21), -- RHCP               -> Californication
(11, 22), -- RHCP               -> Blood Sugar Sex Magik
(12, 23), -- Eminem             -> The Marshall Mathers LP
(12, 24), -- Eminem             -> The Slim Shady LP
(13, 25), -- Bob Dylan          -> Highway 61 Revisited
(13, 26), -- Bob Dylan          -> Blood on the Tracks
(14, 27), -- Beyoncé            -> Lemonade
(14, 28), -- Beyoncé            -> Dangerously in Love
(15, 29), -- Led Zeppelin       -> Led Zeppelin IV
(15, 30); -- Led Zeppelin       -> Physical Graffiti

-- Songs for Abbey Road (album 11), IDs 56–60
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(56, 'Come Together',       259, 1),
(57, 'Something',           182, 2),
(58, 'Here Comes the Sun',  185, 3),
(59, 'Because',             165, 4),
(60, 'Golden Slumbers',      91, 5);

-- Songs for Sgt. Pepper's (album 12), IDs 61–65
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(61, 'Sgt. Pepper''s Lonely Hearts Club Band', 122, 1),
(62, 'With a Little Help from My Friends',     163, 2),
(63, 'Lucy in the Sky with Diamonds',          209, 3),
(64, 'Getting Better',                         169, 4),
(65, 'A Day in the Life',                      337, 5);

-- Songs for The Dark Side of the Moon (album 13), IDs 66–70
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(66, 'Speak to Me / Breathe', 236, 1),
(67, 'On the Run',            226, 2),
(68, 'Time',                  421, 3),
(69, 'The Great Gig in the Sky', 284, 4),
(70, 'Money',                 382, 5);

-- Songs for The Wall (album 14), IDs 71–75
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(71, 'Another Brick in the Wall, Pt. 1', 215, 1),
(72, 'Another Brick in the Wall, Pt. 2', 239, 2),
(73, 'Comfortably Numb',                 382, 3),
(74, 'Hey You',                          283, 4),
(75, 'Run Like Hell',                    271, 5);

-- Songs for 1989 (album 15), IDs 76–80
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(76, 'Shake It Off',    219, 1),
(77, 'Blank Space',     231, 2),
(78, 'Style',           231, 3),
(79, 'Bad Blood',       211, 4),
(80, 'Wildest Dreams',  220, 5);

-- Songs for Folklore (album 16), IDs 81–85
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(81, 'the 1',    210, 1),
(82, 'cardigan', 239, 2),
(83, 'exile',    288, 3),
(84, 'august',   261, 4),
(85, 'betty',    294, 5);

-- Songs for After Hours (album 17), IDs 86–90
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(86, 'Alone Again',       237, 1),
(87, 'Too Late',          239, 2),
(88, 'Hardest to Love',   213, 3),
(89, 'Scared to Live',    213, 4),
(90, 'Blinding Lights',   200, 5);

-- Songs for Starboy (album 18), IDs 91–95
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(91, 'Starboy',       230, 1),
(92, 'Party Monster', 248, 2),
(93, 'False Alarm',   220, 3),
(94, 'Reminder',      219, 4),
(95, 'Die for You',   260, 5);

-- Songs for Nevermind (album 19), IDs 96–100
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(96,  'Smells Like Teen Spirit', 301, 1),
(97,  'In Bloom',                254, 2),
(98,  'Come as You Are',         219, 3),
(99,  'Lithium',                 257, 4),
(100, 'Polly',                   175, 5);

-- Songs for In Utero (album 20), IDs 101–105
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(101, 'Serve the Servants',       196, 1),
(102, 'Scentless Apprentice',     228, 2),
(103, 'Heart-Shaped Box',         281, 3),
(104, 'Frances Farmer Will Have Her Revenge on Seattle', 264, 4),
(105, 'Dumb',                     148, 5);

-- Songs for Californication (album 21), IDs 106–110
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(106, 'Around the World', 238, 1),
(107, 'Californication',  330, 2),
(108, 'Scar Tissue',      217, 3),
(109, 'Otherside',        255, 4),
(110, 'Road Trippin''',   206, 5);

-- Songs for Blood Sugar Sex Magik (album 22), IDs 111–115
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(111, 'The Power of Equality', 236, 1),
(112, 'If You Have to Ask',    210, 2),
(113, 'Breaking the Girl',     296, 3),
(114, 'Under the Bridge',      264, 4),
(115, 'Give It Away',          268, 5);

-- Songs for The Marshall Mathers LP (album 23), IDs 116–120
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(116, 'Kill You',           261, 1),
(117, 'Stan',               425, 2),
(118, 'The Way I Am',       291, 3),
(119, 'The Real Slim Shady', 284, 4),
(120, 'Marshall Mathers',   337, 5);

-- Songs for The Slim Shady LP (album 24), IDs 121–125
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(121, 'My Name Is',                    268, 1),
(122, 'Role Model',                    261, 2),
(123, 'Guilty Conscience',             224, 3),
(124, 'Brain Damage',                  224, 4),
(125, 'Just Don''t Give a F***',       261, 5);

-- Songs for Highway 61 Revisited (album 25), IDs 126–130
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(126, 'Like a Rolling Stone',                          369, 1),
(127, 'Tombstone Blues',                               360, 2),
(128, 'It Takes a Lot to Laugh, It Takes a Train to Cry', 229, 3),
(129, 'Ballad of a Thin Man',                          358, 4),
(130, 'Highway 61 Revisited',                          211, 5);

-- Songs for Blood on the Tracks (album 26), IDs 131–135
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(131, 'Tangled Up in Blue',       318, 1),
(132, 'Simple Twist of Fate',     299, 2),
(133, 'You''re a Big Girl Now',   330, 3),
(134, 'Idiot Wind',               475, 4),
(135, 'If You See Her, Say Hello', 268, 5);

-- Songs for Lemonade (album 27), IDs 136–140
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(136, 'Pray You Catch Me', 236, 1),
(137, 'Hold Up',           220, 2),
(138, 'Don''t Hurt Yourself', 233, 3),
(139, 'Sorry',             220, 4),
(140, 'Formation',         226, 5);

-- Songs for Dangerously in Love (album 28), IDs 141–145
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(141, 'Crazy in Love',         236, 1),
(142, 'Naughty Girl',          218, 2),
(143, 'Baby Boy',              246, 3),
(144, 'Me, Myself and I',      264, 4),
(145, 'Dangerously in Love 2', 298, 5);

-- Songs for Led Zeppelin IV (album 29), IDs 146–150
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(146, 'Black Dog',              296, 1),
(147, 'Rock and Roll',          220, 2),
(148, 'The Battle of Evermore', 351, 3),
(149, 'Stairway to Heaven',     482, 4),
(150, 'Misty Mountain Hop',     277, 5);

-- Songs for Physical Graffiti (album 30), IDs 151–155
INSERT INTO songs (id, title, duration_seconds, track_number) VALUES
(151, 'Custard Pie',          254, 1),
(152, 'The Rover',            257, 2),
(153, 'In My Time of Dying',  666, 3),
(154, 'Houses of the Holy',   244, 4),
(155, 'Kashmir',              507, 5);

-- Album-Song associations
INSERT INTO album_song (album_id, song_id) VALUES
-- Abbey Road
(11, 56), (11, 57), (11, 58), (11, 59), (11, 60),
-- Sgt. Pepper's
(12, 61), (12, 62), (12, 63), (12, 64), (12, 65),
-- The Dark Side of the Moon
(13, 66), (13, 67), (13, 68), (13, 69), (13, 70),
-- The Wall
(14, 71), (14, 72), (14, 73), (14, 74), (14, 75),
-- 1989
(15, 76), (15, 77), (15, 78), (15, 79), (15, 80),
-- Folklore
(16, 81), (16, 82), (16, 83), (16, 84), (16, 85),
-- After Hours
(17, 86), (17, 87), (17, 88), (17, 89), (17, 90),
-- Starboy
(18, 91), (18, 92), (18, 93), (18, 94), (18, 95),
-- Nevermind
(19, 96), (19, 97), (19, 98), (19, 99), (19, 100),
-- In Utero
(20, 101), (20, 102), (20, 103), (20, 104), (20, 105),
-- Californication
(21, 106), (21, 107), (21, 108), (21, 109), (21, 110),
-- Blood Sugar Sex Magik
(22, 111), (22, 112), (22, 113), (22, 114), (22, 115),
-- The Marshall Mathers LP
(23, 116), (23, 117), (23, 118), (23, 119), (23, 120),
-- The Slim Shady LP
(24, 121), (24, 122), (24, 123), (24, 124), (24, 125),
-- Highway 61 Revisited
(25, 126), (25, 127), (25, 128), (25, 129), (25, 130),
-- Blood on the Tracks
(26, 131), (26, 132), (26, 133), (26, 134), (26, 135),
-- Lemonade
(27, 136), (27, 137), (27, 138), (27, 139), (27, 140),
-- Dangerously in Love
(28, 141), (28, 142), (28, 143), (28, 144), (28, 145),
-- Led Zeppelin IV
(29, 146), (29, 147), (29, 148), (29, 149), (29, 150),
-- Physical Graffiti
(30, 151), (30, 152), (30, 153), (30, 154), (30, 155);
