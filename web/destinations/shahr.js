import { beam } from '../architecture.js';
import { tau } from '../plaza.js';
import { height } from '../terrain.js';
import { Garden, palette } from './shahr-garden.js';
import { trees, lights, seats, walk, trellises, play, deck } from './shahr-plan.js';
import { pools, shore, spray } from './shahr-water.js';
import { birds, aquarium } from './shahr-birds.js';
import { library, amphitheater, playhouse, teaGarden } from './shahr-pavilions.js';

const { cos, sin, PI } = Math;
const sides = [-1, 1];

function gardenClock(b, moving) {
  const [x,z] = walk;
  b.disc('pavers',x,z,.07,7.47,7.47,.077,32);
  b.disc('carved',x,z,.13,2.77,2.77,.29,24);
  b.lathe('rail',x,z,.4,[[1.04,0],[.97,.25],[.5,.51],[.27,1.82],[.69,2.27]],16,1,.14);
  b.ball('bronze',x,4.14,z,1.71,1.71,.55,24);
  b.floor('lampPool',x,z,9,9,.21);
  for (const s of sides) {
    const p = (t,r,d) => [x+s*r*cos(t),4.14+r*sin(t),z+s*d];
    for (let i=0;i<36;i++) {
      const t = i*tau/36, v = (i+1)*tau/36;
      b.rod('rail',p(t,1.46,.38),p(v,1.46,.38),.146,.146,6);
      b.quad('face',p(t,1.37,.59),p(v,1.37,.59),p(t,0,.59),p(t,0,.59));
      const uv = (t,r) => [.5+r*cos(t),.5+r*sin(t)];
      b.parts.face.uv.splice(-8,8,...uv(t,.5),...uv(v,.5),.5,.5,.5,.5);
    }
    b.ball('rail',x,4.14,z+s*.67,.121,.121,.109);
  }
  // Tehran time (UTC+03:30). Opposite faces turn in opposite directions.
  for (const s of sides) for (const [hours, length] of [[true,.79],[false,1.16]]) {
    moving(m => {
      m.rod(hours ? 'rail' : 'red',[0,-.17,s*.66],[0,length,s*.66],.073,.028,5);
    }, g => {
      g.position.set(x,height(x,z)+4.14,z);
      g.rotation.z = -s * (Date.now()/60000+210) * tau / (hours ? 720 : 60);
    });
  }
  b.sign(12,x,1.55,z+.6,2.45);
}

function west(b, moving) {
  gardenClock(b,moving);
  b.road([882,1843],[1004,1856],5.42,.105,'pavers');
  b.road([883,1843],[1004,1856],4.22,.119,'walk');
  b.board(19,924,1850,PI/2,3.8);
  b.frame(walk, () => {
    b.floor('walk',0,0,123,4.23,.118,3);
    for (const s of sides) {
      b.floor('pavers',0,7.44*s,117,3.24,.104,3);
      for (let i=0;i<14;i++) {
        const x = (i-6.5)*7.77;
        b.bed(x,s*4.08,7.43,2.34,['honey','rose','red','ivory'][i%4],67);
      }
    }
    for (const x of trellises) {
      const p = a => [x,2.1+1.86*sin(a),2.22*cos(a)];
      for (const s of sides) {
        b.box('rail',x,.13,s*2.22,.21,2.02,.21);
        b.box('carved',x,.08,s*2.22,.47,.42,.47);
      }
      for (let i=0;i<12;i++) {
        const t = PI*i/12;
        b.rod('rail',p(t),p(t+PI/12),.099,.099,5);
        if (i%2===0) {
          b.ball('leaf',...p(t+.13),.19,.25,.27,5);
          b.ball('rose',...p(t+.24),.135,.119,.149,5);
        }
      }
      if (Math.abs(x)!==17) {
        for (const t of [.45,PI/2,PI-.45]) {
          const a = p(t);
          beam(b,'earth',a,[x-Math.sign(x)*8,a[1],a[2]],.14,.12);
        }
      }
    }
    b.sign(13,-49.26,3.13,0,2.67,PI/2);
  });
}

function recreation(b, moving) {
  b.frame(play, () => {
    for (const [x,z] of [[0,0],[20,0],[0,16]]) {
      b.disc('pavers',x,z,.08,6.12,6.12,.071,20);
      b.ring(x ? 'honey' : 'teal',x,z,.17,6.12,6.12,.52,24);
    }
    b.box('teal',0,1.77,0,2.52,.23,2.52);
    b.lathe('red',0,0,3.54,[[2.17,0],[0,1.51]],4);
    for (const s of sides) {
      for (const d of sides) b.rod('honey',[s*1.1,.1,d*1.1],[s*1.1,3.54,d*1.1],.09);
      for (let i=-3;i<=3;i++)
        b.rod('red',[s*1.1,2,i*.29],[s*1.1,2.91,i*.29],.049);
      b.rod('teal',[s*1.1,2.91,-1.1],[s*1.1,2.91,1.1],.071);
      b.rod('rail',[s*.49,.14,-2.36],[s*.49,2,-1.18],.07);
      for (const d of sides) b.rod('red',[20+s*3.1,.11,d*1.37],[20+s*3.1,3.46,0],.094);
      for (let i=-3;i<=3;i++)
        b.rod('azure',[s*1,.17,16+i*.416],[s*1,1.83,16+i*.416],.049);
      b.rod('honey',[s*1,1.82,14.73],[s*1,1.82,17.26],.073);
    }
    for (let i=-3;i<=3;i++) {
      b.rod('honey',[-.48,1+i*.265,-1.78+i*.161],[.48,1+i*.265,-1.78+i*.161],.062);
      b.rod('red',[-1,1.82,16+i*.416],[1,1.82,16+i*.416],.061);
    }
    for (let i=0;i<16;i++) {
      const p = f => [0,1.15+.849*cos(PI*f),1.1+3.68*f];
      const a = p(i/16), q = p((i+1)/16);
      beam(b,'orange',a,q,1.22,.124);
      for (const s of sides)
        b.rod('red',[.54*s,a[1]+.105,a[2]],[.54*s,q[1]+.105,q[2]],.095,.095,5);
    }
    b.rod('lemon',[16.9,3.46,0],[23.1,3.46,0],.122);
    b.board(16,-3.69,4.7);
  });
  moving(m => {
    for (const s of sides) {
      for (const d of sides) m.rod('iron',[s*1.37+d*.39,0,0],[s*1.37+d*.39,-2.72,0],.031);
      m.box('azure',s*1.37,-2.79,0,.97,.15,.46);
    }
  }, (g,t) => {
    const x = play[0]+20*cos(play[2]), z = play[1]+20*sin(play[2]);
    g.position.set(x,height(x,z)+3.46,z);
    g.rotation.set(.16*sin(t*1.78),-play[2],0,'YXZ');
  });
  b.frame(deck, () => {
    b.floor('pavers',4,0,31,16,.129,3);
    for (const s of sides) {
      for (const d of sides) {
        const x = 4*s, z = 3.4*d;
        b.box('enamelBlue',x,.86,z,2.75,.081,1.55);
        b.box('ivory',x,.948,z,2.75,.019,.022);
        b.box('ivory',x,1.07,z,.032,.034,1.76);
        b.wall('wire',[x,z-.88],[x,z+.88],.941,.16);
        for (const side of sides) {
          b.box('chrome',x+side*.96,.13,z,.131,.73,1.24);
          b.box('white',x,.946,z+.76*side,2.75,.022,.03);
          b.box('white',x+side*1.36,.946,z,.03,.022,1.55);
        }
        b.ball('orange',x+.6,.986,z+.18,.042);
        b.rod('red',[x-.76,.979,z],[x-.76,1.019,z],.14,.141);
        b.box('earth',x-.91,.96,z,.27,.059,.068);
      }
      for (let i=0;i<3;i++) {
        const u = 11+i*3, v = s*2.7;
        b.rod('teal',[u,.11,v],[u,1.62,v],.089);
        b.rod('teal',[u-.76,1.59,v],[u+.76,1.59,v],.078);
        for (const d of sides) {
          b.rod('honey',[u+d*.67,1.6,v],[u+d*.52,.51,v+d*.31],.058);
          b.box('rail',u+d*.52,.42,v+d*.31,.37,.11,.73);
        }
      }
    }
    b.board(17,-8,3.42);
  });
}

function paths(b) {
  for (const [x,z,h,key] of trees) b.tree(x,z,h,key,.157);
  for (const [x,z] of lights) b.lantern(x,z);
  for (const [x,z,a] of seats) b.bench(x,z,a);
}

// Keep the foliage in a single grove registration. Smaller pavilions
// stream separately; their materials, including the atlas, are shared.
const zones = [
  [1230,1880,405,paths], [1266,1896,148,pools], [1530,1788,69,shore],
  [1375,1840,91,birds], [1563,1970,97,aquarium], [1344,1950,86,teaGarden],
  [1027,1861,161,west], [1026,1802,30,amphitheater], [973,1992,48,library],
  [908,2059,32,playhouse], [1501,1956,92,recreation],
];

function create(scene, local, draw) {
  const garden = new Garden(), actions = [];
  draw(garden, (model, update) => {
    const b = new Garden();
    model(b);
    actions.push([b.commit(local,false),update]);
  });
  const group = garden.commit(local);
  group.name = 'shahr · ' + draw.name;
  const jets = spray(group);
  if (jets) actions.push([null,(_,t) => jets(t)]);
  for (const [m] of actions) if (m) group.add(m);
  scene.add(group);
  return { group, actions };
}

export function build(game) {
  const loaded = new Map(), scene = game.scene;
  const range = game.software ? 176 : 234;
  let local, sky;
  return (x,z,timeMs) => {
    let active = false;
    const t = timeMs * .001;
    for (const [u,v,r,draw] of zones) {
      const d = Math.hypot(u-x,v-z) - r;
      let site = loaded.get(draw);
      if (d > range) {
        if (site) site.group.visible = false;
        continue;
      }
      const first = !site;
      if (first) {
        local ??= palette();
        site = create(scene,local,draw);
        loaded.set(draw,site);
      }
      site.group.visible = true;
      if (!site.actions.length || (!first && d > 100)) continue;
      for (const [model,update] of site.actions) update(model,t);
      if (draw === shore) local.ripple.map.offset.set(.025*t,.012*t);
      if (d <= 100) active = true;
    }
    if (local && scene.userData.sky !== sky) {
      sky = scene.userData.sky;
      local.windowLight.emissiveIntensity = sky === 'night' ? .86 : sky === 'sunset' ? .38 : .048;
      local.jet.color.setHex(sky === 'night' ? 0x7af7fb : sky === 'sunset' ? 0xffe6ce : 0xccf7ff);
      local.ripple.emissiveIntensity = sky === 'night' ? .73 : .25;
    }
    return active;
  };
}
