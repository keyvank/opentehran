# Chamran, Velenjak and Moghaddas Ardebili · چمران و ولنجک

Press **J → Velenjak**. The first four road arrivals put you in a car on the selected carriageway. **W/S** control speed, **A/D** steer, **Space** brakes and **F** switches to walking. The same approaches are available on the **B** highway tour.

| From Chamran | Via the flyover |
| --- | --- |
| [![Chamran Expressway](chamran.jpg)](chamran.jpg) | [![Nowrouzi Bridge](bridge.jpg)](bridge.jpg) |

1. **Eastbound:** start at [Chamran Expressway](chamran.jpg) and take the right branch for [Velenjak](entry.jpg). Follow [Nowrouzi Bridge](bridge.jpg) over the main carriageway. The [interchange view](interchange.jpg) shows how the ramp doubles back north. The deck rises roughly 13 m above the local ground in the game.
2. **Westbound:** start at [Velenjak · Westbound Exit](west.jpg) and follow the slip road to [Yemen Street](yemen.jpg), past the [petrol station](station.jpg). Continue uphill toward the junction with [Moghaddas Ardebili](ardebili.jpg).
3. **University:** from [Shahriari Square](square.jpg), follow Davoudian west to the [brick arch](gate.jpg). Walk through the [main gate](arch.jpg) and continue up the [campus spine](campus.jpg). The guide includes the [Central Library](library.jpg). Press **N** twice from day for the [illuminated entrance](night.jpg).
4. **North Tehran streets:** follow [Daneshjoo Boulevard](daneshjoo.jpg) uphill, visit [Velenjak](velenjak.jpg), or take Moghaddas Ardebili east to [Alef Square](alef.jpg), Palladium and [Zafaraniyeh](zafaraniyeh.jpg).

## Mapping and architectural references

The [extractor](../../tools/velenjak.py) retains ten site outlines and seventeen connected route chains. The expressway uses its own sampled deck heights; the local paving follows the terrain mesh. See the [university reference gallery](../universities/README.md) for campus details and sources.

- Chamran `690076050` and `835570966`; flyover [618173256](https://www.openstreetmap.org/way/618173256), [638576786](https://www.openstreetmap.org/way/638576786), `687887732`; westbound exit `835570967`, `487506120`. [Chamran photograph](https://commons.wikimedia.org/wiki/File:Chamran_Expressway.JPG) · [roadside planting and barriers](https://commons.wikimedia.org/wiki/File:Tehran_view_-_chamran.jpg).
- Shahriari island `489265773`, Daneshjoo `425989942` and `103050404`, Davoudian `886684940`. [University Square](https://commons.wikimedia.org/wiki/File:University_Sq._میدان_دانشگاه_-_panoramio.jpg) and [fountains and planters](https://commons.wikimedia.org/wiki/File:University_Sq._میدان_دانشگاه_-_panoramio_(3).jpg).
- Yemen `330440860`, station `332290833`, Alef `442827672` and `330440857`, Moghaddas Ardebili `330440855`, `823398626`, `330440856`, `330549207`, river `570515145`. [Velenjak streets](https://commons.wikimedia.org/wiki/Category:Velenjak) · [Zafaraniyeh](https://commons.wikimedia.org/wiki/Category:Zafaraniyeh).

Street widths, grades, planting, shop assignments, building heights without tags and individual decorative details are estimates. Guide coordinates use the local east/south metre grid. Maps © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0 via Geofabrik. [Materials and credits](../../web/assets/city-credits.txt).

```sh
python3 tools/velenjak.py iran.osm.pbf
node tools/capture_tarasht.mjs docs/velenjak --velenjak
node tools/check_world.mjs 0005
```
