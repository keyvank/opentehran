import * as T from './vendor/three.module.min.js';
import { textiles } from './pedestrian-cloth.js';
import { part } from './pedestrian-tailor.js';

// Each style uses the same skeleton. Only six instance attributes beyond
// Three's transform; a change of wardrobe never needs another draw call.
export const attributes = ['stride', 'jacket', 'scarf', 'denim', 'person', 'fit'];
const vertex = `
  attribute vec4 rig, ${attributes.join(', ')};
  uniform bool female;
  varying vec3 dye, trim;
  varying float textile;
  mat2 rotate2(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  vec2 solveLeg(float side,float drop,float rest,out vec2 ankle,out float r){
    float t=fract(stride.x+(side<0.?.5:0.));
    r=clamp((t-.54)/.46,0.,1.);
    float forward=(.27-t+smoothstep(0.,1.,r))*fit.z*stride.y+side*.062*rest;
    float arc=sin(3.141592*r);
    float lift=.098*stride.y*arc*arc;
    ankle=vec2(-.82+lift-drop,forward);
    float bend=sqrt(max(0.,.82*.82-dot(ankle,ankle)))*.5;
    return .5*ankle+normalize(vec2(ankle.y,-ankle.x))*bend;
  }
`;

const clothing = `
  float slot=rig.x;
  float style=jacket.w;
  float wrap=scarf.w;
  float bag=denim.w;
  float hair=person.z;
  float seed=person.w;
  vec3 p=position;
  bool hidden=false;
  bool rolled=style==2. && seed>.28;
  bool head=slot==${part.face}. || slot==${part.hair}. || slot==${part.crown}. || slot==${part.frames}.;
  vec3 complexion=mix(vec3(.63,.48,.39),vec3(1.09,1.04,1.04),person.x);
  vec3 leather=seed<.52?vec3(.20,.086,.041):vec3(.033,.031,.034);
  dye=jacket.rgb;
  trim=seed<.55?vec3(.75,.70,.60):vec3(.062,.076,.085);
  textile=-2.;
  if(slot==${part.face}.){
    textile=-1.;
    dye=complexion;
    // Breadth, jaw taper, cheek width and profile change independently.
    float jaw=1.-smoothstep(1.6,1.69,p.y);
    p.x*=.93+.14*person.y+jaw*(.24*seed-.09);
    p.y+=(p.y-1.69)*(.09*seed-.04);
    p.z+=(seed-.5)*.016*smoothstep(.096,.126,p.z);
    float scalp=smoothstep(1.68,1.75,p.y)*(1.-smoothstep(.0,.08,p.z));
    p.xz*=1.-.24*scalp;
    p.y-=.016*smoothstep(1.76,1.81,p.y);
  }else if(slot==${part.skin}. || slot==${part.forearm}.){
    dye=complexion*vec3(.71,.385,.24);
    hidden=slot==${part.forearm}. && !rolled;
  }else if(slot==${part.frames}.){
    hidden=fract(fit.y*17.+person.x*23.)>.22;
    dye=seed>.6?vec3(.11,.062,.047):vec3(.027);
    p.x*=.93+.14*person.y;
  }else if(slot==${part.hair}. || slot==${part.crown}. || slot==${part.locks}.){
    textile=-1.;
    dye=mix(vec3(.05,.074,.089),vec3(.18,.22,.24),seed);
    if(hair==3.) dye=vec3(.56,1.06,1.52);
    if(slot==${part.locks}.){
      hidden=wrap!=2. || hair==3.;
      p.x+=.016*uv.y*sin(p.y*35.);
      p.y+=(1.-smoothstep(1.32,1.69,p.y))*.048*seed;
    }else if(slot==${part.crown}.){
      if(!female){
        p.y+=smoothstep(1.74,1.83,p.y)*(hair==1.?.012:hair==2.?.004:-.009);
        p.x+=hair==1.?smoothstep(1.73,1.83,p.y)*.026:0.;
        if(hair==3.)p.y+=.015*smoothstep(.03,.11,p.z);
        p.x*=1.-.12*(1.-smoothstep(1.65,1.73,p.y));
        p.z+=.027*(1.-smoothstep(1.62,1.68,p.y));
      }else{
        p.y-=smoothstep(1.69,1.82,p.y)*.014;
        p.z-=.026*smoothstep(.045,.126,p.z);
      }
    }else if(female){
      float locks=1.-smoothstep(1.49,1.67,p.y);
      p.y-=locks*(wrap==2.?.065+.12*seed:.012);
      p.x+=locks*.017*sin(p.y*63.);
      if(wrap!=2.)p.xz*=.91;
    }else{
      // Short back and sides; sweep the longer front locks up or across.
      float front=smoothstep(.02,.096,p.z);
      float ends=1.-smoothstep(1.68,1.81,p.y);
      p.y+=ends*mix(.032,.068,front);
      p.xz*=hair==2.?.92:.82;
      if(hair==1.){
        p.y+=.028*front;
        p.x+=.028*front*(1.-ends);
      }else if(hair==2.){
        p.y-=.036*ends*front;
      }else hidden=true;
    }
    if(female && wrap!=2.){
      p.xz*=.96;
      p.y-=.01*smoothstep(1.68,1.8,p.y);
    }
  }else if(slot==${part.coat}.){
    textile=style;
    float belowWaist=1.-smoothstep(.84,1.11,p.y);
    p.y-=fit.x*belowWaist;
    p.xz*=1.+max(0.,fit.x)*.31*belowWaist;
    if(style==3.)p.xz*=1.025+.016*sin(uv.y*67.);
  }else if(slot==${part.sleeve}.){
    textile=4.;
    if(rolled){
      float cuff=1.-smoothstep(.88,1.17,p.y);
      p.y+=.159*cuff;
      p.z-=.028*cuff;
      p.x+=.22*cuff*(p.x-rig.z*.253);
      dye*=1.+.41*cuff;
    }else if(style==3.){
      textile=3.;
      vMapUv.x=.002+.19*uv.x;
      p.x+=rig.z*.008;
      p.z*=1.08;
    }
  }else if(slot==${part.pants}.){
    textile=5.;
    dye=denim.rgb;
    float flare=(1.-smoothstep(.1,.6,p.y))*(seed-.42)*.27;
    p.x+=flare*(p.x-.1*rig.y);
    p.z*=1.+flare;
  }else if(slot==${part.shoe}. || slot==${part.sole}.){
    bool trainer=seed>.37;
    if(slot==${part.shoe}.){
      textile=7.;
      dye=trainer?(seed>.79?vec3(.58,.55,.49):denim.rgb*.72):leather*.64;
    }else dye=trainer?vec3(.68,.65,.59):vec3(.016);
  }else if(slot==${part.scarf}. || slot==${part.hood}. || slot==${part.tail}.){
    textile=6.;
    dye=scarf.rgb;
    trim=vec3(.52,.39,.2);
    if(seed<.39)vMapUv.x=.41+uv.x*.18;
    if(slot==${part.hood}.){
      hidden=wrap==2.;
      if(wrap==1.)p.z-=smoothstep(1.54,1.8,p.y)*.028;
    }
    if(slot==${part.tail}.){
      p.x*=seed<.5?-1.:1.;
      p.y+=uv.y*(seed-.38)*.25;
      hidden=wrap==0. || bag==2.;
    }
  }else if(slot==${part.collar}. || slot==${part.lapel}.){
    hidden=slot==${part.lapel}. && (female || style!=1. && style!=2.);
    if(style!=3.)p.y-=.017;
    if(slot==${part.collar}. && style==1.)dye=trim;
    if(style==2. && slot==${part.lapel}.){
      p.y+=.16*uv.y;
      p.z-=.016*uv.y;
    }
  }else{
    bool pack=slot==${part.pack}. || slot==${part.strap}.;
    hidden=pack?bag!=1.:bag!=2.;
    dye=pack?mix(vec3(.022,.028,.034),leather,.5):leather;
    if(slot==${part.pack}.)p.z+=.012;
    if(slot==${part.pack}. || slot==${part.pouch}.)textile=8.;
  }
  dye*=rig.w;
  if(textile>=0.)vMapUv=(vec2(mod(textile,3.),floor(textile/3.))+.006+.988*vMapUv)/3.;
  if(textile == -1.){
    float row=floor(fract(fit.w*7.31+seed)*8.);
    vMapUv.y=(7.-row+vMapUv.y)/8.;
    dye=vec3(1.);
  }
`;

// Supporting foot: local forward speed is the negative of root velocity.
// The return stroke matches that derivative at both ends (Hermite curve).
// Solve the knee in the sagittal plane, then rotate the shoe about the ankle.
const pose = `
  float phase=stride.x;
  float walk=stride.y;
  float idle=stride.w;
  float swing=cos((phase-.02)*6.283185);
  float sway=sin((phase-.02)*6.283185);
  float drop=-walk*(.009+.042*fit.z*fit.z*swing*swing);
  float rest=sin(fit.y*17.)*(1.-walk);
  float hip=.91;
  float upper=smoothstep(.08,hip,p.y);
  if(abs(rig.y)>.5){
    float r;
    vec2 ankle;
    vec2 knee=solveLeg(rig.y,drop,rest,ankle,r);
    float reach=hip-.09;
    float fraction=clamp((hip-p.y)/reach,0.,1.);
    vec2 offset=fraction<.5?knee*fraction*2.:mix(knee,ankle,fraction*2.-1.);
    p.yz+=offset+vec2(fraction*reach+drop,0.);
    if(slot==${part.sole}. || slot==${part.shoe}.){
      mat2 roll=rotate2(.23*sin(6.283185*r)*sin(3.141592*r)*walk);
      p.yz=vec2(hip+drop,0.)+ankle+roll*(position.yz-vec2(.09,0.));
      objectNormal.yz=roll*objectNormal.yz;
    }else{
      // Take the seam in underneath the coat, including on the raised leg.
      float reachHem=clamp((.07+fit.x)/.41,0.,1.);
      float seam=.84-fit.x+drop+.01+reachHem*abs(knee.y)*.12;
      if(p.y>seam){
        p.y=seam;
        p.xz=vec2(.093*rig.y,reachHem*knee.y)+.79*vec2(position.x-.093*rig.y,position.z);
      }
      vec2 axis=mix(knee,ankle-knee,smoothstep(.43,.58,fraction));
      objectNormal.yz=rotate2(atan(-axis.y,-axis.x))*objectNormal.yz;
    }
    upper=1.-fraction;
  }else{
    float torso=smoothstep(.87,1.41,p.y);
    if(slot==${part.coat}. && p.y<hip){
      // Let both knees push the long hem instead of stretching it between bones.
      vec2 ankle;
      float r;
      float left=solveLeg(-1.,drop,rest,ankle,r).y;
      float right=solveLeg(1.,drop,rest,ankle,r).y;
      float travel=mix(left,right,smoothstep(-.105,.105,p.x));
      float front=smoothstep(.0,.135,p.z);
      float reach=clamp((hip-p.y)/.41,0.,1.);
      p.z+=reach*mix(travel,max(left,right),front*.8);
      p.y+=reach*abs(travel)*.12;
    }
    if(abs(rig.z)>.5){
      float side=rig.z;
      float arm=side*swing*walk*(.24+.12*seed);
      float pocket=(1.-walk)*smoothstep(.5,.8,side*rest);
      if(side>0. && bag==2.)pocket=0.;
      float flex=smoothstep(.0,.055,1.21-p.y);
      mat2 elbow=rotate2(-flex*(.085+.15*max(0.,-arm*3.)+.66*pocket));
      mat2 shoulder=rotate2(arm+.19*pocket+.056*side*rest);
      p.yz=vec2(1.18,-.03)+elbow*(p.yz-vec2(1.18,-.03));
      p.yz=vec2(1.46,0.)+shoulder*(p.yz-vec2(1.46,0.));
      objectNormal.yz=shoulder*elbow*objectNormal.yz;
      p.x-=side*.102*pocket*(1.-smoothstep(.82,1.16,p.y));
      p.x+=side*(.014+.015*walk)*(1.-smoothstep(.9,1.42,p.y));
      p.x+=side*.008*sin(idle*.82+side)*(1.-walk)*(1.-smoothstep(.82,1.3,p.y));
      if(side>0. && bag==2.)p.x+=.025*(1.-smoothstep(.85,1.26,p.y));
    }
    float turn=torso*.078*swing*walk;
    float neck=head?1.:smoothstep(1.46,1.62,p.y);
    float look=stride.z*neck;
    mat2 glance=rotate2(turn-look);
    p.xz=glance*p.xz;
    objectNormal.xz=glance*objectNormal.xz;
    mat2 tilt=rotate2(neck*(.042*rest+.015*sin(idle*.66)));
    p.xy=vec2(0.,1.57)+tilt*(p.xy-vec2(0.,1.57));
    objectNormal.xy=tilt*objectNormal.xy;
    p.z+=torso*(.024*walk+.005*sin(idle));
    p.y+=drop+torso*(.004*sin(idle)-p.x*(.046*sway*walk+.056*rest));
    if(slot==${part.tail}. || slot==${part.pouch}.)p.z+=.013*walk*sway;
  }
  p.x+=upper*(.024*walk*sway+.021*rest+.005*sin(.52*idle));
  if(hidden)p=vec3(0.);
`;

export function peopleMaterial(name, map) {
  const mat = new T.MeshLambertMaterial({ map, side: T.DoubleSide });
  const fabric = textiles();
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.female = { value: name === 'female02' };
    shader.uniforms.cloth = { value: fabric };
    shader.vertexShader = vertex + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${clothing}\n${pose}`)
      .replace('#include <begin_vertex>', 'vec3 transformed=p;');
    shader.fragmentShader = `
      uniform sampler2D cloth;
      varying vec3 dye,trim;
      varying float textile;
    ` + shader.fragmentShader.replace('#include <map_fragment>', `
      if(textile>=0.){
        vec3 weave=texture2D(cloth,vMapUv).rgb;
        diffuseColor.rgb*=1.49*(weave.r*dye+weave.g*trim+weave.b*vec3(.79,.72,.59));
      }else{
        if(textile> -1.5){
          #include <map_fragment>
        }
        diffuseColor.rgb*=dye;
      }
    `);
  };
  return mat;
}
