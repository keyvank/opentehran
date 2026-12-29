"""Create a north-up shaded relief underlay from AWS Terrain Tiles Skadi DEMs."""
import gzip
import sys
import numpy as np
from PIL import Image
from scipy import ndimage


def load(path):
    with gzip.open(path) as file:
        return np.frombuffer(file.read(), '>i2').reshape((3601, 3601)).astype(float)


def shade(z):
    y, x = np.gradient(z, 31, 25)
    return (x + .55*y) / np.hypot(1, np.hypot(x, y))


def main(folder):
    west = load(folder+'/N35E050.hgt.gz')[:, :-1]
    east = load(folder+'/N35E051.hgt.gz')
    z = np.hstack((west, east))
    # 96 x 64 km sheet, centred on 35.7 N, 51.4 E.
    x = np.linspace(1.4-48000/90500, 1.4+48000/90500, 3072) * 3600
    y = np.linspace(.3-32000/110950, .3+32000/110950, 2048) * 3600
    z = ndimage.map_coordinates(z, np.array(np.meshgrid(y, x, indexing="ij")), order=1)
    smooth = ndimage.gaussian_filter(z, 2)
    slope = np.clip(np.hypot(*np.gradient(smooth))/7, 0, 1)
    light = 0.6*shade(z) + 0.6*shade(smooth) + .4*shade(ndimage.gaussian_filter(z, 12))
    contour = (smooth % 80 < 6) * slope
    value = 5*slope + light * 31 + 6*contour
    im = np.clip(value[:, :, None] + [26, 29, 34], 10, 78).astype('uint8')
    Image.fromarray(im).save('web/assets/relief.webp', quality=91)


if __name__ == '__main__':
    main(sys.argv[1])
