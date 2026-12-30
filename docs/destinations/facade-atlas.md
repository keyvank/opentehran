# Generic Tehran façades

`web/cells/facade-atlas.js` exports `facade(style, wall.image)` for styles 0–3: vein-cut travertine, stone loggias, warm brick with pierced stair piers, and rendered office strips. The grilles and window divisions take cues from the Enghelab Square and Shahr-e Tamasha photos credited in `web/assets/azadi/credits.txt`. Only the existing `concrete_wall_004.webp` image is sampled at runtime.

Each map is a repeating 512 × 512 sRGB CanvasTexture with four bays across and four storeys down. Build it once per style. The original daylight masks fit; `m.emissiveMap = windows(i)` can replace their generation to match curtains, blinds and transom lights. Keep the existing intensity controls.

Checked the day and night sheets in offline Chromium for dimensions, wrapping, opacity, repeatability and emissive pixels staying within the original pane bounds. The lower-left stone grille also supplies the courtyard gate crop in `frontages.js`.
