# What in this project belongs to others

The program in `src/`, `next/`, `tools/` and `workshop/`, the sounds, the story, the cars and
the sights of Osaka, Kyoto and Kobe were made for this game. Everything else:

| What | Files here | Licence | Credit |
|---|---|---|---|
| Streets, crossings, signals, shops, car parks | `data/tokyo.json osaka.json kyoto.json kobe.json yodo.json` | **ODbL 1.0**: the map files are a database derived from OpenStreetMap and stay under this licence | © OpenStreetMap contributors, https://www.openstreetmap.org/copyright |
| Building heights in Tokyo | in `data/tokyo.json` | CC BY 4.0 | 3D都市モデル（Project PLATEAU）東京都23区 (MLIT), processed, by way of indigo-lab/plateau-lod2-mvt |
| Lorries, buses, ambulances, motorcycles, helicopter, people, street furniture, cabins, nine Tokyo landmarks, wall and ground pictures | `data/m_*.json`, `data/*.webp`, `data/*.jpg` | MIT; some landmarks build on PLATEAU (PDL 1.0) and OpenStreetMap (ODbL) | © 2026 Kei Nakayama, kexi/tokyo-od-game (`kexi-tokyo-od-game-MIT.txt`) |
| Railway lines in Tokyo | in `data/tokyo.json` | MIT | © 2019-2026 Akihiko Kusanagi, nagix/mini-tokyo-3d (`mini-tokyo-3d-MIT.txt`) |
| Railways in Osaka, Kyoto, Kobe and between them | in the map files | CC BY 4.0 | Seo-4d696b75/station_database, from data of the Ministry of Land, Infrastructure, Transport and Tourism, processed |
| Town blocks and addresses | in the map files | CC BY 4.0 | geolonia/japanese-addresses, processed |
| Shop floors in Umeda, streets of Umeda and Dotonbori | in `data/osaka.json` | CC BY 4.0 and ODbL 1.0 | chihgeorge/maze-game (`maze-game-LICENCE.md`), 大阪市「梅田地区バリアフリーマップ」, processed |
| Coast and blocks of Kobe | in `data/kobe.json` | CC BY 4.0 | 出典：「令和2年国勢調査 小地域（町丁・字等別）境界データ」（e-Stat）を加工して作成 (`e-stat-boundary-2020-LICENSE-DATA.txt`) |
| Street trees in Tokyo | in `data/tokyo.json` | CC BY 4.0 | 東京都建設局「都道の街路樹」 |
| Fire stations in Tokyo | in `src/posts.js` | CC BY | Tokyo Fire Department open data, processed |
| Recorded voices (computer voices, no real person) | `data/vox_*.mp3`, `data/vox.json`, `data/story.json` | terms of VOICEVOX Nemo, https://voicevox.hiroshiba.jp/nemo/term/ | **VOICEVOX Nemo** |
| Drawing library | installed by npm, bundled into `game.js` | MIT | © 2010-2025 three.js authors (`three-MIT.txt`) |
| Unpacking | installed by npm, bundled into `game.js` | MIT | © 2026 Arjun Barrett, fflate (`fflate-MIT.txt`) |
| Last step of the picture: enlarging it along the edges | `CRISP` in `src/gfx.js`, rewritten after the EASU step | MIT | © 2021 Advanced Micro Devices, Inc., FidelityFX Super Resolution 1 (`amd-fsr1-MIT.txt`) |
| Lettering | `site/barlow-*.woff2`, `site/yuji-boku.woff2` on the public page, elsewhere loaded from Google Fonts | SIL Open Font Licence | Barlow Semi Condensed (`barlow-OFL.txt`), Yuji Boku (`yuji-boku-OFL.txt`); Noto Sans on a shop sign and emergency vehicles, M PLUS Rounded 1c on number plates and emergency vehicles, Archivo on emergency vehicles, all three as part of the pictures |

Sources of fares, prices, fines and texts are listed on the About page (`tAbout()` in `src/main.js`)
and in `docs/`.
