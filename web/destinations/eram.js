import { Fair, group, palette } from './eram-workshop.js';
import { castle, midway } from './eram-grounds.js';
import { ride } from './eram-rides.js';
import { lake } from './eram-lake.js';
import { garden } from './eram-zoo.js';

// The two fairgrounds are nearly a kilometre apart. Do not construct the
// arcade, zoo or lakeshore props just to show a distant wheel.
export function build(game) {
  let materials;
  const cells=[];
  function cell(x,z,r,landscape,...rides) {
    const root=group(game.scene);
    root.visible=false;
    let updates;
    cells.push((a,c,t)=>{
      root.visible=(a-x)**2+(c-z)**2 < r*r;
      if (!root.visible) return false;
      if (!updates) {
        const batch=new Fair(materials ??= palette());
        updates=[landscape?.(batch,root),...rides.map(name=>ride(batch,root,name))].filter(Boolean);
        batch.finish(root,0,true);
      }
      for (const move of updates) move(t);
      return updates.length>0;
    });
  }
  cell(-9608,-2426,570,null,'wheel','drop','tower');
  cell(-9603,-2408,423,midway,'swings','ship','cars');
  cell(-9512,-2371,376,null,'train','spin','horses');
  cell(-10330,-2937,450,castle,'star','frisbee');
  cell(-9810,-2325,624,lake);
  cell(-9621,-2090,352,garden);
  return (x,z,timeMs)=>{
    let animated=false;
    for (const tick of cells) if (tick(x,z,timeMs*0.001)) animated=true;
    return animated;
  };
}
