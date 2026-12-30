import { markers } from './markers.js';
import { guide } from './guide.js';
import s01 from './01.js';
import s02 from './02.js';
import s03 from './03.js';
import s04 from './04.js';
import s05 from './05.js';
import s06 from './06.js';
import s07 from './07.js';
import s08 from './08.js';
import s09 from './09.js';
import s10 from './10.js';
import s11 from './11.js';
import s12 from './12.js';
import s13 from './13.js';
import s14 from './14.js';
import s15 from './15.js';
import s16 from './16.js';
import s17 from './17.js';
import s18 from './18.js';
import s19 from './19.js';
import s20 from './20.js';
import s21 from './21.js';
import s22 from './22.js';
import s23 from './23.js';
import s24 from './24.js';
import s25 from './25.js';
import s26 from './26.js';

export const details = [
  ...markers.map(marker => ({ draw: b => guide(b, marker) })),
  ...s01,
  ...s02,
  ...s03,
  ...s04,
  ...s05,
  ...s06,
  ...s07,
  ...s08,
  ...s09,
  ...s10,
  ...s11,
  ...s12,
  ...s13,
  ...s14,
  ...s15,
  ...s16,
  ...s17,
  ...s18,
  ...s19,
  ...s20,
  ...s21,
  ...s22,
  ...s23,
  ...s24,
  ...s25,
  ...s26,
];
