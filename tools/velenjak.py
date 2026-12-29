"""Build Velenjak, SBU and Moghaddas Ardebili from the same PBF as the streets.

python tools/velenjak.py iran.osm.pbf  (osmium, shapely >= 2)
"""
import json
import sys
from pathlib import Path

from shapely import box, unary_union, LineString
from tarasht import ways
from saadat import compile_area

sites = {
    489265773: 'square', 222107363: 'campus', 332290833: 'station',
    397516964: 'japanese', 397523617: 'bahareh', 539178532: 'garden',
    539178536: 'libraryGarden', 539178533: 'healthGarden',
    539178558: 'northGarden', 539178556: 'southGarden',
}
routes = {
    'roundabout': [28671725, 1540985098, 1546396426, 785113617, 1546574436, 1540985099, 785113616],
    'daneshjoo': [425989942],
    'downhill': [103050404],
    'east': [67917636, 1540985100, 330440855, 881275054, 881275049, 1350675804],
    'west': [881275047, 881275048, 1350675803, 823398626, 1448447152, 330440858],
    'zafaraniyeh': [
        330440856, 881533352, 1035578865, 844689289, 881533350, 1035578864,
        860341163, 1035578867, 1035578870,
    ],
    'return': [
        823400317, 1035578871, 1035578868, 881533349, 1035578863, 881533351,
        844689290, 881533353,
    ],
    'upper': [330549207],
    'yemen': [330440860, 1448447153, 824435506],
    'velenjak': [313323866],
    'road': [886684940, 4413874, 332378971],
    'walk': [489274206],
    'spine': [489274208],
    'libraryLane': [489274181],
    'libraryDrive': [489274179],
    'alef': [442827672, 1546574437, 1546574438, 330440857, 1546574439, 1546582434],
    'river': [570515145],
}


def build(path):
    rows = list(ways(path, (51.371, 35.780, 51.43, 35.833)))
    corridor_ids = set(routes['zafaraniyeh'] + routes['upper'] + routes['velenjak'])
    corridor = [LineString(p).buffer(115) for i, _, p in rows if i in corridor_ids]
    area = unary_union(corridor + [
        box(-912, -11642, 14, -10585), box(-711, -10712, 590, -10086),
        box(-10, -11074, 1190, -10230), box(850, -10935, 1300, -10630),
    ])
    data = compile_area(rows, area, sites, routes, hillside=True)
    print({k: len(v) for k, v in data.items()})
    Path('web/assets/velenjak.json').write_text(json.dumps(data, separators=(',', ':')) + '\n')


if __name__ == '__main__':
    build(Path(sys.argv[1]))
