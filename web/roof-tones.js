// Sorted footprint anchors followed by 3 bytes of Sentinel-2 colour each.
// The navigator and street tiles use different partitions and vertex order
// can change during triangulation; always look up the original first corner.
let keys, rgb;
export async function loadRoofTones() {
  try {
    const r = await fetch('/assets/roof-tones.bin');
    const data = await r.arrayBuffer();
    const n = new DataView(data).getUint32(0, true);
    if (!r.ok || !n || data.byteLength !== 4 + 7 * n) throw Error('Invalid roof palette');
    keys = new Uint32Array(data, 4, n);
    rgb = new Uint8Array(data, 4 + 4 * n);
  } catch (error) {
    console.warn('Using default masonry colours', error);
  }
}

export function roofTone(x, z) {
  const id = (x + 32768) * 65536 + z + 32768;
  let l = 0, r = keys?.length || 0;
  while (l < r) {
    const mid = (l + r) >>> 1;
    if (keys[mid] < id) l = mid + 1;
    else r = mid;
  }
  if (keys?.[l] !== id) return [174, 159, 141];
  return [rgb[l * 3], rgb[l * 3 + 1], rgb[l * 3 + 2]];
}
