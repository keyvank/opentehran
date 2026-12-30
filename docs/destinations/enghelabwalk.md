# Enghelab Street · خیابان انقلاب

The walk runs east from Enghelab Square to Imam Hossein Square. Its **5,164.68 m** centreline gives ten full 500 m sections and a final **164.68 m** approach. There are **89 bilingual guide arrivals**: one for each section and 78 for venues. A pin keeps the search coordinate even when the approach faces another side of its block.

## Route survey

The sources are the bundled OpenStreetMap-derived `data/graph.gz`, `data/search.gz` (the `[names, pois]` arrays), `data/scene.pack` and `web/assets/bridges.json`, in the metre grid described by `src/map.rs`. Square centres follow `web/square-plan.js`.

* Join class 6, flags 3 ways by vertex ID. Keep name 29 (Enqelab-e Eslami Street), 14570 (the College flyover) and 14571 (Roshandelan Bridge). The lower, parallel class 5/4 service streets, including name 14572, do not add to the length.
* Order the two carriageways west to east on each side of Ferdowsi. The west pair has endpoints 243–293498 and 262–293517. The east pair has endpoints 34279–123242 and 127899–293. The joins are on the Enghelab loop (25), Ferdowsi loop (24955) and Imam Hossein underpass approaches (14383).
* Interpolate the opposing way at each distinct easting and average the two northings. Use the mean easting at the split ends. Connect the resulting median via the three public square centres, finishing on the surface rather than following the tunnel east. The broken-line sum is 5,164.684 m. `route.js` omits intermediate points within 3 cm of a straight run, changing the sum by 2 mm. Section cuts interpolate cumulative distance. This is a street survey; individual pavement routes around islands and ramps vary.

| Start (m) | X, Z (m) | Guide approach | Other arrivals in the section |
|---:|---|---|---|
| 0 | −799, −106 | Enghelab Book Market | Golzar Book Market, Shila, Kharazmi Restaurant, Sooremehr Book Shop, Javid Bookshop, Kashefan Book Bank, Sanei Bookshop, 2000 Bookstore, Malekan Books, Ketabshahr Iran · Young Readers, Jeihoon Bookstore, Chatr Book Store, Andisheh Ehsan, Bidgol Bookstore, Every Cafe, Kharazmi Publishing Co., Amir Kabir Books · University, Fenjané Cafe, Kootah Ghamatan Cafe, Andisheh Books |
| 500 | −299.28, −117.34 | Enghelab Street | Asabook, Hayat Cafe, Ofoq Book Store, Kalaneh, Sepideh Cinema, Vorta Café, Gram Cafe, Yadegari Traditional Restaurant, Vesal Hotel, France Pastry Shop, Penguin Restaurant, Nafas Cafe, Amir Cafe |
| 1,000 | 200.57, −129.64 | Valiasr Crossroads | A&M Arabic Cafe, Hamoun Theater, Trade Cafe, Saba Garden & Mansion, Book Exchange Center, Sorin Cafe, Cafe Ketab 27, Khaneh Kenari, Haj Mohsen Restaurant, Rooberoo Mansion, Ghandriz Cafe, Eastgah Food Hall |
| 1,500 | 700.36, −143.73 | College Bridge | Razi Apartment Hotel, Adoraz Coffee, Offset Pastry Cafe, Cafe Sols, Forough Cafe, Erika Cafe, Akbar Jooje, Nok Medadi Books, Naam Cafe, Pol Coffee, Lumo Cafe, Hafez Breakfast House, Bama Cafe Restaurant, Amir Kabir Books · Hafez, Hafez Kebab, Persia Hotel |
| 2,000 | 1,200.17, −155.22 | West Ferdowsi · Enghelab | Monologue Cafe, The Godfather Cafe, Cafe Romance, Femme Chic Cafe, SET Coffee, Russo Cafe, Cafe Agor, Ayaran Restaurant |
| 2,500 | 1,699.84, −167.43 | Ferdowsi Shoe Row | Persian Gulf Teahouse, Gando Shoes |
| 3,000 | 2,199.35, −182.61 | Darvazeh Dowlat Crossing | Saadi Produce Market, Orient Café and Pastry Shop, Bahar Hotel |
| 3,500 | 2,699.22, −193.35 | Pich-e Shemiran | Coyote Cafe |
| 4,000 | 3,199.13, −202.61 | Pol-e Choobi | Jafari Trading, Golpayegani Restaurant |
| 4,500 | 3,699.08, −208.97 | Fire Station No. 2 | Mehraban Cafe |
| 5,000 | 4,198.98, −216.45 | Imam Hossein Mosque | Tiled entrance and square approach |
| 5,164.68 | 4,356, −254 | Imam Hossein Square | Existing square model |

## Scope and limits

The roster includes named cafes, restaurants, accommodation, shops and cultural venues in the first block, plus selected `place` records (especially publishers, the book market, pastry shops and coffee roasters). The Book Exchange and Orient are short side trips. Search data does not measure popularity or verify current tenants. Repeated pins for a single venue are consolidated. Venue names, merchandise, colours and typography are interpretations, not a current business directory. The book market pin identifies the collective publishing row.

The shop frames use mapped wall edges. Nine public interiors replace only their exact scene packet outlines: Golzar, Jeihoon, France Pastry, Hamoun, Eastgah, Akbar Jooje, Romance, Orient and Mehraban. Floors, shelving, displays and staging are original approximations. Room depth and windows are illustrative. Other venues are street-facing displays; Russo is interpreted as a kiosk where no continuous wall was available.

Fourteen visits reuse existing models in `web/enghelab.js`, `web/cells/west.js`, `web/cells/northeast.js` and `web/cells/east.js`. The campus gate, City Theater, park, squares, Bahman Cinema, bridge decks, metro doors and Darvazeh Dowlat museums stay with their respective builders. The north side between x=1410 and x=2300 belongs to Iranshahr. No new deck or traffic route is introduced. Short paved, animated stretches follow unobstructed sections of the footway; they end at side roads and other authored scenes.

## Checks

After registration run `node tools/check_destinations.mjs enghelabwalk`. The plan and geometry can be checked separately. For a route walk, follow the signs to Golzar, enter the aisle at Jeihoon, turn towards Sepideh, and continue to the old pastry counter on the south side. At the eastern end check the ceramic wares at Pich-e Shemiran and the approach past the fire station. Check the return along the existing through roads as well as the individual guide cameras.
