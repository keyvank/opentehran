"""Cache Tehran features for the map compiler. Requires pyosmium."""
import argparse
import osmium as osm
import pickle

ORIGIN = (51.4, 35.7)
SCALE = (90500, -110950)
LIMIT = (30200, 23600)


def project(loc):
    return (round((loc.lon - ORIGIN[0]) * SCALE[0], 1),
            round((loc.lat - ORIGIN[1]) * SCALE[1], 1))


def inside(loc):
    return (loc.valid() and abs(loc.lon - ORIGIN[0]) < LIMIT[0] / SCALE[0]
            and abs(loc.lat - ORIGIN[1]) < LIMIT[1] / -SCALE[1])


def extract(src, out):
    stream = (osm.FileProcessor(src, osm.osm.NODE | osm.osm.WAY)
              .with_locations("sparse_mem_array")
              .with_filter(osm.filter.KeyFilter(
                  "name", "name:en", "highway", "building", "landuse", "leisure",
                  "natural", "amenity", "aeroway", "waterway", "railway")))
    for obj in stream:
        if obj.is_node():
            if inside(obj.location) and 'name' in obj.tags:
                pickle.dump((dict(obj.tags), [project(obj.location)], []), out)
            continue
        if len(obj.nodes) < 2 or not (inside(obj.nodes[0].location) or inside(obj.nodes[-1].location)):
            continue
        refs, points = [], []
        for node in obj.nodes:
            if inside(node.location):
                refs.append(node.ref)
                points.append(project(node.location))
            elif points:
                break
        if len(points) > 1:
            pickle.dump((dict(obj.tags), points, refs), out)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("iran_pbf")
    parser.add_argument("cache")
    args = parser.parse_args()
    with open(args.cache, "wb") as file:
        extract(args.iran_pbf, file)
