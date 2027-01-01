import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const mats = new Map();
export const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new T.MeshStandardMaterial({ color: c, roughness: .38, metalness: 0, ...o })); return mats.get(k); };
const add = (g, geo, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], o) => { const m = new T.Mesh(geo, c.isMaterial ? c : mat(c, o)); m.position.set(...p); m.rotation.set(...r); m.scale.set(...s); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
export const box = (w, h, d, r = .04) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const cyl = (r, h, r2 = r, n = 24) => new T.CylinderGeometry(r2, r, h, n), sph = r => new T.SphereGeometry(r, 24, 18), tor = (R, r, a = Math.PI * 2) => new T.TorusGeometry(R, r, 12, 32, a);
const rod = (g, a, b, r, c) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A); const m = add(g, cyl(r, d.length(), r, 12), c); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; };
const P = Math.PI, INK = '#1c2238';

const make = {
  bike(c = '#e5322d') { const g = new T.Group();
    const wheel = (x, z, R) => { add(g, tor(R, .055), INK, [x, R, z]); add(g, cyl(R * .72, .035), c, [x, R, z], [P / 2, 0, 0]); add(g, cyl(.04, .1), '#f4f4f4', [x, R, z], [P / 2, 0, 0]); };
    wheel(.42, 0, .24); wheel(-.36, .22, .17); wheel(-.36, -.22, .17);
    rod(g, [-.36, .17, -.22], [-.36, .17, .22], .025, c); rod(g, [-.36, .19, 0], [.28, .5, 0], .045, c); rod(g, [.42, .24, 0], [.24, .82, 0], .035, c);
    rod(g, [.23, .8, -.24], [.23, .8, .24], .024, INK); add(g, cyl(.036, .1), c, [.23, .8, .23], [P / 2, 0, 0]); add(g, cyl(.036, .1), c, [.23, .8, -.23], [P / 2, 0, 0]);
    add(g, box(.3, .08, .26, .04), INK, [-.16, .46, 0]); add(g, box(.07, .2, .24, .03), INK, [-.31, .56, 0], [0, 0, .25]); add(g, box(.2, .15, .28, .04), c, [.45, .66, 0]);
    return g; },
  duck() { const g = new T.Group(); add(g, box(.8, .08, .6, .04), '#ffffff', [0, .04, 0]);
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * P * 4; pts.push(new T.Vector3(Math.cos(a) * .36, .14 + t * .56, Math.sin(a) * .27)); }
    add(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 120, .042, 8), '#2f9fe8'); add(g, cyl(.13, .8, .08), '#ffd21f', [0, .45, 0]); add(g, cyl(.19, .06), '#ef4136', [0, .87, 0]);
    [[6, 0], [24, 0], [42, 0]].forEach(([i]) => { const p = pts[i]; add(g, sph(.075), '#ffd21f', [p.x, p.y + .09, p.z], [0, 0, 0], [1.2, .85, .9]); add(g, sph(.052), '#ffd21f', [p.x + .05, p.y + .17, p.z]); add(g, new T.ConeGeometry(.022, .05, 10), '#ff7a1a', [p.x + .11, p.y + .165, p.z], [0, 0, -P / 2]); });
    return g; },
  engineer() { const g = new T.Group(); add(g, box(.72, .46, .38), '#ffc21a', [0, .27, 0]); add(g, box(.8, .07, .44), '#f7f7f7', [0, .53, 0]); add(g, box(.66, .46, .07), INK, [0, .8, -.16]);
    const gear = (x, y, r, c) => { add(g, cyl(r, .05, r, 20), c, [x, y, -.1], [P / 2, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * P / 4; add(g, box(.045, .05, .05, .01), c, [x + Math.cos(a) * r, y + Math.sin(a) * r, -.1], [0, 0, a]); } };
    gear(-.16, .84, .11, '#ef4136'); gear(.1, .9, .085, '#2f9fe8'); add(g, box(.26, .26, .03), INK, [-.17, .27, .19]); add(g, box(.22, .1, .04), '#fff', [.18, .34, .19]); add(g, box(.22, .1, .04), '#2f9fe8', [.18, .19, .19]);
    rod(g, [.16, .6, .06], [.32, .6, .1], .022, '#ffc21a'); add(g, box(.07, .07, .15, .02), '#ef4136', [.33, .61, .1]); return g; },
  doll() { const g = new T.Group(); add(g, new T.ConeGeometry(.27, .5, 28, 1, false), '#e9dff0', [0, .43, 0]); [-.08, .08].forEach(x => { add(g, cyl(.04, .24), '#f3c4a2', [x, .12, 0]); add(g, box(.1, .08, .15, .03), '#a87b58', [x, .04, .02]); });
    add(g, cyl(.125, .24, .1), '#5fa9dc', [0, .6, 0]); [-1, 1].forEach(s => { rod(g, [s * .11, .67, 0], [s * .23, .45, .03], .036, '#5fa9dc'); add(g, sph(.038), '#f3c4a2', [s * .235, .42, .035]); });
    add(g, sph(.17), '#8a5430', [0, .86, -.03], [0, 0, 0], [1.12, 1.15, 1]); add(g, sph(.155), '#f8cfae', [0, .85, .035]); [-1, 1].forEach(s => { add(g, sph(.022), INK, [s * .055, .865, .18]); add(g, sph(.022), '#ff9d9d', [s * .095, .82, .16], [0, 0, 0], [1, .6, .5]); add(g, cyl(.05, .32, .035), '#8a5430', [s * .155, .7, .02], [0, 0, s * .15]); });
    add(g, new T.SphereGeometry(.185, 24, 12, 0, P * 2, 0, P / 2.1), '#fff', [0, .91, -.01]); add(g, sph(.055), '#5fa9dc', [0, 1.12, -.01]); return g; },
  kitchen() { const g = new T.Group(); add(g, box(.78, .5, .36), '#ff5f9e', [0, .27, 0]); add(g, box(.84, .06, .42), '#fff', [0, .55, 0]); add(g, box(.76, .62, .1), '#ff8dbb', [0, .88, -.14]); add(g, box(.84, .07, .26), '#ff5f9e', [0, 1.2, -.08]);
    add(g, box(.32, .3, .03), INK, [-.17, .26, .18]); add(g, box(.24, .16, .03), '#ffb84d', [-.17, .24, .19], [0, 0, 0], [1, 1, 1], { emissive: '#ff8a1f', emissiveIntensity: .7 }); add(g, box(.28, .34, .03), '#fff', [.2, .26, .18]); add(g, sph(.025), '#ff5f9e', [.1, .27, .21]);
    add(g, cyl(.1, .1), '#28b6a6', [-.18, .63, .02]); add(g, cyl(.11, .02), '#1c9184', [-.18, .69, .02]); add(g, sph(.022), '#fff', [-.18, .71, .02]); add(g, cyl(.11, .03), '#d6dbe4', [.2, .59, .02]); add(g, tor(.07, .018, P), '#c3cad6', [.2, .64, -.06]);
    add(g, box(.7, .03, .16, .01), '#fff', [0, .93, -.04]); ['#ef4136', '#ffd21f', '#4bb543'].forEach((c, i) => add(g, i === 1 ? cyl(.045, .13) : sph(.062), c, [-.2 + i * .2, 1.005, -.02])); return g; },
  spa() { const g = new T.Group(); add(g, box(.7, .2, .86, .09), '#ff7fae', [0, .1, 0]); add(g, box(.54, .05, .66, .02), '#c9f2fb', [0, .19, .05], [0, 0, 0], [1, 1, 1], { roughness: .1 }); add(g, box(.7, .42, .12, .06), '#e2357a', [0, .34, -.38], [-.35, 0, 0]);
    add(g, cyl(.07, .52), '#28b6a6', [0, .26, -.12], [0, 0, P / 2]); for (let i = -4; i <= 4; i++) add(g, tor(.072, .012), '#8fe5da', [i * .055, .26, -.12], [0, P / 2, 0]); [[-.12, .12, .05], [.1, .2, .06], [.02, .3, .04], [-.15, .28, .035]].forEach(([x, z, r]) => add(g, sph(r), '#fff', [x, .23, z], [0, 0, 0], [1, 1, 1], { roughness: .05, transparent: true, opacity: .75 })); return g; },
  water() { const g = new T.Group(); add(g, box(.78, .1, .5, .05), '#ff8a1f', [0, .05, 0]); ['#2757e6', '#ef2f2f', '#38c24a'].forEach((c, i) => { const x = -.24 + i * .24; add(g, cyl(.095, .34), c, [x, .27, -.06]); add(g, cyl(.095, .1, .035), c, [x, .49, -.06]); add(g, cyl(.034, .1, .018), '#fff', [x, .59, -.06]); });
    add(g, tor(.13, .028), '#ffd21f', [.18, .14, .2], [P / 2, 0, 0]); rod(g, [.05, .14, .2], [-.25, .14, .2], .028, '#ffd21f'); for (let i = -1; i < 2; i++) { rod(g, [.18 + i * .06, .14, .1], [.18 + i * .06, .14, .3], .008, '#ffd21f'); } add(g, sph(.055), '#9b5cf0', [.18, .18, .2], [0, 0, 0], [1, 1, 1], { roughness: .05 }); return g; },
  pickup() { const g = new T.Group(), c = '#d9b98a'; add(g, box(1, .2, .44, .06), c, [0, .27, 0]); add(g, box(.36, .24, .4, .08), c, [.08, .47, 0]); add(g, box(.37, .15, .36, .04), INK, [.085, .48, 0], [0, 0, 0], [1.02, 1, 1.13]); add(g, box(.4, .13, .04, .015), c, [-.3, .42, .2]); add(g, box(.4, .13, .04, .015), c, [-.3, .42, -.2]); add(g, box(.04, .13, .42, .015), c, [-.49, .42, 0]);
    [[.3, 1], [.3, -1], [-.3, 1], [-.3, -1]].forEach(([x, s]) => { add(g, cyl(.145, .12), INK, [x, .15, s * .21], [P / 2, 0, 0]); add(g, cyl(.07, .13), '#e8ebf0', [x, .15, s * .21], [P / 2, 0, 0]); }); [-1, 1].forEach(s => { add(g, sph(.045), '#fff7c9', [.5, .3, s * .15], [0, 0, 0], [.5, 1, 1], { emissive: '#ffe37a', emissiveIntensity: .8 }); add(g, box(.36, .03, .01, .004), '#e5322d', [.2, .3, s * .222], [0, 0, .12]); });
    rod(g, [-.2, .5, .19], [-.2, .72, .19], .02, INK); rod(g, [-.2, .5, -.19], [-.2, .72, -.19], .02, INK); rod(g, [-.2, .72, -.19], [-.2, .72, .19], .02, INK); return g; },
  vanity(c = '#ff5f9e', big) { const g = new T.Group(); if (big) { add(g, box(.82, .16, .4, .06), c, [0, .5, 0]); [[-.33, .13], [.33, .13], [-.33, -.13], [.33, -.13]].forEach(([x, z]) => add(g, cyl(.045, .44, .06), '#fff', [x, .22, z])); } else { add(g, box(.7, .5, .36), c, [0, .27, 0]); add(g, box(.5, .16, .03), '#fff', [0, .37, .18]); add(g, box(.5, .16, .03), '#ffd0e2', [0, .17, .18]); }
    const y = .94; add(g, tor(.23, .05), c, [0, y, -.1], [0, 0, 0], [1, 1.2, 1]); add(g, cyl(.225, .02), '#e6f6ff', [0, y, -.1], [P / 2, 0, 0], [1, 1, 1.2], { roughness: .04, metalness: .85 }); [-.1, 0, .1].forEach((x, i) => add(g, new T.ConeGeometry(.045, i === 1 ? .16 : .11, 12), '#ffd21f', [x, y + .34 + (i === 1 ? .03 : 0), -.1]));
    if (big) [-1, 1].forEach(s => { add(g, box(.2, .42, .04, .04), c, [s * .36, .82, -.05], [0, -s * .5, 0]); add(g, box(.14, .34, .02, .02), '#e6f6ff', [s * .355, .82, -.025], [0, -s * .5, 0], [1, 1, 1], { roughness: .04, metalness: .85 }); });
    add(g, cyl(.045, .12), '#28b6a6', [-.22, .64, .06]); add(g, cyl(.03, .16), '#ffd21f', [.24, .66, .06]); add(g, sph(.05), '#fff', [.12, .62, .08]); return g; },
  cart() { const g = new T.Group(), c = '#f04452'; const b = [[-.36, .3], [.36, .38]]; add(g, box(.66, .04, .4, .015), c, [0, .3, 0]);
    for (let i = 0; i < 7; i++) { const x = -.33 + i * .11; [-1, 1].forEach(s => rod(g, [x, .3, s * .19], [x * 1.12, .64, s * .23], .014, c)); } for (let i = 0; i < 5; i++) { const z = -.19 + i * .095; rod(g, [-.33, .3, z], [-.37, .64, z * 1.2], .014, c); rod(g, [.33, .3, z], [.37, .64, z * 1.2], .014, c); }
    [.47, .64].forEach((y, i) => { const w = .35 + i * .02, d = .21 + i * .02; [-1, 1].forEach(s => { rod(g, [-w, y, s * d], [w, y, s * d], .02, c); rod(g, [s * w, y, -d], [s * w, y, d], .02, c); }); });
    [-1, 1].forEach(s => { rod(g, [-.36, .62, s * .22], [-.55, .94, s * .22], .025, c); rod(g, [-.28, .3, s * .17], [-.3, .12, s * .2], .025, c); rod(g, [.28, .3, s * .17], [.3, .12, s * .2], .025, c); [-.3, .3].forEach(x => { add(g, cyl(.11, .05), '#ffe9c2', [x, .11, s * .22], [P / 2, 0, 0]); add(g, cyl(.04, .06), c, [x, .11, s * .22], [P / 2, 0, 0]); }); }); rod(g, [-.55, .94, -.23], [-.55, .94, .23], .04, '#ffe9c2');
    [['#ff8a1f', -.2, 0], ['#4bb543', 0, .08], ['#ffd21f', .2, -.05], ['#8e44c9', .05, -.11], ['#4bb543', -.12, -.12], ['#ff8a1f', .2, .11]].forEach(([k, x, z]) => add(g, sph(.1), k, [x, .6, z])); return g; },
  dog(c = '#ff9cc4') { const g = new T.Group(), o = { roughness: .95 }; const s1 = [1, 1, 1]; add(g, sph(.24), c, [-.05, .36, 0], [0, 0, 0], [1.3, .95, .95], o); add(g, sph(.23), c, [.28, .66, 0], [0, 0, 0], s1, o); add(g, sph(.11), '#fff', [.47, .6, 0], [0, 0, 0], [1, .8, 1.1], o); add(g, sph(.045), INK, [.57, .64, 0]);
    [-1, 1].forEach(s => { add(g, sph(.035), INK, [.45, .73, s * .1]); add(g, sph(.1), c, [.2, .64, s * .23], [s * .25, 0, 0], [.8, 1.7, .5], o); [.17, -.27].forEach(x => { add(g, cyl(.075, .24), c, [x, .14, s * .13], [0, 0, 0], s1, o); add(g, sph(.085), '#fff', [x + .02, .06, s * .13], [0, 0, 0], [1.2, .7, 1], o); }); });
    add(g, sph(.09), c, [-.4, .52, 0], [0, 0, 0], s1, o); add(g, tor(.17, .03), '#28b6a6', [.2, .49, 0], [P / 2, .5, 0]); return g; },
  game(c = '#ffd21f', title = '', ink = '#1c2238', dots) { const g = new T.Group(); const cv = document.createElement('canvas'); cv.width = 512; cv.height = 360; const x = cv.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 512, 360);
    dots.forEach((d, i) => { x.fillStyle = d; x.beginPath(); x.roundRect(66 + i * 98, 226, 82, 82, 16); x.fill(); }); x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.font = '118px Lalezar, Vazirmatn, Tahoma'; x.fillText(title, 256, 122, 460);
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; add(g, box(.92, .65, .2, .025), c, [0, .325, 0]); [1, -1].forEach(s => { const m = new T.Mesh(new T.PlaneGeometry(.88, .61), new T.MeshStandardMaterial({ map: t, roughness: .45 })); m.position.set(0, .325, s * .1015); if (s < 0) m.rotation.y = P; g.add(m); }); return g; },
  blocks() { const g=new T.Group(), cols=['#e5322d','#ffd21f','#2f7de8','#38a84a','#ff8a1f','#9b5cf0']; for(let i=0;i<7;i++){const x=(i%3-.95)*.34,y=.18+Math.floor(i/3)*.31,z=(i%2-.5)*.2;add(g,box(.29,.29,.29,.035),cols[i%cols.length],[x,y,z]);} return g; },
  puzzle() { const g=new T.Group(); add(g,box(.92,.12,.78,.04),'#f7d36a',[0,.06,0]); const cols=['#e5322d','#2f7de8','#38a84a','#9b5cf0']; for(let i=0;i<4;i++){const x=(i%2-.5)*.39,z=(Math.floor(i/2)-.5)*.3;add(g,box(.34,.08,.25,.035),cols[i],[x,.16,z]);add(g,sph(.045),'#fff',[x,.22,z]);} return g; },
  robot() { const g=new T.Group(); add(g,box(.48,.55,.32,.08),'#2f7de8',[0,.48,0]); add(g,box(.38,.32,.34,.08),'#ffd21f',[0,.92,0]); add(g,sph(.045),INK,[-.09,.96,.18]);add(g,sph(.045),INK,[.09,.96,.18]); add(g,box(.16,.04,.03,.01),'#e5322d',[0,.83,.18]); [-1,1].forEach(v=>{rod(g,[v*.23,.62,0],[v*.38,.34,0],.055,'#dfe3ea');rod(g,[v*.12,.22,0],[v*.12,.04,0],.065,'#1c2238');}); add(g,new T.CylinderGeometry(.025,.025,.25,12),'#ffd21f',[0,1.25,0]);add(g,sph(.07),'#e5322d',[0,1.39,0]);return g; },
  ball() { const g=new T.Group(); add(g,sph(.48),'#ef4136',[0,.5,0]); for(let i=0;i<3;i++){const a=i*Math.PI*2/3;add(g,tor(.31,.035),'#fff',[0,.5,0],[a,0,a]);} return g; },
  artkit() { const g=new T.Group(); add(g,box(.85,.22,.55,.05),'#ff8a1f',[0,.12,0]); ['#e5322d','#ffd21f','#2f7de8','#38a84a','#9b5cf0'].forEach((c,i)=>{const x=-.3+i*.15;add(g,new T.CylinderGeometry(.035,.035,.48,12),c,[x,.45,0],[0,0,(i-2)*.12]);add(g,new T.ConeGeometry(.035,.1,12),'#f2d1a0',[x,.74,0],[0,0,(i-2)*.12]);});return g; },
  memory() { const g=new T.Group(); for(let i=0;i<6;i++){const x=(i%3-1)*.3,z=(Math.floor(i/3)-.5)*.36;add(g,box(.24,.08,.3,.025),i%2?'#2f7de8':'#ffd21f',[x,.08,z]);add(g,sph(.055),['#e5322d','#38a84a','#9b5cf0'][i%3],[x,.14,z]);}return g; },
  science() { const g=new T.Group();add(g,box(.85,.12,.55,.04),'#2f7de8',[0,.06,0]);add(g,new T.CylinderGeometry(.11,.16,.38,20),'#dfe3ea',[-.22,.3,0]);add(g,new T.CylinderGeometry(.07,.1,.28,20),'#38a84a',[.08,.25,0]);add(g,new T.ConeGeometry(.12,.22,20),'#e5322d',[.32,.25,0]);[-.22,.08,.32].forEach(x=>add(g,sph(.035),'#ffd21f',[x,.5,0]));return g; },
  board() { const g=new T.Group();add(g,box(.95,.1,.7,.04),'#1c2238',[0,.05,0]);for(let i=0;i<4;i++)for(let j=0;j<3;j++){add(g,box(.19,.04,.17,.01),(i+j)%2?'#ffd21f':'#fff',[(-1.5+i)*.21,.12,(j-1)*.19]);}[-1,1].forEach(v=>add(g,sph(.09),v<0?'#e5322d':'#2f7de8',[v*.28,.27,0]));return g; }
};
// Names, prices and printed ages come from the shop's own ads (31 Dec 2026). est:true means the age range is our guess.
export const TOYS = [
  { id: 'bike', n: 'بسكليت حديد ٣ عجال', p: 7.99, a: [2, 4], k: ['move'], why: 'أول بسكليت، وثلاث عجال بتخليه ثابت.', v: ['#e5322d', '#37a9e0', '#ff5fae', '#a5d92f'], b: c => make.bike(c) },
  { id: 'duck', n: 'ملاهي البط', p: 3.5, a: [3, 6], k: ['build', 'move'], why: 'البط بيطلع الدرج وبيتزحلق، ومرة ورا مرة.', b: () => make.duck() },
  { id: 'engineer', n: 'ستاند المهندس', p: 7.99, a: [3, 8], est: 1, k: ['build', 'role'], why: 'عدة وبراغي ومسننات للي بحب يفك ويركب.', b: () => make.engineer() },
  { id: 'doll', n: 'دمية كفانه', p: 9.99, a: [3, 9], est: 1, k: ['role'], why: 'رفيقة للحكايات، بطاقية وجاكيت شتوي.', b: () => make.doll() },
  { id: 'kitchen', n: 'مطبخ الأحلام', p: 19.99, a: [3, 8], est: 1, k: ['role'], why: 'ارتفاعه متر، وفيه أصوات وإضاءة وبخار.', b: () => make.kitchen(), s: .92 },
  { id: 'spa', n: 'لعبة مساج الأقدام', p: 9.99, a: [5, 10], k: ['role', 'art'], why: 'يوم سبا كامل في البيت.', b: () => make.spa() },
  { id: 'water', n: 'لعبة التشكيل المائي', p: 3.5, a: [4, 9], est: 1, k: ['art'], why: 'ألوان وقوالب، وكل مرة شكل جديد.', b: () => make.water() },
  { id: 'pickup', n: 'بكم تحكم ريموت', p: 4.99, a: [4, 10], k: ['move'], why: 'ريموت وسباق في الصالون.', b: () => make.pickup() },
  { id: 'vanity', n: 'تسريحة الأميرات', p: 7.99, a: [3, 7], est: 1, k: ['role', 'art'], why: 'مراية وإكسسوارات وكرسي صغير.', b: () => make.vanity() },
  { id: 'vanity2', n: 'تسريحة الأميرات الكبيرة', p: 21.99, a: [3, 8], est: 1, k: ['role', 'art'], why: 'ثلاث مرايا وكرسي، هدية كبيرة فعلاً.', b: () => make.vanity('#d81b72', true), s: .95 },
  { id: 'cart', n: 'عرباية التسوق', p: 9.99, a: [3, 6], k: ['role', 'move'], why: 'سوبرماركت كامل بيمشي في البيت.', b: () => make.cart() },
  { id: 'dog', n: 'الكلب اللي بيمشي', p: null, a: [3, 8], est: 1, k: ['move', 'role'], why: 'بيمشي معه وين ما راح.', v: ['#ff9cc4', '#c9a27a', '#f5f1ea'], b: c => make.dog(c) },
  { id: 'g1', n: 'لعبة عالقليل', p: null, a: [6, 10], k: ['all'], why: 'كروت سريعة بتجمع كل البيت.', b: () => make.game('#ffd21f', 'عالقليل', INK, ['#38a84a', '#e5322d', '#2f7de8', '#ff8a1f']) },
  { id: 'g2', n: 'لا تقول! للأطفال', p: null, a: [6, 10], est: 1, k: ['all'], why: 'اشرح الكلمة من غير ما تقولها.', b: () => make.game('#2f7de8', 'لا تقول!', '#fff', ['#ffd21f', '#ef4136', '#38c24a', '#ff8a1f']) },
  { id: 'g3', n: 'عرب ديل', p: null, a: [8, 15], k: ['all'], why: 'بيع وشراء ومنافسة للكبار شوي.', b: () => make.game('#f7f3e8', 'عرب ديل', '#c21f2b', ['#1f8f4d', '#c21f2b', '#1c2238', '#ffd21f']) },
  { id:'blocks',n:'مكعبات البناء',p:8.5,a:[3,10],k:['build'],why:'مكعبات ملونة للتركيب والابتكار.',b:()=>make.blocks() },
  { id:'puzzle',n:'أحجية الصور',p:6.5,a:[4,12],k:['build','art'],why:'رتّب القطع لتكوين صورة.',b:()=>make.puzzle() },
  { id:'robot',n:'روبوت صغير',p:18,a:[8,15],k:['build','all'],why:'روبوت ممتع لعشاق التقنية.',b:()=>make.robot() },
  { id:'ball',n:'كرة ملونة',p:4,a:[3,9],k:['move'],why:'لعبة حركة ونشاط في الهواء الطلق.',b:()=>make.ball() },
  { id:'artkit',n:'مجموعة أدوات الرسم',p:12,a:[5,15],k:['art'],why:'ألوان وأدوات لإطلاق الخيال.',b:()=>make.artkit() },
  { id:'memory',n:'لعبة الذاكرة',p:9,a:[5,12],k:['all','build'],why:'درّب الذاكرة والتركيز بمطابقة الرموز.',b:()=>make.memory() },
  { id:'science',n:'مختبر العلوم',p:20,a:[9,15],k:['build','art'],why:'تجارب واستكشاف مبسط للعلوم.',b:()=>make.science() },
  { id:'board',n:'لعبة استراتيجية',p:16,a:[10,15],k:['all'],why:'خطط وتحلّ التحديات مع الأصدقاء.',b:()=>make.board() },
];
const cache = new Map();
// One mesh per material instead of one per part: a cart drops from about 60 draws to 6.
function parts(t, i) { const key = t.id + i; if (cache.has(key)) return cache.get(key); const src = t.b(t.v ? t.v[i] : undefined); src.updateMatrixWorld(true); const by = new Map();
  src.traverse(m => { if (!m.isMesh) return; let g = m.geometry.clone(); if (g.index) g = g.toNonIndexed(); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); g.applyMatrix4(m.matrixWorld); by.has(m.material) ? by.get(m.material).push(g) : by.set(m.material, [g]); });
  const out = [...by].map(([m, gs]) => [mergeGeometries(gs), m]); cache.set(key, out); return out; }
export function buildToy(t, variant = 0) {
  const inner = new T.Group(); for (const [g, m] of parts(t, t.v ? variant % t.v.length : 0)) { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; inner.add(o); } inner.scale.setScalar(.93 * (t.s || 1)); inner.updateMatrixWorld(true);
  const bb = new T.Box3().setFromObject(inner), c = bb.getCenter(new T.Vector3()), size = bb.getSize(new T.Vector3()); inner.position.sub(c); const g = new T.Group(); g.add(inner); return { group: g, size };
}
