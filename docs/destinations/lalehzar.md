# Lalehzar Street · خیابان لاله‌زار

The eight guide stops combine the old entertainment street and the electrical
trade that followed it. From north to south: Crystal Cinema, Foton Lighting,
Abhari Passage, the Grand Hotel and Nasr Theater, a street view from Bushehri
Alley, Jahan Electric Passage and Sara Cinema. At Crystal, walk down the centre
aisle to see the train cross the viaduct. The other interiors are short shop
galleries, a stage vignette and a poster lobby. The hotel is an exterior.

## Sources and interpretation

- The local OSM extract (`data/search.gz`, `web/assets/shop-signs.json`) gives
  the names, venue centroids and shop clusters. `buildings=2` scene packets
  **5/1, 5/2, 5/3** supply the street bearings, junctions and six replacement
  footprints. Each replacement matches its first two vertices and vertex count.
  The plan preserves the irregular rear alleys. Foton and Jahan extend towards
  the pavement; Abhari steps back from the street. Sara uses the south end
  of its street wall to leave the adjacent shop in place.
- [Laleh-Zar Street](https://en.wikipedia.org/wiki/Laleh-Zar_Street) gives
  historical context and includes period street and Grand Hotel views.
  [تئاتر نصر](https://fa.wikipedia.org/wiki/تئاتر_نصر) describes the theatre's
  names, the hotel connection and the location opposite Bushehri Alley.
  The hotel frontage shares Nasr's parcel; its exact division is inferred.
- The doors, theatre interiors, canopies, signs, merchandise and lighting
  are interpretive designs. The illustration, programme titles and short
  train loop are original. The illuminated venues evoke an earlier era;
  they do not indicate that these businesses are currently open.

## Checks

Node syntax and geometry checks used the local terrain and street packets.
The eight arrivals and pins cleared the streamed collision index, including
parked vehicles. The six entrances were checked along their walkable axes,
including the Crystal aisle. Quarter-metre samples across the surrounding
mapped ways found no new vehicle obstruction.
