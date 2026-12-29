# Tehran city guide · راهنمای شهر تهران

Press **J** to visit any of the destinations below. Select the place name
to travel, or the train icon for directions to the closest metro station.

## Chitgar · دریاچه شهدای خلیج فارس

**J → Chitgar** opens the western harbour, Bamland, Wave Bridge, the eastern
piers, Ferris wheel, north beach, Greater and Lesser Tunb, the cycleway and the
eastern peninsula. **N** cycles through day, sunset and night.

![Chitgar from the western pier](chitgar.jpg)
![Timber arches over the south promenade](wave.jpg)
![Ferris wheel at night](wheel.jpg)

The water follows the 374 vertices of [OSM relation 8128152](https://www.openstreetmap.org/relation/8128152).
The area inside the shoreline is approximately 1.25 km². The shore winds
around peninsulas; [the walking circuit](https://www.openstreetmap.org/way/449131428)
takes a shorter 4.76 km route. The eastern pontoons, cycle paths, mall blocks
and distant apartment footprints use mapped outlines. The western pontoons,
boats, rides, gardens and shop fronts are interpretations based on the
[photographic references](https://commons.wikimedia.org/wiki/Category:Chitgar_Lake).

## Ashrafi and the interchange ramps

**J → Ashrafi** includes approaches from Sadeghiyeh and Punak, Line 10 at
Marzdaran, the Hemmat crossing and a connecting ramp. **J → Ramps** also
includes Sattari, Chamran, Kordestan, Bagheri, Azadegan and Sepah. **B**
cycles through the driving tour.

![Ashrafi, Marzdaran approach](ashrafi.jpg)
![Curving ramp at Hemmat](hemmat.jpg)
![Sepah underpass](sepah.jpg)

Widths include the two paved shoulders: 8 m on single-lane connectors and
10.8 m on two-lane connectors. Rails, lane paint, reflectors and the playable
deck use the same bend profiles. Mapped splits are grouped into routes.
Named exits come from OSM destination tags, the connected driving graph
and the [Hemmat photo series](https://commons.wikimedia.org/wiki/Category:Ashrafi_Esfahani_Expressway).
Some unnamed connectors use their signed origin or a local exit direction
when the downstream road is unknown. These are in-game signs, not a survey
of each physical gantry.

## Squares

**J → Squares** lists these 67 destinations. Landmarks, sculptures and
landscaping are game models informed by [photographs](https://commons.wikimedia.org/wiki/Category:Squares_in_Tehran)
and road layouts. At several large junctions, the guide takes you to the
adjoining garden or a public approach.

![Hasan Abad corner arcades](hasan-abad.jpg)
![Qazvin gate](qazvin.jpg)

| Square | نام فارسی | Square | نام فارسی |
|---|---|---|---|
| Alef | میدان الف | Mokhber al-Dowleh | میدان مخبرالدوله |
| Arg | میدان ارگ | Moniriyeh | میدان منیریه |
| Argentina | میدان آرژانتین | Nabovat (Haft Hoz) | میدان نبوت، هفت حوض |
| Asadabadi | میدان اسدآبادی | Nazi Abad Second Bazaar | میدان بازار دوم نازی آباد |
| Azadi | میدان آزادی | Nobonyad | میدان نوبنیاد |
| Baharestan | میدان بهارستان | Olympic | میدان المپیک |
| Bahman | میدان بهمن | Palestine | میدان فلسطین |
| Bahonar | میدان باهنر | Pasteur | میدان پاستور |
| Darakeh | میدان درکه | Punak | میدان پونک |
| Darband | میدان دربند | Qazvin | میدان قزوین |
| Ekhtiarieh | میدان اختیاریه | Qods | میدان قدس |
| Enghelab | میدان انقلاب | Rah Ahan | میدان راه آهن |
| Farhang | میدان فرهنگ | Razi | میدان رازی |
| Fatemi | میدان فاطمی | Resalat | میدان رسالت |
| Ferdowsi | میدان فردوسی | Sabalan | میدان سبلان |
| First Sadeghiyeh | فلکه اول صادقیه | Sabzeh | سبزه میدان |
| First Tehranpars | فلکه اول تهرانپارس | Salmas | میدان سلماس |
| Fourth Tehranpars | فلکه چهارم تهرانپارس | San’at | میدان صنعت |
| Ghiyam | میدان قیام | Sarband | میدان سربند |
| Golha | میدان گلها | Second Sadeghiyeh | فلکه دوم صادقیه |
| Haft-e Tir | میدان هفت تیر | Second Tehranpars | فلکه دوم تهرانپارس |
| Hasan Abad | میدان حسن آباد | Sepah | میدان سپاه |
| Heravi | میدان هروی | Shahr-e Rey | میدان شهر ری |
| Hor | میدان حر | Shahriari | میدان دکتر شهریاری |
| Ibn Sina | میدان ابن سینا | Sheikh Bahai | میدان شیخ بهایی |
| Imam Hossein | میدان امام حسین | Shohada | میدان شهدا |
| Imam Khomeini (Toopkhaneh) | میدان امام خمینی، توپخانه | Shohadaye Artesh | میدان شهدای ارتش |
| Jomhuri | میدان جمهوری | Shush | میدان شوش |
| Kaj | میدان کاج | Tajrish | میدان تجریش |
| Ketab | میدان کتاب | Third Tehranpars | فلکه سوم تهرانپارس |
| Khabarnegar | میدان خبرنگار | Tohid | میدان توحید |
| Khorasan | میدان خراسان | Valiasr | میدان ولیعصر |
| Madar | میدان مادر | Vanak | میدان ونک |
| Mohammadiyeh | میدان محمدیه | | |

## Verification

`node tools/check_roads.mjs` checks connector continuity, rail folds, sign
coverage by route and the geometry of the square models.
`node tools/check_lake.mjs` samples the whole walk and piers every half metre,
checks the water level, and tests the speedboat course against the shoreline.
See the [source register](../../web/assets/city-credits.txt) for attribution.
