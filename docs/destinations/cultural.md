# Tehran cultural walks

`web/destinations/cultural-plan.js` provides 40 bilingual stops in 31 local
coordinate frames. Eight retain names already in `web/places.js` for merging:
Qasr Museum, Iranshahr Theater, Negarestan Garden, Moghadam Museum, Post Museum,
Malek Museum and Library, Museum of Peace and National Jewelry Treasury.

## What to visit

- **Qasr:** walk through the Markov-inspired brick portal, between the gardens
  and Café Loghanteh, then north to the pale political ward and its open court.
  The Qajar kiosk, history towers and south watchtower have separate approaches.
- **Iranshahr:** the Forum's south pool, gallery and terrace, the Artists Park
  sculpture walk, and the poster arcade at Iranshahr Theater.
- **Baharestan:** Negarestan Garden, Kamal-ol-Molk School Museum, Rouhi Café,
  National Arts Museum and Abolhasan Saba House Museum.
- **Historic centre:** Moghadam's two garden frontages and turret; Marble
  Palace and the Quran Museum; Malek's book cases, the Post Museum, Ebrat's
  round exercise court, Bank Sepah's coins, and the Peace Museum.
- **Ferdowsi and nearby streets:** National Jewelry Treasury, Bank Melli Museum,
  Sardar Asad Mansion, Argo Factory, Famouri House, Vahdat and Roudaki halls,
  Sangelaj Theater and Martyrs Museum.
- **East-central:** Eshratabad Pavilion, City Photo Museum, Reverse Glass
  Painting Museum, Iranian Calligraphy Museum, Malek Theater, International
  Dolls Museum, Darvazeh Dowlat's historic pumps, Iran Electricity Museum and
  Kanoon History Museum.

## References and limits

Base geography: the project's local OpenStreetMap-derived `data/search.gz`
names/coordinates, road and footprint packets from `/api/scene/{u}/{v}?buildings=2`
(© OpenStreetMap contributors), `web/assets/metro.json` and `web/assets/terrain.bin`.
The anchors are map points, not necessarily at building centres. Arrivals
are separate. The plan selects 51 specific mapped/infill outlines by centroid
or north-west bounds. Recheck these keys if the extraction changes.

Visual references consulted for massing and details:

- [Qasr Prison museum, gallery and history](https://en.wikipedia.org/wiki/Museum_of_the_Qasr_Prison)
- [Artists Forum](https://fa.wikipedia.org/wiki/خانه_هنرمندان_ایران),
  [Artists Park](https://fa.wikipedia.org/wiki/بوستان_هنرمندان),
  [Iranshahr Theater](https://fa.wikipedia.org/wiki/تماشاخانه_ایرانشهر)
- [Negarestan](https://fa.wikipedia.org/wiki/باغ_نگارستان),
  [Moghadam](https://fa.wikipedia.org/wiki/خانه_مقدم),
  [Malek](https://en.wikipedia.org/wiki/Malek_National_Museum_and_Library),
  [Communications Museum](https://fa.wikipedia.org/wiki/موزه_ارتباطات)
- [Marble Palace](https://en.wikipedia.org/wiki/Marble_Palace_(Tehran)),
  [Argo Factory](https://en.wikipedia.org/wiki/Argo_Factory),
  [Vahdat Hall](https://en.wikipedia.org/wiki/Vahdat_Hall),
  [Eshratabad](https://fa.wikipedia.org/wiki/عمارت_کلاه‌فرنگی_عشرت‌آباد)

The models, prints, sculptures, window patterns and displays are procedural
interpretations. Photos are not bundled. Heights and ornament are approximate.
At point-only and coarsely mapped sites (notably the Markov wing, Quran
Museum, Calligraphy Museum, Famouri and the two small museums by Darvazeh
Dowlat), space and orientation are inferred. Foyers and collections are
small playable exhibits, not surveyed interiors, and do not describe actual
access or current opening status. The Quran Museum represents the surface
entrance; no excavation or elevated player floors are required.

`cultural.js` lazily batches each court, hides distant groups, releases
geometry beyond the retention radius and ticks only nearby water jets.
`cultural-kit.js` shares materials and atlases across the courts, and
`cultural-exhibits.js` builds the small objects and displays.

Validation: Node syntax checks, local terrain with a stub canvas for Three.js
geometry, finite attributes, bounds, appearance/disappearance and all 40
approaches against the plan, surrounding packets and existing site/square
collisions. Checked a 0.75 m ring and 4 m forward at each spawn. The maximum
at those stops was 41 visible batch/point objects and 33,200 triangles for
this pack, before frustum culling. These checks do not cover browser rendering,
font shaping, lighting or moving traffic.
