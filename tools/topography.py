"""Reproject Copernicus GLO-30 onto the local metre grid.

python tools/topography.py Copernicus_DSM_COG_10_N35_00_E051_00_DEM.tif
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

im = Image.open(sys.argv[1])
assert im.size == (3600, 3600) and tuple(im.tag_v2[33922][3:5]) == (51., 36.)
grid = np.asarray(im, 'f')
assert np.isfinite(grid).all() and grid.min() > 0
# Remove isolated roof returns, smooth the surface without suppressing ridges.
city = ndimage.grey_opening(grid, size=(3,3))
smoothed = ndimage.gaussian_filter(city, 1.65)
alpine = ndimage.gaussian_filter(grid, .62)
mix = np.clip((smoothed-1700)/380,0,1)
z = smoothed*(1-mix)+alpine*mix
east = np.arange(-30720,30721,32)
south = np.arange(-24320,24321,32)
cols = (east/90500+.4)*3600
rows = (south/110950+.3)*3600
heights = ndimage.map_coordinates(z,np.meshgrid(rows,cols,indexing='ij'),order=1)
datum = round(float(heights[761,785]),1)
print('Azadi',datum,'m. Range',heights.min(),heights.max())
# Preserve level water and steps on the central stone plinth. Feather
# back into the survey, rather than flattening the surrounding district.
X,Y = np.meshgrid(east,south)
fade = np.clip((np.hypot((X+5652)/252,(Y-30)/148)-1)/.75,0,1)
fade = fade*fade*(3-2*fade)
heights = datum+(heights-datum)*fade
dm = np.rint(heights*10).astype('<u2')
assert dm.shape == (1521,1921)
# Row delta encoding compresses smooth slopes; values are decimetres MSL.
dm[:,1:] = dm[:,1:]-dm[:,:-1]
dm.tofile('web/assets/terrain.bin')

# Use the identical survey for the navigator's optional height tint.
south_slope,east_slope=np.gradient(heights,32)
shading=np.clip((south_slope+east_slope)*.63,-.35,.35)
shading-=np.where((heights%50)<np.minimum(8,np.hypot(south_slope,east_slope)*19),.17,0)
colors=np.array([[39,81,138],[32,148,151],[134,191,111],[240,195,102],
                 [194,114,82],[157,120,143],[242,238,244]])
stops=[950,1100,1250,1450,1700,2400,3950]
rgb=np.stack([np.interp(heights,stops,channel) for channel in colors.T],axis=-1)
rgb=np.clip(rgb*(1+shading[:,:,None]),0,255)
Image.fromarray(rgb.astype('uint8')).save('web/assets/elevation.webp',quality=95)
