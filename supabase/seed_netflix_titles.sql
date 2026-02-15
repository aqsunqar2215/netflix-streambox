insert into public.nf_titles (slug, title, synopsis, genre, maturity_rating, release_year, duration_label, poster_url, backdrop_url, video_url, featured_rank)
values
('midnight-circuit', 'Midnight Circuit', 'A renegade courier races through neon megacities to expose a corporate memory theft program.', 'Sci-Fi', '16+', 2025, '2h 03m', 'https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 1),
('atlas-of-ashes', 'Atlas of Ashes', 'Two estranged siblings cross a volcanic frontier to recover a map hidden in abandoned observatories.', 'Adventure', '13+', 2024, '1h 49m', 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 2),
('paper-kingdom', 'Paper Kingdom', 'A newsroom intern uncovers a state-level disinformation engine and risks everything to publish the truth.', 'Drama', '18+', 2026, '1h 56m', 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', 3),
('echoes-below', 'Echoes Below', 'A deep-sea crew hears impossible signals from beneath the trench where no light should survive.', 'Thriller', '16+', 2023, '2h 10m', 'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', 4),
('glass-frequency', 'Glass Frequency', 'An underground DJ collective transmits illegal broadcasts that trigger a city-wide awakening.', 'Music', '13+', 2025, '1h 38m', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 5),
('wild-meridian', 'Wild Meridian', 'A rescue pilot and a climatologist navigate storm corridors to evacuate isolated communities.', 'Action', '13+', 2022, '1h 44m', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 6),
('quiet-math', 'Quiet Math', 'A reclusive statistician discovers a pattern that predicts political violence before it happens.', 'Drama', '16+', 2021, '1h 52m', 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 7),
('last-harbor', 'Last Harbor', 'Smugglers and coast guards form an uneasy alliance after satellites fail over the northern ocean.', 'Thriller', '16+', 2020, '2h 01m', 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=600&q=80', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4', 8)
on conflict (slug)
do update set
  title = excluded.title,
  synopsis = excluded.synopsis,
  genre = excluded.genre,
  maturity_rating = excluded.maturity_rating,
  release_year = excluded.release_year,
  duration_label = excluded.duration_label,
  poster_url = excluded.poster_url,
  backdrop_url = excluded.backdrop_url,
  video_url = excluded.video_url,
  featured_rank = excluded.featured_rank;
