import * as T from '../vendor/three.module.min.js';
import { beam } from '../architecture.js';
import { palette, Venue, flood } from './sports-kit.js';
import { east, west, boulevard, hotel, indoor, pool, halls, velo, skate, kart, archery,
  courts, fields, pier, rowing, frame } from './sports-plan.js';
import { lake, launch } from './sports-lake.js';
import { arena, natatorium, fiveHall } from './sports-halls.js';
import { tennis, football, targets } from './sports-fields.js';
import { velodrome, skating, circuit } from './sports-tracks.js';

function gate(root,kit,f) {
  const b=new Venue(kit),w=f===east?16:21;
  for(const s of [-1,1]) {
    const u=s*w;
    b.box('bone',u,-0.23,0,2.8,18.3,4.8);
    b.box('ash',u,18.07,0,2.93,0.28,5);
    b.box('lamp',u,2,2.45,0.19,13.8,0.14);
    b.box('slate',u+s*6,0,0,4.7,1.15,4.6);
    b.box('glass',u+s*6,1.15,0,4.68,1.86,4.58);
    b.box('deep',u+s*6,3,0,5.25,0.55,5.18);
    b.box('slate',u+s*11,0,0,0.88,5.54,2.2);
    b.box('bone',u+s*5.5,4.19,0,11.38,1.4,4);
    b.sign(u+s*5.5,4.9,2.08,6,1.35,
      f===east?'ورودی شرقی':'ورودی غربی',f===east?'East Gate':'West Gate');
    b.floor('paving',u+s*5.5,0,13,39,0.092,4.1);
    for (let j=-4;j<=4;j++) {
      b.box('steel',u+0.6*s,0,0.13*j,0.09,4,0.08);
    }
    for(const z of [-17,14]) {
      b.tree(u+s*9,z,8.7,'cypress');
      flood(b,u+s*5,z,5.4);
    }
    for(let i=0;i<6;i++) {
      const z=24+i*7;
      b.tree(u+s*4,-z,6.2+i%3,'plane');
    }
  }
  b.box('bone',0,0,0,1.16,6.16,3.4);
  b.box('bone',0,5.5,0,w*2,7.36,3.45);
  b.floor('ash',0,0,2*w,3.5,5.49);
  b.box('slate',0,12.86,0,2*w,0.29,3.81);
  for(let i=-12;i<=12;i++) {
    const x=i*(w-2)/12;
    if(Math.abs(i)<3) b.flagpole(x,0,16.98,1.61);
    else b.box('steel',x,13,0,0.069,3.45,0.069);
    if(i%2===0) {
      beam(b,'ink',[x,12.7,1.74],[x,12.33,2.82],0.089);
      b.box('lamp',x,12.26,2.82,0.45,0.18,0.21);
    }
  }
  for(const s of [-1,1]) b.sign(0,9.12,s*1.77,27,6.62,'مجموعه ورزشی آزادی',
    'Azadi Sport Complex','gate',s>0?0:Math.PI);
  b.finish(root,f);
}

// Two landscaped median walks on either side of the transverse road.
function concourse(root,kit) {
  const b=new Venue(kit);
  for (const s of [-1,1]) {
    b.floor('grass',s*57,0,103,19,0.068,5);
    b.floor('walk',s*59,0,109,6,0.098,4);
    b.floor('paving',s*57,0,105,4.5,0.115,3.7);
    b.floor('walk',s*57,0,5,21,0.106,3);
    b.bench(s*30,-4,0);
    b.bench(s*70,4,Math.PI);
    for (const v of [-1,1]) {
      for (let j=0;j<20;j++) {
        b.box(j%2?'white':'pista',s*(9.5+5*j),0.039,v*9.5,5,0.16,0.27);
        if(j%2===0 && j!==10) b.tree(s*(10+j*5),v*7.7,6.6+j%4,j%4?'plane':'cypress');
      }
      for(let j=0;j<3;j++) flood(b,s*(23+j*31),v*4.86,4.53);
    }
    b.flagpole(s*11,4.5,9.3,1.76);
  }
  b.board(48,-6.8,7.7,'سالن و استخر قهرمانی','Arena  •  Championship Pool',-1.08);
  b.finish(root,boulevard);
}

function olympic(root,kit) {
  const b=new Venue(kit);
  b.floor('paving',0,41,97,20,0.102,3.45);
  b.box('sand',0,-0.5,0,120,23.5,62);
  for (const s of [-1,1]) {
    for(let j=0;j<5;j++){
      const y=5.1+j*3.47;
      b.wall('glass',[-58,31.1*s],[58,31.1*s],y,2.31,13,1);
      b.box('bone',0,y+2.42,31.22*s,120,0.81,0.86);
      b.wall('glass',[60.13*s,-29],[60.13*s,29],y,2.31,6.5,1);
    }
    for(let j=-13;j<=13;j++)
      b.box('bone',j*4.25,4.68,31.53*s,0.39,18.46,0.99);
    b.box('bone',s*13,0,37,1.2,5.31,1.2);
    b.wall('glass',[s*0.1,31.13],[s*56,31.13],0.23,4.65,7,1);
    for (let i=0;i<4;i++) {
      const x=s*(23+i*7.8);
      b.tree(x,36,7.35,'cypress');
      b.tree(x+1.5,36,2.35,'hedge');
    }
    b.flagpole(s*18,41,10,2.2);
    flood(b,s*15,43,5.2);
  }
  b.box('ash',0,23,0,121,0.67,63);
  b.box('bone',0,5.2,34.8,30,1.28,10);
  b.box('deep',0,6.44,33,16.7,4.25,0.4);
  b.sign(0,8.54,33.29,16,4,'هتل المپیک تهران','Olympic Hotel','#43292b');
  b.box('lamp',0,5.11,39.66,28,0.13,0.15);
  b.floor('lampPool',0,39,23,19,0.241);
  b.finish(root,hotel,true);
}

// Each independently culled venue owns its batches and moving parts. The
// large lake surface is visible farther away than the sculls and decks.
export function build(game) {
  const zones=[];
  function add(f,range,make,...args) {
    zones.push({f,range,make,args});
  }
  add(east,337,gate,east);
  add(west,337,gate,west);
  add(boulevard,310,concourse);
  add(hotel,370,olympic);
  add(frame(-11842,-3242),885,lake);
  add(pier,265,launch,0);
  add(rowing,265,launch,1);
  add(indoor,385,arena);
  add(pool,355,natatorium);
  add(velo,360,velodrome);
  for(const hall of halls) add(hall[0],268,fiveHall,hall);
  add(courts[7],252,tennis,0,10);
  add(courts[11],219,tennis,10,16);
  add(courts[16],219,tennis,16,21);
  for(const [i,[f]] of fields.entries()) add(f,282,football,i);
  add(archery,247,targets);
  add(kart,283,circuit);
  add(skate,259,skating);
  let kit,sky;
  return (x,z,time)=>{
    let active=false;
    for(const area of zones) {
      const dx=x-area.f.x,dz=z-area.f.z;
      const distance2=dx*dx+dz*dz;
      if(distance2>area.range*area.range) {
        if(area.root) area.root.visible=false;
        continue;
      }
      if(!area.root) {
        kit??=palette();
        area.root=new T.Group();
        area.root.name='Azadi · '+area.make.name;
        area.tick=area.make(area.root,kit,...area.args);
        // A newly streamed actor outside the running radius must still
        // start on its own track or waterway, never at the world origin.
        if(area.tick && distance2>205*205) area.tick(time);
        game.scene.add(area.root);
      }
      area.root.visible=true;
      if(!area.tick) continue;
      if(area.make===lake) {
        // The narrow lake runs diagonally across several cells. Don't keep
        // rendering frames at the Five Halls just for distant wavelets.
        if(Math.abs(dx-dz)>380 || Math.abs(dx+dz)>1300) continue;
      } else if (distance2>205*205) continue;
      area.tick(time);
      active=true;
    }
    if(kit && sky!==game.scene.userData.sky) {
      sky=game.scene.userData.sky;
      kit.lights(sky);
    }
    return active;
  };
}
