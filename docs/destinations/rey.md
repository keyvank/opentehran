# Rey · شهر ری

26 guide stops in 16 streamed groups. Start at **Toghrol Tower** and walk through both pointed portals. Look up from the open cylinder to see the profile inside the folded brick crown. At **Cheshmeh Ali**, approach the carving from the near bank, circle west past the carpets and head north to the gate through the ramparts.

Other short walks:

- **Ibn Babawayh**: follow the cypress avenue east from Dehkhoda, through the side arcade to the Saduq courtyard. Continue south along the graves to Takhti’s green stone, or northeast to Hadi & Zeynab Khatoon.
- **Rey Old Bazaar**: follow the vaulted shops to the chaharsu, turn south to the Hazrati lane, then west along the carpet court. Bagh-e Tuti is across the lane south of the market.
- **Rashkan Park**: take the dirt path east to the broken south wall, then pass between the two towers and under the arch.
- **Naqareh Khaneh**: the switchback walk from the Amir Inanj foundations gains about 25 m. The Bibi Shahrbanu courtyard farther east is on much steeper ground.
- On the modern side, look for the steam locomotive by Shahr-e Rey metro, the shops around the Toghrol complex courtyard, Raga’s fan-shaped cinema lobby and the book display north of the fountain in Razi Park.

## References and limits

- Local `data/search.gz`, `/api/scene/{u}/{v}?buildings=2`, `web/assets/metro.json` and `web/assets/terrain.bin` supplied the POIs, path alignments, footprint checks and terrain. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. The bazaar follows the crossing at (3299, 12501); the existing Shah Abdol-Azim shrine and square use different in-game coordinates and retain their own models. Only the matching generic packet outlines are removed.
- [Toghrol Tower](https://en.wikipedia.org/wiki/Toghrol_Tower) and its gallery for the 24 folds, 11/16 m diameters, approximately 20 m height, interior holes and portals. [Rey](https://en.wikipedia.org/wiki/Rey,_Iran) and its gallery for the steam train, landscape and monument context.
- [Cheshmeh Ali](https://en.wikipedia.org/wiki/Cheshmeh-Ali_%28Shahr-e-Rey%29), [Qajar relief](https://en.wikipedia.org/wiki/Fath_Ali_shah_inscription_%28Cheshmeh-Ali%29), [Rey Castle](https://en.wikipedia.org/wiki/Rey_Castle), [Rashkan](https://en.wikipedia.org/wiki/Rashkan_Castle) and [Tabrak hill](https://fa.wikipedia.org/wiki/برج_نقاره‌خانه) for the relationships of the archaeological sites, materials, surviving forms and the distinction between the tower and lower foundations.
- [Ibn Babawayh](https://en.wikipedia.org/wiki/Ebn-e_Babooyeh) and its Takhti gallery image, [Bibi Shahrbanu](https://en.wikipedia.org/wiki/Bibi_Shahr_Banu_Shrine), [Javanmard](https://fa.wikipedia.org/wiki/آرامگاه_جوانمرد_قصاب), [Rey Bazaar](https://fa.wikipedia.org/wiki/بازار_شهر_ری) and [Raga](https://fa.wikipedia.org/wiki/پردیس_سینمایی_راگا) for architectural context, the two-lane market, traditional trades and three cinema halls.

The models, signs, textiles and relief are original procedural interpretations. Building dimensions outside the documented landmarks, archaeology, circulation, façades, textiles, park furniture and cemetery rows are illustrative. The relief abbreviates the court scene; no claim is made about the identities of disputed burials. Spring water and hanging rugs evoke historic use, not current flow. Hillside courtyards, paths and water follow the city terrain; the engine does not add a separate walking surface on roofs or stairs. Shrine interiors and cinema auditoria are closed. No remote assets are loaded.

Node checks used the actual street packets, metro doors and terrain, plus Three.js with a stand-in canvas for geometry checks. They covered all arrivals, selected walk-through routes, packet road centreline clearance, bounds, finite mesh attributes and distant hiding. Browser rendering and the final integrated street scene are checked centrally.
