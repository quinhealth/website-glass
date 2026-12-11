(()=>{var cc=`/* Lunar hero glass: scene styles, extracted from the v4 prototype (index.html). Everything is scoped to #gx,
   except .hero-fade. The page (Webflow) owns the headline, lede, buttons and section layout. */
[data-lunar-glass]{--bg:var(--_lunar-color---bg,#fafafa)}
.hero-fade{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,transparent 0%,transparent 72%,var(--bg) 100%)}
@media (min-aspect-ratio:11/10){.hero-fade{display:none}}
@media (max-aspect-ratio:11/10){.hero-fade{background:linear-gradient(180deg,transparent 0%,transparent 44%,var(--bg) 58%)}}
/* glass scene, scoped to #gx. Values are the Claims UI test page's, unchanged unless noted */
#gx{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;contain:paint;transform:translateZ(0);
  --ground:#dfe2e6;--ink:#21242d;--rev:#8a5cf0;--a-cyan:#64D8EA;--a-lav:#C09EFE;--a-pink:#FB94C7;--a-peach:#FFDCB1;--th:#1a6bad;--critical:#e0555a;--success:#2f9e6e;--rim:1;--printSh:1;background:var(--ground);font-family:Inter,system-ui,sans-serif;color:var(--ink)}
#gx #stage{position:absolute;left:50%;top:50%;width:1920px;height:1080px;margin:-540px 0 0 -960px;overflow:hidden;background:var(--ground);transform-origin:center}
#gx #gbg{position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply}
#gx #shade{position:absolute;inset:0;pointer-events:none;opacity:.22;background:linear-gradient(180deg,rgba(118,128,142,.50) 0%,rgba(170,178,190,.24) 34%,rgba(255,255,255,0) 62%),radial-gradient(70% 60% at 50% 70%,rgba(255,255,255,0),rgba(150,158,170,.22))}
#gx .grain{position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:0;background-size:160px 160px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
#gx #fade{position:absolute;inset:0;background:var(--ground);pointer-events:none;opacity:0}
#gx #world{position:absolute;inset:0;perspective:2250px;perspective-origin:50% 45%}
#gx #cam{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
#gx #panel{position:absolute;left:0;top:0;width:1200px;height:1050px;transform-style:preserve-3d}
#gx .pl{position:absolute;inset:0;transform-style:preserve-3d}
#gx #floor{position:absolute;left:-1800px;top:-1500px;width:4800px;height:4200px;transform:translateZ(-150px);transform-style:preserve-3d}
#gx #under{transform:translateZ(.2px)}#gx #pool0{transform:translateZ(.4px)}#gx #pool1{transform:translateZ(.6px)}#gx #pool2{transform:translateZ(.8px)}#gx #pool3{transform:translateZ(1px)}#gx #pShadow{transform:translateZ(1.3px)}#gx #floor>[id^=uiShadow]{transform:translateZ(1.6px)}
#gx .pool{position:absolute;border-radius:50%} /* site: soft gradient, no blur filter or multiply (both re-ran every frame) */
#gx #under{position:absolute;left:1900px;top:1600px;width:1000px;height:850px;border-radius:120px;opacity:0}
#gx #floorP{position:absolute;transform:translateZ(.6px)} /* the slab's shadow and the coloured light pools, painted as one floor layer */
#gx #floor>[id^=uiShadow]{position:absolute;left:1840px;top:1572px;width:1200px;height:1050px;filter:blur(5px);opacity:calc(.15 * var(--printSh))}
#gx #floor>[id^=uiShadow] *{color:#1b2232!important;text-shadow:none!important}
#gx .edge{position:absolute;inset:0;border-radius:42px;border:1.5px solid rgba(196,206,224,.55);pointer-events:none}
#gx .back{position:absolute;inset:0;border-radius:42px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(220,228,242,.06));box-shadow:0 0 0 1px rgba(78,88,104,.22)}
#gx #spill{position:absolute;inset:-30px;border-radius:72px;filter:blur(34px);opacity:0;pointer-events:none}
#gx .face{position:absolute;inset:0;border-radius:42px;box-shadow:inset 0 2px 0 rgba(255,255,255,calc(1*var(--rim))),inset 0 -2px 0 rgba(255,255,255,calc(.85*var(--rim))),inset 1.5px 0 0 rgba(255,255,255,calc(.75*var(--rim))),inset -1.5px 0 0 rgba(255,255,255,calc(.75*var(--rim))),inset 0 0 4px 0 rgba(255,255,255,calc(.4*var(--rim))),inset 0 0 18px -6px rgba(255,255,255,calc(.5*var(--rim)*(1 - var(--rimHard,1)))),inset 0 -10px 14px -14px rgba(60,70,88,.14),0 0 0 1px rgba(78,88,104,calc(.32*var(--rimHard,1)))}
#gx .face>.layer{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
#gx #noiseL{mix-blend-mode:overlay;opacity:0;background-size:160px 160px}
#gx #pvL{-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);background:linear-gradient(180deg,rgba(255,255,255,.36),rgba(255,255,255,.16) 55%,rgba(255,255,255,.26))}
#gx #bevel{position:absolute;border-radius:30px;box-shadow:0 0 0 1px rgba(80,90,106,.16),inset 0 1px 0 rgba(255,255,255,.8),0 1px 0 rgba(255,255,255,.55);pointer-events:none}
#gx #crim{padding:1.5px;background:linear-gradient(145deg,color-mix(in srgb,var(--rev) 22%,#fff),var(--rev));opacity:.55;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
#gx .ring{inset:-1px!important;padding:3px;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
#gx #glintL{}#gx #ggL{padding:10px} /* site: no blur filters on the rim lights */
#gx .spec{overflow:hidden}
#gx .spec i{position:absolute;top:-40%;width:420px;height:180%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.10) 40%,rgba(255,255,255,.18) 50%,rgba(255,255,255,.10) 60%,transparent);will-change:transform}
#gx .ui{position:absolute;inset:0} /* flat: printed UI paints as one layer (3D here made every UI element its own GPU layer) */
#gx .hdiv{position:absolute;left:56px;right:56px;height:1px;background:rgba(30,38,54,.15);box-shadow:0 1px 0 rgba(255,255,255,.7)}
#gx #anchor{position:absolute;width:1px;height:1px}
#gx #cursor{position:absolute;left:0;top:0;pointer-events:none;opacity:0}
#gx #cursor svg{display:block;filter:drop-shadow(0 6px 8px rgba(20,26,40,.28))}
/* Assistant scene */
#gx .as-ico{position:absolute;left:84px;top:68px;width:64px;height:64px;border-radius:20px;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.55),transparent 60%),linear-gradient(140deg,color-mix(in srgb,var(--a-cyan) 30%,transparent),color-mix(in srgb,var(--a-lav) 34%,transparent) 55%,color-mix(in srgb,var(--a-pink) 28%,transparent));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.15),0 10px 18px -10px rgba(28,36,54,.4)}
#gx .as-ico svg,#gx .amsg .av2 svg,#gx .think .av2 svg{position:absolute;inset:14px}
#gx .amsg .av2 svg,#gx .think .av2 svg{inset:10px}
#gx .as-title{position:absolute;left:170px;top:76px;font:500 44px/1.1 Inter,sans-serif;color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.55)}
#gx .pcap{position:absolute;right:84px;top:72px;height:58px;padding:0 10px 0 24px;border-radius:29px;display:flex;align-items:center;gap:16px;white-space:nowrap;font:400 21px/1 Inter,sans-serif;color:#5b6075;background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.04) 60%,rgba(255,255,255,.1));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.14),0 8px 14px -8px rgba(28,36,54,.3)}
#gx .pcap b{font-weight:500;font-size:23px;color:var(--ink)}
#gx .pcap .age{padding:7px 12px;border-radius:10px;font:500 19px/1 Inter,sans-serif;color:var(--ink);background:rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 0 0 1px rgba(120,132,156,.25)}
#gx .ubub{position:absolute;right:84px;top:216px;padding:22px 30px;border-radius:30px 30px 10px 30px;font:400 26px/1.35 Inter,sans-serif;color:var(--ink);white-space:nowrap;text-shadow:0 1px 0 rgba(255,255,255,.55);opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 60%),color-mix(in srgb,var(--a-lav) 12%,transparent);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.14),0 10px 16px -10px rgba(28,36,54,.32)}
#gx .amsg{position:absolute;left:84px;top:330px;width:1032px;opacity:0}
#gx .amsg .av2,#gx .think .av2{position:absolute;left:0;top:-4px;width:46px;height:46px;border-radius:15px;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(120,132,156,.25),0 0 0 1px rgba(78,88,104,.12)}
#gx .amsg p{margin:0 0 0 66px;font:400 26px/1.4 Inter,sans-serif;color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.55)}
#gx .think{position:absolute;left:84px;top:330px;height:40px;opacity:0}
#gx .think span{position:absolute;left:66px;top:4px;white-space:nowrap;font:400 26px/1.2 Inter,sans-serif;color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(90deg,#5b6075 0%,#5b6075 38%,var(--a-lav) 48%,var(--a-cyan) 52%,#5b6075 62%,#5b6075 100%);background-size:300% 100%}
#gx .lab{position:absolute;left:150px;top:412px;width:966px;padding:8px 30px 10px;border-radius:24px;opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.03) 50%,rgba(255,255,255,.08));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.14),0 12px 20px -12px rgba(28,36,54,.32)}
#gx .lab .lt{height:48px;display:flex;align-items:center;gap:14px;font:500 23px/1 Inter,sans-serif;color:var(--ink)}
#gx .lab .lt span{font-weight:400;font-size:20px;color:#5b6075}
#gx .lr{display:grid;grid-template-columns:1.5fr 1.15fr 1.1fr 104px;align-items:center;height:46px;font:400 23px/1 Inter,sans-serif;color:var(--ink);border-top:1px solid rgba(30,38,54,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
#gx .lr.lh{font:500 18px/1 Inter,sans-serif;color:var(--th);border-top:0;box-shadow:none;height:40px}
#gx .lr .rg{color:#5b6075}
#gx .fl{justify-self:start;padding:6px 12px;border-radius:9px;font:500 17px/1 Inter,sans-serif;color:var(--critical);background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.04)),color-mix(in srgb,var(--critical) 9%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 0 0 1px color-mix(in srgb,var(--critical) 24%,transparent)}
#gx .conf{position:absolute;left:560px;top:792px;height:62px;display:flex;align-items:center;font:400 21px/1 Inter,sans-serif;color:#5b6075;opacity:0;white-space:nowrap}
#gx .inp{position:absolute;left:84px;right:84px;top:906px;height:76px;border-radius:38px;padding:0 100px 0 34px;display:flex;align-items:center;white-space:nowrap;font:400 26px/1 Inter,sans-serif;color:var(--ink);background:linear-gradient(180deg,rgba(40,48,66,.06),rgba(255,255,255,.1));box-shadow:inset 0 2px 6px rgba(28,36,54,.16),inset 0 0 0 1px rgba(120,132,156,.3),0 1px 0 rgba(255,255,255,.85),0 0 0 1px rgba(78,88,104,.1)}
#gx .inp .ph{position:absolute;left:34px;color:#6b7184}
#gx .inp .caret{display:inline-block;width:2.5px;height:32px;margin-left:2px;background:var(--ink);border-radius:1px}
#gx .inp .send{position:absolute;right:10px;top:10px;width:56px;height:56px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,calc(.34 + .12*var(--on,0))),rgba(255,255,255,.06) 60%,rgba(255,255,255,.16));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(120,132,156,.26),0 0 0 1px rgba(78,88,104,.13),0 6px 12px -7px rgba(28,36,54,.22)}
#gx .inp .send svg{position:absolute;inset:15px;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
#gx .abw{position:absolute;left:150px;top:792px;width:388px;height:62px;transform-style:preserve-3d}
#gx .abw>*{position:absolute;inset:0;border-radius:16px}
#gx .ash{background:color-mix(in srgb,var(--success) calc(var(--d,0)*30%),rgba(40,50,70,.28));border-radius:18px!important}
#gx .ax{transform-style:preserve-3d}#gx .ax b{position:absolute;inset:0;border-radius:16px;border:1px solid color-mix(in srgb,color-mix(in srgb,var(--success) 45%,#fff) calc(var(--d,0)*100%),rgba(150,160,180,.45));background:color-mix(in srgb,color-mix(in srgb,var(--success) 5%,transparent) calc(var(--d,0)*100%),rgba(255,255,255,.04))}
#gx .abtn{display:flex;align-items:center;justify-content:center;gap:14px;font:500 24px/1 Inter,sans-serif;white-space:nowrap}
#gx .abtn.a{color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.6);background:linear-gradient(180deg,rgba(255,255,255,calc(.38 - .2*var(--p,0))),rgba(255,255,255,.06) 60%,rgba(255,255,255,.18));box-shadow:inset 0 1.5px 0 rgba(255,255,255,calc(.95 - .4*var(--p,0))),inset 0 -1.5px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(120,132,156,.26),inset 0 calc(3px*var(--p,0)) calc(8px*var(--p,0)) rgba(60,70,90,.18),0 0 0 1px rgba(78,88,104,.13),0 8px 16px -9px rgba(28,36,54,.22)}
#gx .abtn.b{color:color-mix(in srgb,var(--success) 82%,var(--ink));opacity:0;text-shadow:0 1px 0 rgba(255,255,255,.75);background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0) 35%),color-mix(in srgb,color-mix(in srgb,var(--success) 70%,#5dffb0) 13%,transparent);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px color-mix(in srgb,var(--success) 38%,rgba(255,255,255,.25)),0 0 0 1px color-mix(in srgb,var(--success) 16%,rgba(78,88,104,.1)),0 8px 20px -9px color-mix(in srgb,var(--success) 45%,transparent)}
#gx .abtn svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#gx .abtn.b svg{stroke:var(--success);stroke-width:2.6}
/* scroll: on wide screens the glass is fixed to the viewport so it can travel from the hero into the thesis section */
/* intro: the glass starts hidden and fades and rises into place once it is built and its font is ready */
#gx{opacity:0;transition:opacity 1.4s cubic-bezier(.25,.6,.3,1)}#gx.in{opacity:1}
#gx #world{transform:translateY(22px);transition:transform 1.8s cubic-bezier(.2,.7,.2,1)}#gx.in #world{transform:none}
@media (prefers-reduced-motion:reduce){#gx{opacity:1}#gx #world{transform:none}}
#gx.run{position:fixed;inset:0;height:100vh;z-index:0;background:transparent}
/* dark theme: the glass scene is drawn for a light ground, so it is shown as its night negative (light ground goes dark, dark print goes light, hues kept) */
:root[data-theme=dark] #gx #stage{filter:invert(1) hue-rotate(180deg)}
:root[data-theme=dark] #gx{--ground:#d8dbe4!important} /* this ground comes out of the night filter as anthracite #21242d, matching the page */
/* no will-change on glass layers: it split the face into separate GPU layers and pinned their memory (measured) */
.hero~section,.hero~footer{position:relative;z-index:1}
#gx .ghost{display:none;transform-style:preserve-3d}
#gx .ghost .gface{position:absolute;inset:0;border-radius:42px;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(228,234,246,.08) 55%,rgba(255,255,255,.14));
  box-shadow:inset 0 2px 0 rgba(255,255,255,.95),inset 0 -2px 0 rgba(255,255,255,.8),inset 1.5px 0 0 rgba(255,255,255,.7),inset -1.5px 0 0 rgba(255,255,255,.7),inset 0 0 4px rgba(255,255,255,.4),0 0 0 1px rgba(78,88,104,.22)}
/* middle layer: plain glass, a little bolder than the base ghost so it reads as its own sheet */
#gx #gh1 .gface{background:linear-gradient(122deg,rgba(255,255,255,0) 36%,rgba(255,255,255,.4) 38%,rgba(255,255,255,.28) 44%,rgba(255,255,255,0) 46%),linear-gradient(160deg,rgba(250,252,252,.66),rgba(206,220,220,.52) 50%,rgba(230,238,238,.6));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.25),inset 0 0 0 5px rgba(150,172,170,.07),inset 0 0 18px rgba(170,192,190,.25),0 0 0 1px rgba(80,100,100,.26),0 18px 40px -20px rgba(110,130,130,.3)}
#gx #gh1 .gbev{box-shadow:0 0 0 1px rgba(80,90,106,.2),inset 0 1px 0 #fff,0 1px 0 rgba(255,255,255,.7)}
#gx .ghost .gbev{position:absolute;inset:28px;border-radius:14px;box-shadow:0 0 0 1px rgba(80,90,106,.14),inset 0 1px 0 rgba(255,255,255,.8),0 1px 0 rgba(255,255,255,.55)}
#gx .hplan{position:absolute;inset:0;opacity:0;pointer-events:none}
#gx .hplan svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#gx .hplan svg *{fill:none;stroke:rgba(58,66,84,.34);stroke-linecap:round}
#gx #uglow{position:absolute;left:1650px;top:1350px;width:1500px;height:1350px;opacity:0;display:none;
  background:radial-gradient(closest-side,rgba(255,206,176,.30),rgba(200,168,252,.18) 52%,rgba(200,168,252,.05) 74%,rgba(255,255,255,0))} /* soft peach to purple glow under the stack */
/* scroll: high gloss on the top sheet. A bright diagonal sheen, a white top rim and a blue inner edge */
/* strong directional light: two hard-edged reflected light bars across the face, a hot corner where the light enters, and a mirror falloff */
#gx #glossL{opacity:0;background:
  linear-gradient(122deg,rgba(255,255,255,0) 31%,rgba(255,255,255,.12) 33%,rgba(255,255,255,.82) 34.5%,rgba(255,255,255,.62) 41%,rgba(255,255,255,.12) 42.5%,rgba(255,255,255,0) 44%,rgba(255,255,255,0) 48%,rgba(255,255,255,.5) 49%,rgba(255,255,255,.38) 52%,rgba(255,255,255,0) 53%),
  radial-gradient(38% 34% at 6% 4%,rgba(255,255,255,.95),rgba(255,255,255,.35) 45%,rgba(255,255,255,0) 75%),
  linear-gradient(128deg,rgba(255,255,255,.45) 0%,rgba(255,255,255,.08) 22%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 70%,rgba(255,255,255,.12) 86%,rgba(255,255,255,.5) 100%),
  linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,0) 12%);
  background-size:220% 220%,100% 100%,100% 100%,100% 100%;background-repeat:no-repeat; /* the light bars layer is oversized so scroll can slide it across the face */
  /* realistic edge: a hairline highlight on the lit top edge, a thin bright lip, then a soft darker refraction band where you see into the thickness */
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(255,255,255,.22),inset 0 0 0 5px rgba(150,172,170,.07),inset 0 0 14px rgba(170,192,190,.22),inset 0 0 40px rgba(220,232,232,.18)}
#gx #blueL{opacity:0;background:linear-gradient(160deg,rgba(212,226,228,.30),rgba(194,212,214,.20) 55%,rgba(214,226,228,.26))} /* natural soda-lime glass: a faint grey-aqua, not blue */ /* scroll: the top sheet picks up a light blue glass hue */
/* scroll: Lunar app icons on the top sheet, laid out like an iPhone home screen in landscape (panel up = screen top right in the stack view).
   Clear glass tiles and etched glyphs from Glass Layers (Hospital), scaled from its 80px pane to 156px */
#gx .apps{position:absolute;inset:0;opacity:0;visibility:hidden;pointer-events:none}
#gx .app{position:absolute;width:156px;height:156px}
#gx .app .ip{position:absolute;inset:0;border-radius:40px;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.04) 22%,rgba(255,255,255,.02) 85%,rgba(255,255,255,.10));
  box-shadow:inset 0 3px 0 #fff,inset 0 -3px 0 rgba(255,255,255,.85),inset 2.4px 0 0 rgba(255,255,255,.7),inset -2.4px 0 0 rgba(255,255,255,.7),inset 0 0 6px rgba(255,255,255,.35),inset 0 -12px 16px -16px rgba(60,70,88,.12),0 0 0 1.5px rgba(78,88,104,.30),0 2px 2px rgba(30,38,52,.10),0 24px 34px -22px rgba(30,40,58,.38)}
#gx .app .ip::before{content:"";position:absolute;inset:10px;border-radius:30px;box-shadow:0 0 0 1.5px rgba(80,90,106,.16),inset 0 1.5px 0 rgba(255,255,255,.75),0 1.5px 0 rgba(255,255,255,.55)}
#gx .app.pt .ip{border-radius:50%}#gx .app.pt .ip::before{border-radius:50%}
#gx .app svg{position:absolute;left:34px;top:34px;width:88px;height:88px;overflow:visible}
#gx .app b{position:absolute;left:-40px;right:-40px;top:174px;text-align:center;font:500 22px/1 Inter,sans-serif;color:#2a2f38;text-shadow:0 1px 0 rgba(255,255,255,.6);white-space:nowrap}
/* Claims, Analytics and Med rec scenes (values from the Claims UI test page). Rows carry no will-change: every extra layer costs GPU memory */
#gx .hd{position:absolute;top:118px;font:500 21px/1 Inter,sans-serif;color:var(--th);letter-spacing:.01em}
#gx .div{position:absolute;left:56px;right:56px;height:1px;background:rgba(30,38,54,.15);box-shadow:0 1px 0 rgba(255,255,255,.7)}
#gx .row{position:absolute;left:0;right:0;height:96px;transform-style:preserve-3d}
#gx .row .c{position:absolute;top:0;height:96px;display:flex;align-items:center;font:400 31px/1 Inter,sans-serif;color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.55);white-space:nowrap}
#gx .row .div{top:96px}
#gx .glow{position:absolute;left:56px;right:56px;top:1px;height:94px;opacity:0}
#gx .acc{position:absolute;left:56px;top:1px;width:3.5px;height:94px;border-radius:2px;opacity:0}
#gx .st{left:800px;width:300px;transform-style:preserve-3d}
#gx .st>*{position:absolute;left:0;top:50%;transform:translateY(-50%);opacity:0}
#gx .skel{width:110px;height:24px;border-radius:5px;background:rgba(40,48,66,.10);box-shadow:inset 0 1px 0 rgba(30,38,54,.10),0 1px 0 rgba(255,255,255,.7);overflow:hidden}
#gx .skel i{position:absolute;top:0;bottom:0;width:60px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent)}
#gx .tagbg{left:0!important;width:var(--pw,128px);height:50px;border-radius:25px;background:linear-gradient(180deg,rgba(255,255,255,calc(.26 - .16*var(--p,0))),rgba(255,255,255,.04) 60%,rgba(255,255,255,.12)),color-mix(in srgb,var(--critical) calc(11% + 6%*var(--p,0)),transparent);box-shadow:inset 0 1.5px 0 rgba(255,255,255,calc(.95 - .5*var(--p,0))),inset 0 -1.5px 0 rgba(255,255,255,.55),inset 0 0 0 1px color-mix(in srgb,var(--critical) 24%,rgba(120,132,156,.24)),inset 0 calc(3px*var(--p,0)) calc(8px*var(--p,0)) color-mix(in srgb,var(--critical) 30%,transparent),0 0 0 1px rgba(78,88,104,.15),0 calc(8px - 6px*var(--p,0)) calc(14px - 8px*var(--p,0)) -8px color-mix(in srgb,var(--critical) 50%,rgba(28,36,54,.35))}
#gx .tagx{left:0!important;width:var(--pw,128px);height:50px;transform-style:preserve-3d}
#gx .tagx b{position:absolute;inset:0;border-radius:25px;border:1px solid color-mix(in srgb,var(--critical) 26%,rgba(120,132,156,.4));background:color-mix(in srgb,var(--critical) 7%,rgba(255,255,255,.08))}
#gx .tagsh{left:0!important;width:var(--pw,128px);height:50px;border-radius:27px;background:color-mix(in srgb,var(--critical) 30%,rgba(28,36,54,.5))}
#gx .w-den{color:var(--critical)!important;font:500 24px/1 Inter,sans-serif!important;left:24px!important;text-shadow:0 1px 0 rgba(255,255,255,.6)!important;transform-origin:40px 50%}
#gx .st>.pill{margin-top:0}
#gx .pill{position:absolute;top:50%;height:50px;margin-top:-25px;padding:0 24px;border-radius:25px;display:flex;align-items:center;overflow:hidden;font:500 24px/1 Inter,sans-serif;color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.6);background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 60%,rgba(255,255,255,.12));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(120,132,156,.24),0 0 0 1px rgba(78,88,104,.15),0 8px 14px -8px rgba(28,36,54,.35)}
#gx .cap{position:absolute;left:0;width:1200px;text-align:center;top:648px;font:400 29px/1 Inter,sans-serif;color:var(--ink);opacity:0;text-shadow:0 1px 0 rgba(255,255,255,.55)}
#gx #beat,#gx #chk{position:absolute;left:520px;top:700px;width:160px;height:70px;overflow:visible;opacity:0}#gx #chk{left:565px;width:70px}
#gx .ctx{position:absolute;right:84px;top:72px;height:58px;padding:0 24px;border-radius:29px;display:flex;align-items:center;gap:12px;white-space:nowrap;font:400 21px/1 Inter,sans-serif;color:#5b6075;background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.04) 60%,rgba(255,255,255,.1));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.14),0 8px 14px -8px rgba(28,36,54,.3)}
#gx .ctx b{font-weight:500;color:var(--ink)}#gx .ctx i{width:12px;height:12px;border-radius:4px;background:var(--rev);box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
#gx .chart{position:absolute;left:150px;top:412px;width:966px;height:466px;border-radius:24px;opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.03) 50%,rgba(255,255,255,.08));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.14),0 12px 20px -12px rgba(28,36,54,.32)}
#gx .chart .ct{position:absolute;left:30px;top:26px;font:500 24px/1 Inter,sans-serif;color:var(--ink)}
#gx .chart .cs{position:absolute;left:30px;top:60px;font:400 19px/1 Inter,sans-serif;color:#5b6075}
#gx .chart .chv{position:absolute;right:30px;top:20px;text-align:right;font:500 46px/1 Inter,sans-serif;color:var(--ink);white-space:nowrap}
#gx .chart .chv small{font:400 22px/1 Inter,sans-serif;color:#5b6075;margin-left:6px}
#gx .chart .dl{position:absolute;right:30px;top:76px;font:400 19px/1 Inter,sans-serif;color:#5b6075;white-space:nowrap}
#gx .chart svg.plot{position:absolute;left:30px;top:118px;width:906px;height:322px;overflow:visible}
#gx .plot text{font:400 16px Inter,sans-serif;fill:#6b7184}#gx .plot .gl{stroke:rgba(30,38,54,.10);stroke-width:1}#gx .plot .tg{stroke:rgba(30,38,54,.38);stroke-width:1.5;stroke-dasharray:6 6}
#gx .plot .ln{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}#gx .plot .pt{fill:#fff;stroke-width:2.5}#gx .plot .xh{stroke:rgba(30,38,54,.35);stroke-width:1.5}
#gx .ctip{position:absolute;padding:12px 16px;border-radius:14px;white-space:nowrap;font:400 18px/1.25 Inter,sans-serif;color:#5b6075;opacity:0;transform:translate(-50%,-100%);background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.3));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(120,132,156,.25),0 0 0 1px rgba(78,88,104,.14),0 10px 18px -8px rgba(28,36,54,.35)}
#gx .ctip b{display:block;font:500 22px/1.2 Inter,sans-serif;color:var(--ink)}
#gx{--warning:#b26b00}
#gx .mr-ico{position:absolute;left:84px;top:68px;width:64px;height:64px;border-radius:20px;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.55),transparent 60%),linear-gradient(140deg,color-mix(in srgb,#29b7cd 26%,transparent),color-mix(in srgb,#1a8bd9 22%,transparent));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.15),0 10px 18px -10px rgba(28,36,54,.4)}
#gx .mr-ico svg{position:absolute;inset:15px;fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#gx .mr-title{position:absolute;left:170px;top:68px;font:500 38px/1.1 Inter,sans-serif;color:var(--ink);text-shadow:0 1px 0 rgba(255,255,255,.55)}
#gx .mr-stat{position:absolute;left:172px;top:126px;width:700px;height:30px}
#gx .mr-stat .av3{position:absolute;left:0;top:2px;width:24px;height:24px}#gx .mr-stat .av3 svg{width:24px;height:24px}
#gx .mr-stat span{position:absolute;left:34px;top:4px;white-space:nowrap;font:400 20px/1.2 Inter,sans-serif;color:#5b6075;opacity:0}
#gx .mr-stat .s1{color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(90deg,#5b6075 0%,#5b6075 38%,var(--a-lav) 48%,var(--a-cyan) 52%,#5b6075 62%,#5b6075 100%);background-size:300% 100%}
#gx .mr-stat .s4{color:var(--ink)}
#gx .mrow .c{height:92px}#gx .mrow .glow{height:90px}
#gx .scan{position:absolute;left:56px;right:56px;top:1px;height:90px;opacity:0;background-size:300% 100%;background-image:linear-gradient(90deg,transparent 0%,transparent 36%,color-mix(in srgb,var(--a-cyan) 16%,transparent) 45%,color-mix(in srgb,var(--a-lav) 24%,transparent) 50%,color-mix(in srgb,var(--a-pink) 14%,transparent) 55%,transparent 64%,transparent 100%)}
#gx .fld{position:absolute;top:50%;margin-top:-27px;width:264px;height:54px;border-radius:12px;display:flex;align-items:center;padding:0 48px 0 16px;white-space:nowrap;overflow:hidden;font:400 22px/1 Inter,sans-serif;color:var(--ink);background:linear-gradient(180deg,rgba(40,48,66,.05),rgba(255,255,255,.12));box-shadow:inset 0 2px 5px rgba(28,36,54,.14),inset 0 0 0 1px rgba(120,132,156,.32),0 1px 0 rgba(255,255,255,.85),0 0 0 calc(2px*var(--f,0)) #0069CC,0 0 0 calc(2px*var(--w,0)) color-mix(in srgb,var(--warning) 70%,transparent)}
#gx .fph{position:absolute;left:18px;color:#6b7184}
#gx .fld .caret{display:inline-block;width:2px;height:28px;margin-left:1px;background:var(--ink);border-radius:1px}
#gx .chev{position:absolute;right:12px;top:13px;width:28px;height:28px}#gx .chev svg{width:28px;height:28px;fill:none;stroke:#5b6075;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
#gx .okc{position:absolute;top:50%;margin-top:-19px;width:38px;height:38px;border-radius:50%;opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.04)),color-mix(in srgb,var(--success) 10%,transparent);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.95),inset 0 0 0 1px color-mix(in srgb,var(--success) 28%,transparent),0 0 0 1px rgba(78,88,104,.12),0 6px 10px -6px rgba(28,36,54,.3)}
#gx .okc svg{position:absolute;inset:8px;fill:none;stroke:var(--success);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:calc(100 - 100*var(--k,0))}
#gx .warn{position:absolute;top:50%;margin-top:-20px;height:40px;padding:0 14px;border-radius:10px;display:flex;align-items:center;white-space:nowrap;font:500 19px/1 Inter,sans-serif;color:var(--warning);opacity:0;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.04)),color-mix(in srgb,var(--warning) 10%,transparent);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 0 0 1px color-mix(in srgb,var(--warning) 28%,transparent)}
#gx .mr-sum{position:absolute;left:84px;top:838px;height:62px;display:flex;align-items:center;font:400 21px/1 Inter,sans-serif;color:#5b6075}
#gx .conf.mr-conf{left:530px;top:838px}
#gx .pop{position:absolute;left:690px;top:522px;width:320px;transform-style:preserve-3d;opacity:0}
#gx .popsh{position:absolute;left:0;right:0;top:6px;height:260px;border-radius:16px;background:rgba(28,36,54,.26)}
#gx .popb{position:relative;padding:8px;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(246,248,252,.93));box-shadow:inset 0 1.5px 0 #fff,inset 0 0 0 1px rgba(120,132,156,.22),0 0 0 1px rgba(78,88,104,.16)}
#gx .opt{height:54px;display:flex;align-items:center;padding:0 14px;border-radius:10px;font:400 22px/1 Inter,sans-serif;color:var(--ink);white-space:nowrap}
#gx .opt b{font-weight:600}#gx .opt.hl{background:rgba(0,105,204,.08);box-shadow:inset 0 0 0 1px rgba(0,105,204,.2)}

`;var hc=`
  <div id="gx" role="img" aria-label="An Assistant conversation printed on a slab of clear glass, seen close up as the camera slowly drifts and turns. A clinician asks for today\u2019s lab results, the Assistant returns them with three values flagged, and the results are added to the H&amp;P note. Sample patient.">
    <div id="stage"><div id="gbg"></div><div id="shade"></div><div class="grain" id="bgGrain"></div>
      <div id="world"><div id="cam"><div id="panel"></div></div></div>
      <div id="cursor"><svg width="34" height="44" viewBox="0 0 17 22"><path d="M1 1v17.2l4.3-4.1 2.9 6.6 2.9-1.3-2.9-6.4h6.1z" fill="#14161c" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg></div>
      <div id="fade"></div></div>
  </div>
  <div class="hero-fade" aria-hidden="true"></div>
<div class="hero-fade" aria-hidden="true"></div>`;function dc(i,e){let t=w=>document.getElementById(w),n=t("gx"),s=t("stage"),r=t("cam"),a=t("cursor"),o=t("panel"),l=(w,P=0,Se=1)=>Math.max(P,Math.min(Se,w)),c=w=>w<.5?4*w*w*w:1-Math.pow(-2*w+2,3)/2,h=w=>1-Math.pow(1-w,3),d=(w,P,Se)=>l((w-P)/(Se-P)),u=(w,P,Se,_e=.4)=>Math.min(d(w,P,P+_e),1-d(w,Se-_e,Se)),f=(w,P,Se)=>w+(P-w)*Se,g=Math.PI/180,y=(w,P)=>{let Se=parseInt(w.slice(1),16);return`rgba(${Se>>16},${Se>>8&255},${Se&255},${l(P,0,1).toFixed(3)})`},m=[{az:-46,el:22,floor:.22},{az:-40,el:55,floor:.1},{az:89,el:3,floor:.08},{az:156,el:50,floor:.22}].map(w=>Object.assign({on:1,glint:4,refl:2.5,size:1,floor:.6,glowR:380,tx:0,tz:0,beam:20,gglow:.6},w)),p=[["gSize",.4,2,1],["gInt",0,1.2,0],["gSpeed",0,4,1],["bgNoise",0,1,0],["light",.3,2.5,.9],["lightAz",-180,180,0],["lightTilt",-40,40,0],["under",0,.8,0],["spill",0,1,0],["tileRim",0,2,1],["haze",0,1.5,1],["tileFrost",0,30,0],["tintAmt",0,1,.5],["gNoise",0,1,0],["tileLift",0,2,1],["pvW",2,16,7],["pvB",0,14,5],["thick",.4,3,2],["round",0,1,1],["printSh",0,3,1]],I={};p.forEach(w=>I[w[0]]=w);let T=()=>{let w={pv:1,edge:"round",colours:["#b9c9cc","#dbc8fd","#fb94c7","#ffdcb1"],bg:"#fafafa",tint:"#d7e3ee",lights:{on:1,L:m.map(P=>Object.assign({},P))}};return p.forEach(P=>w[P[0]]=P[3]),w},E="lunarSiteGlass",R=T(),C=w=>{let P=T(),Se=0;return Object.entries(w||{}).forEach(([_e,Be])=>{I[_e]&&typeof Be=="number"?(P[_e]=l(Be,I[_e][1],I[_e][2]),Se++):_e==="colours"&&Array.isArray(Be)?(Be.slice(0,4).forEach((vt,ze)=>{/^#[0-9a-f]{6}$/i.test(vt)&&(P.colours[ze]=vt)}),Se++):(_e==="bg"||_e==="tint")&&/^#[0-9a-f]{6}$/i.test(Be)?(P[_e]=Be,Se++):_e==="lights"&&Be&&Array.isArray(Be.L)?(P.lights={on:Be.on?1:0,L:m.map((vt,ze)=>Object.assign({},vt,Be.L[ze]||{}))},Se++):_e==="pv"?P.pv=Be?1:0:_e==="edge"&&(Be==="round"||Be==="flat")&&(P.edge=Be)}),[P,Se]};try{let w=JSON.parse(localStorage.getItem(E)||"null");w&&(R=C(w)[0])}catch{}let N=14,W=4,S='<svg viewBox="0 0 24 24"><defs><linearGradient id="agr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path fill="url(#agr)" d="M10 4c.5 4.4 3.1 7 7.5 7.5-4.4.5-7 3.1-7.5 7.5-.5-4.4-3.1-7-7.5-7.5 4.4-.5 7-3.1 7.5-7.5z"/><path fill="url(#agr)" d="M18.5 2c.2 1.7 1.2 2.7 2.9 2.9-1.7.2-2.7 1.2-2.9 2.9-.2-1.7-1.2-2.7-2.9-2.9 1.7-.2 2.7-1.2 2.9-2.9z"/></svg>',v,U,q;function J(){let w=`<div id="floor"><i id="uglow"></i><i id="under"></i><i id="floorP"></i></div>${[1,2].map(P=>`<div class="pl ghost" id="gh${P}"><div class="edge gedge" data-g="1"></div><div class="gface"><i class="gbev"></i></div>${P===2?`<div class="hplan" id="hplan">${Y}</div>`:""}</div>`).join("")}<div class="pl" id="slab"><i id="spill"></i><div class="back"></div>`;for(let P=1;P<=W;P++)w+=`<div class="edge" data-e="${P}"></div>`;w+=`<div class="face" id="face"><i class="layer" id="frostL"></i><i class="layer" id="tintL"></i><i class="layer" id="blueL"></i><i class="layer" id="glossL"></i><i class="layer" id="reflL"></i><i class="layer grain" id="noiseL"></i><i class="layer" id="pvL"></i><i id="bevel"></i><i class="layer" id="crim"></i><i class="layer ring" id="ggL"></i><i class="layer ring" id="glintL"></i><div class="ui" id="ui"></div><div class="apps" id="apps">${window.__lunarApps||""}</div><i class="layer spec"><i id="spec"></i></i><i id="anchor"></i></div><div class="pl" id="key"></div></div>`,o.innerHTML=w,t("noiseL").style.backgroundImage=getComputedStyle(t("bgGrain")).backgroundImage,v=t("ui"),U=t("key"),q=t("anchor")}let A=(w,P,Se)=>{let _e=w.__w||(w.__w={});_e[P]!==Se&&(_e[P]=Se,P==="text"?w.textContent=Se:P[0]==="@"?w.setAttribute(P.slice(1),Se):P[0]==="-"?w.style.setProperty(P,Se):w.style[P]=Se)},O=w=>(+w).toFixed(3),Q=(w,P)=>{let Se=w[0].slice(1);for(let _e=0;_e<w.length-1;_e++)if(P>=w[_e][0]){let Be=w[_e+1],vt=c(d(P,w[_e][0],Be[0]));Se=[f(w[_e][1],Be[1],vt),f(w[_e][2],Be[2],vt)]}return Se},ce=(w,P)=>l(w<P+.15?h(d(w,P-.04,P+.06)):1-h(d(w,P+.15,P+.45))),j=1,ve=!0,me=0,De=1,We=!0,Ye=0,ht=0;function ot(w,P,Se){if(A(a,"opacity",O(ve?P:0)),!ve||P<=0)return;q.style.left=w[0]+"px",q.style.top=w[1]+"px";let _e=n.getBoundingClientRect(),Be=q.getBoundingClientRect(),vt=Be.left-(_e.left+_e.width/2)-Ye,ze=Be.top-(_e.top+_e.height/2)-ht,be=-me*g,Lt=960+(vt*Math.cos(be)-ze*Math.sin(be))/(De*j),Ct=540+(vt*Math.sin(be)+ze*Math.cos(be))/(De*j);a.style.transform=`translate(${(Lt-3).toFixed(1)}px,${(Ct-2).toFixed(1)}px) rotate(${(-me).toFixed(3)}deg) scale(${O(Se)})`}let ne=()=>A(U,"transform",`translateZ(${((N+1)*R.thick+.8).toFixed(2)}px)`);function re(w,P,Se,_e,Be,vt,ze){let[be,Lt,Ct,je]=w.children,yt=9*P+2*Se,ke=yt-_e*(yt+2),nt=Math.max(0,ke);A(Ct,"opacity",O(P*(1-Be))),A(je,"opacity",O(P*Be)),A(Ct,"--p",O(_e)),[Ct,je].forEach(ut=>A(ut,"transform",`translateZ(${ke.toFixed(2)}px) scale(${(1-_e*.025).toFixed(4)})`)),A(be,"opacity",O(P*l(nt/9)*vt)),A(be,"filter",`blur(${(3+nt).toFixed(1)}px)`),A(be,"transform",`translate(${(nt*.25).toFixed(1)}px,${(nt*.8).toFixed(1)}px) scale(${(.96+nt*.004).toFixed(3)})`),A(Lt,"opacity",O(P*(1-Be*.6))),ze&&A(w,"--d",O(Be)),[...Lt.children].forEach((ut,Tt)=>{A(ut,"transform",`translateZ(${(ke*(Tt+1)/7).toFixed(2)}px)`),A(ut,"opacity",O(l(Math.abs(ke)/3)*.8))})}let Ce=(w,P,Se,_e)=>`<div class="abw" id="${w}"${P?` style="${P}"`:""}><i class="ash"></i><i class="ax">${"<b></b>".repeat(6)}</i><span class="abtn a">${Se}</span><span class="abtn b"><svg viewBox="0 0 24 24"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>${_e}</span></div>`,He='<div class="inp"><span class="ph">Ask the Assistant</span><span class="tx"></span><i class="caret"></i><i class="send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>',Pe=()=>{let w=P=>v.querySelector(P);return{ph:w(".ph"),tx:w(".tx"),caret:w(".caret"),send:w(".send"),sendSvg:w(".send svg"),ub:w(".ubub"),th:w(".think"),ths:w(".think span"),am:w(".amsg")}};function Ke(w,P,Se,_e,Be,vt,ze,be){let Lt=P<ze+.1?Math.round(_e.length*l((P-Be)/(vt-Be))):0,Ct=Se*1.6%1<.55,je=P<ze?0:Math.sin(Math.PI*d(P,ze,ze+.3)),yt=h(d(P,ze+.05,ze+.55)),ke=u(P,ze+.5,be,.25),nt=h(d(P,be,be+.6));A(w.tx,"text",_e.slice(0,Lt)),A(w.ph,"opacity",O(Lt?0:P>ze?d(P,ze+.2,ze+.5):1)),A(w.caret,"opacity",P>Be-.3&&P<ze+.05&&(Ct||P>Be&&P<vt)?"1":"0"),A(w.caret,"display",Lt||P>Be-.3&&P<ze?"":"none"),A(w.send,"--on",O((Lt?1:0)*(1-d(P,ze+.2,ze+.4)))),A(w.sendSvg,"stroke",Lt?"var(--ink)":"#8a90a2"),A(w.send,"transform",`scale(${O(1-je*.12)})`),A(w.ub,"opacity",O(yt)),A(w.ub,"transform",`translateY(${((1-yt)*60).toFixed(1)}px)`),A(w.th,"opacity",O(ke)),ke>0&&A(w.ths,"backgroundPosition",`${(100-Se*60%200).toFixed(1)}% 0`),A(w.am,"opacity",O(nt)),A(w.am,"clipPath",`inset(-10% ${((1-nt)*100).toFixed(1)}% -10% 0)`)}let mt="Show today\u2019s CBC and BMP results",Xe=[["Hemoglobin","10.2 g/dL","12.0\u201315.5","Low"],["WBC","13.8 K/\xB5L","4.5\u201311.0","High"],["Platelets","245 K/\xB5L","150\u2013400",""],["Sodium","138 mmol/L","135\u2013145",""],["Potassium","3.2 mmol/L","3.5\u20135.1","Low"]],H={name:"asst",dur:10.65,cam:{aim:[1330,375],s:.96,ry:0,rx:38,rz:13,px:600,py:525},html:()=>`<div class="as-ico">${S}</div><div class="as-title">Assistant</div><div class="pcap"><b>Maria Lopez</b><span>Mar-14-1958</span><span>MRN 00482913</span><span class="age">68y F</span></div><div class="hdiv" style="top:170px"></div><div class="ubub">${mt}</div><div class="think"><i class="av2">${S}</i><span>Pulling today\u2019s results\u2026</span></div><div class="amsg"><i class="av2">${S}</i><p>Here are Maria\u2019s results from this morning. Three values are outside the reference range.</p></div><div class="lab"><div class="lt">CBC and BMP<span>Collected Dec-10-2026 06:40a</span></div><div class="lr lh"><span>Test</span><span>Result</span><span>Range</span><span>Flag</span></div>`+Xe.map(([w,P,Se,_e])=>`<div class="lr"><span>${w}</span><span>${P}</span><span class="rg">${Se}</span>${_e?`<span class="fl">${_e}</span>`:"<span></span>"}</div>`).join("")+'</div><div class="conf">Inserted under Results in the H&amp;P note</div>'+He,key:()=>Ce("abw","",'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M12 10v6"/></svg>Add results to H&amp;P note',"Added to H&amp;P note"),bind:()=>Object.assign(Pe(),{lab:v.querySelector(".lab"),rows:[...v.querySelectorAll(".lr:not(.lh)")],conf:v.querySelector(".conf"),btn:t("abw")}),render(w,P,Se){let Be=h(d(P,5.4,6.2)),vt=h(d(P,6.6,7.3)),ze=u(P,8.8,10.2,.3),be=ce(P,9.35),Lt=h(d(P,9.35+.2,9.35+.6)),Ct=h(d(P,9.35+.6,9.35+1.2));Ke(w,P,Se,mt,.8,3,3.3,5),A(w.lab,"opacity",O(Be)),A(w.lab,"transform",`translateY(${((1-Be)*24).toFixed(1)}px)`),w.rows.forEach((je,yt)=>{let ke=h(d(P,5.8+yt*.12,6.2+yt*.12));A(je,"opacity",O(ke)),A(je,"transform",`translateY(${((1-ke)*10).toFixed(1)}px)`)}),A(w.conf,"opacity",O(Ct)),A(w.conf,"transform",`translateX(${((1-Ct)*-12).toFixed(1)}px)`),ne(),re(w.btn,vt,ze,be,Lt,.3*(1-Lt*.85),!0),ot(Q([[7.2,1250,1080],[8.7,380,837],[9.1,344,824],[10,348,828],[11.4,900,1090]],P),u(P,7.2,11.6,.4),1-be*.12)}},_=[["C-18272","$7,842.63"],["C-56856","$18,967.41"],["C-736211","$52,384.77"],["C-98362","$5,276.84"],["C-562119","$8,967.41"],["C-56888","$12,822.00"],["C-52561","$7,299.20"]],L=[1,1,.44,.38,.32,.2,.11],X=170,ee=96,$=[84,420,800],ue={d:"linear-gradient(90deg,transparent 30%,color-mix(in srgb,var(--critical) 15%,transparent) 80%,color-mix(in srgb,var(--critical) 6%,transparent))",w:"linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 13%,transparent),color-mix(in srgb,var(--a-lav) 16%,transparent) 55%,color-mix(in srgb,var(--a-pink) 8%,transparent))",s:"linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 10%,transparent),color-mix(in srgb,var(--success) 15%,transparent) 55%,transparent 95%)"},ae={d:"linear-gradient(var(--a-pink),var(--critical))",w:"linear-gradient(var(--a-cyan),var(--a-lav),var(--a-pink))",s:"linear-gradient(var(--a-cyan),var(--success))"},ge={name:"claims",dur:11.25,cam:{aim:[1370,250],s:.7,ry:-10,rx:30,rz:-5,px:620,py:360},html:()=>`<div class="hd" style="left:${$[0]}px">Claims</div><div class="hd" style="left:${$[1]}px">Billed</div><div class="hd" style="left:${$[2]}px">Status</div><div class="hdiv" style="top:162px"></div>`+_.map(([w,P],Se)=>`<div class="row"><i class="glow"></i><i class="acc"></i><span class="c" style="left:${$[0]}px">${w}</span><span class="c" style="left:${$[1]}px">${P}</span><span class="c st">${Se===1?'<i class="tagbg"></i><span class="skel"><i></i></span><span class="w-den">Denied</span><span class="pill">Working</span><span class="pill">Submitted</span><i class="tagsh"></i><i class="tagx">'+"<b></b>".repeat(7)+"</i>":""}</span>${Se===1?"":`<span class="pill" style="left:${$[2]}px">Paid</span>`}<i class="div"></i></div>`).join("")+["Identifying Issues","Fixing Issues","Resubmitting Claim","Revised Claim Submitted"].map(w=>`<div class="cap">${w}</div>`).join("")+'<svg id="beat" viewBox="0 0 160 70"><defs><linearGradient id="bgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="rgba(30,38,54,.10)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path id="beatP" d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="url(#bgC)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="300" stroke-dasharray="120 300"/></svg><svg id="chk" viewBox="0 0 70 70"><defs><linearGradient id="cgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset="1" stop-color="#2f9e6e"/></linearGradient></defs><circle id="chkC" cx="35" cy="35" r="27" fill="none" stroke="url(#cgC)" stroke-width="3.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 35 35)"/><path id="chkP" d="M24 36l8 8 15-17" fill="none" stroke="#2f9e6e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>',key:()=>'<div class="row" id="krow"><span class="c st" id="kst"></span></div>',bind(){let w=[...v.querySelectorAll(".row")],P=[...w[1].querySelectorAll(".st>*")],[Se,,_e,,,Be,vt]=P;t("kst").append(Be,vt,Se,_e);let ze=()=>t("kst").style.setProperty("--pw",Math.ceil(_e.scrollWidth)+48+"px");return ze(),document.fonts&&document.fonts.ready.then(ze),{rows:w,parts:P,caps:[...v.querySelectorAll(".cap")],krow:t("krow"),gl:w[1].querySelector(".glow"),ac:w[1].querySelector(".acc"),beat:t("beat"),beatP:t("beatP"),chk:t("chk"),chkC:t("chkC"),chkP:t("chkP")}},render(w,P){P=P<2.6?P:P+3.6;let Se=c(d(P,6.6,7.6)),_e=c(d(P,7.6,8.7)),Be=Math.sin(Math.PI*d(P,7.5,8.8))*80,vt=Math.sin(Math.PI*d(P,7.6,8.7)),ze=5.2,be=0,Lt=P<ze+.2?h(d(P,ze-.04,ze+.05)):1-h(d(P,ze+.2,ze+.5))-Math.sin(Math.PI*d(P,ze+.4,ze+.62))*.12;ne(),w.rows.forEach((Ht,Bt)=>{let yn=X+Bt*ee-ee*Se,fn=L[Bt],_i=0;Bt===0&&(fn*=1-Se),Bt===1&&(yn+=2*ee*_e,_i=Be-be*4),(Bt===2||Bt===3)&&(yn-=ee*_e,fn=f(fn,Bt===2?.4:.34,_e)*(1-vt*.6)),Bt>=4&&(yn-=ee*_e,fn*=1-_e),A(Ht,"transform",`translate3d(0,${yn.toFixed(1)}px,${_i.toFixed(2)}px)`),A(Ht,"opacity",O(fn)),Bt===1&&A(w.krow,"transform",`translate3d(0,${yn.toFixed(1)}px,0)`)});let[Ct,je,yt,ke,nt,ut,Tt]=w.parts,un=0,ct=l(be),zt=10*h(un),Rt=zt-be*(zt+3),_t=Math.max(0,Rt);A(Ct,"--p",O(ct)),A(Ct,"transform",`translateY(-50%) translateZ(${Rt.toFixed(2)}px) scale(${(1-ct*.02).toFixed(4)})`),A(yt,"transform",`translateY(-50%) translateZ(${(Rt+.6).toFixed(2)}px) scale(${(1-be*.05).toFixed(4)})`),A(ut,"opacity",O(un*l(_t/10)*.32)),A(ut,"filter",`blur(${(3+_t*.9).toFixed(1)}px)`),A(ut,"transform",`translateY(-50%) translate(${(_t*.25).toFixed(2)}px,${(_t*.7).toFixed(2)}px) translateZ(.3px) scale(${(.96+_t*.004).toFixed(4)})`),A(Tt,"opacity",O(un)),[...Tt.children].forEach((Ht,Bt)=>{A(Ht,"transform",`translateZ(${(Rt*(Bt+1)/(Tt.children.length+1)).toFixed(2)}px)`),A(Ht,"opacity",O(l(Math.abs(Rt)/3)*(Rt<0?.9:.7)))}),A(je,"opacity",O(1-d(P,1.5,1.8))),P<1.9&&A(je.firstChild,"left",(-60+P*170%180).toFixed(0)+"px");let st=(Ht,Bt,yn)=>{let fn=h(d(P,Bt,Bt+.45));A(Ht,"opacity",O(Math.min(d(P,Bt,Bt+.12),1-d(P,yn,yn+.2)))),A(Ht,"clipPath",`inset(-20% ${(100-fn*100).toFixed(1)}% -20% 0)`)};st(yt,1.6,10.1),st(ke,10.3,13.5),st(nt,13.7,99),A(Ct,"opacity",yt.__w.opacity),A(Ct,"clipPath",d(P,1.6,2.05)>=1?"none":yt.__w.clipPath);let xe=u(P,1.6,10.3,.5),ie=u(P,10.2,13.8,.5),fe=d(P,13.6,14.2),oe=fe>0?"s":ie>0&&P>10.2?"w":"d",lt=oe==="s"?fe:oe==="w"?ie:xe;A(w.gl,"background",ue[oe]),A(w.gl,"opacity",O(lt)),A(w.ac,"background",ae[oe]),A(w.ac,"opacity",O(lt)),[[8.5,10.2],[10.2,12.2],[12.2,13.6],[13.6,99]].forEach(([Ht,Bt],yn)=>{let fn=w.caps[yn],_i=h(d(P,Ht,Ht+.5));A(fn,"opacity",O(Math.min(d(P,Ht,Ht+.25),1-d(P,Bt-.25,Bt)))),A(fn,"clipPath",`inset(-20% ${((1-_i)*50).toFixed(1)}% -20% ${((1-_i)*50).toFixed(1)}%)`),A(fn,"transform",`translateY(${((1-_i)*8).toFixed(1)}px)`)});let Vt=u(P,8.5,13.7,.3);A(w.beat,"opacity",O(Vt)),Vt>0&&A(w.beatP,"strokeDashoffset",(120-P*190%420).toFixed(1)),A(w.chk,"opacity",O(d(P,13.8,14.1))),A(w.chkC,"strokeDashoffset",(100-100*h(d(P,13.8,14.6))).toFixed(1)),A(w.chkP,"strokeDashoffset",(100-100*h(d(P,14.4,14.9))).toFixed(1)),ot([0,0],0,1)}},M="What\u2019s our average AR days over the last 12 months?",x=["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],D=[2025,2026,2026,2026,2026,2026,2026,2026,2026,2026,2026,2026],z=[52.4,51,50.3,49.1,47.8,46.9,46.1,45.2,44.6,43.1,41.8,40.2],K=45,B=46,ye=10,he=846,Oe=272,Fe=36,le=56,te=w=>B+w*he/11,Te=w=>ye+(le-w)/(le-Fe)*Oe,Ne=z.map((w,P)=>`${P?"L":"M"}${te(P).toFixed(1)} ${Te(w).toFixed(1)}`).join(""),Re=180,Ze=530,F={name:"chart",dur:11.5,cam:{aim:[1450,330],s:.86,ry:-22,rx:18,rz:5,px:640,py:560},html:()=>`<div class="as-ico">${S}</div><div class="as-title">Assistant</div><div class="ctx"><i></i><b>Revenue</b><span>All facilities</span></div><div class="hdiv" style="top:170px"></div><div class="ubub">${M}</div><div class="think"><i class="av2">${S}</i><span>Calculating AR days by month\u2026</span></div><div class="amsg"><i class="av2">${S}</i><p>Average AR days fell from 52.4 to 40.2 over the last 12 months, and have been under the 45-day target since August.</p></div><div class="chart"><div class="ct">Average AR days by month</div><div class="cs">Dec-2025 to Nov-2026 \xB7 Sample data</div><div class="chv"><span class="hv">40.2</span><small>days</small></div><div class="dl">12.2 fewer than Dec-2025</div><svg class="plot" viewBox="0 0 906 322"><defs><linearGradient id="lgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".55" stop-color="#8a7cf6"/><stop offset="1" stop-color="#C09EFE"/></linearGradient><linearGradient id="laC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C09EFE" stop-opacity=".22"/><stop offset="1" stop-color="#64D8EA" stop-opacity="0"/></linearGradient></defs>`+[40,45,50,55].map(w=>`<line class="gl" x1="${B}" x2="${B+he}" y1="${Te(w)}" y2="${Te(w)}"/><text x="${B-12}" y="${Te(w)+5}" text-anchor="end">${w}</text>`).join("")+`<line class="tg" x1="${B}" x2="${B+he}" y1="${Te(K)}" y2="${Te(K)}"/><text x="${B+8}" y="${Te(K)-10}">Target 45 days</text>`+x.map((w,P)=>`<text x="${te(P)}" y="${ye+Oe+30}" text-anchor="middle">${w}</text>`).join("")+`<path class="area" d="${Ne}L${te(11)} ${ye+Oe}L${te(0)} ${ye+Oe}Z" fill="url(#laC)"/><line class="xh" x1="0" x2="0" y1="${ye}" y2="${ye+Oe}" opacity="0"/><path class="ln" d="${Ne}" stroke="url(#lgC)" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`+z.map((w,P)=>`<circle class="pt" cx="${te(P)}" cy="${Te(w)}" r="5" stroke="${P<6?"#7fb8f0":"#9d8cf8"}" opacity="0"/>`).join("")+'<circle class="hp" r="8" fill="#8a7cf6" stroke="#fff" stroke-width="3" opacity="0"/></svg><div class="ctip"><b></b><span></span></div></div>'+He,key:()=>"",bind:()=>{let w=P=>v.querySelector(P);return Object.assign(Pe(),{card:w(".chart"),ln:w(".ln"),area:w(".area"),pts:[...v.querySelectorAll(".pt")],hv:w(".hv"),dl:w(".dl"),xh:w(".xh"),hp:w(".hp"),tip:w(".ctip"),tipB:w(".ctip b"),tipS:w(".ctip span")})},render(w,P,Se){Ke(w,P,Se,M,.8,3.2,3.5,5.2);let _e=h(d(P,5.6,6.4)),Be=c(d(P,6.3,8)),vt=Q([[8,1250,1090],[8.9,Re+te(6),Ze+Te(z[6])+40],[10.8,Re+te(11),Ze+Te(z[11])+40],[12.2,Re+te(11)+2,Ze+Te(z[11])+42]],P),ze=u(P,8.8,12.9,.25),be=l(Math.round((vt[0]-Re-B)/(he/11)),0,11);A(w.card,"opacity",O(_e)),A(w.card,"transform",`translateY(${((1-_e)*24).toFixed(1)}px)`),A(w.ln,"strokeDashoffset",(100-Be*100).toFixed(2)),A(w.area,"clipPath",`inset(0 ${((1-Be)*100).toFixed(1)}% 0 0)`),w.pts.forEach((Lt,Ct)=>A(Lt,"opacity",Be*11>=Ct-.01?"1":"0")),A(w.hv,"text",f(z[0],z[11],Be).toFixed(1)),A(w.dl,"opacity",O(d(P,7.6,8.1))),A(w.xh,"@x1",te(be)),A(w.xh,"@x2",te(be)),A(w.xh,"@opacity",O(ze)),A(w.hp,"@cx",te(be)),A(w.hp,"@cy",Te(z[be])),A(w.hp,"@opacity",O(ze)),A(w.tipB,"text",z[be].toFixed(1)+" days"),A(w.tipS,"text",`${x[be]}-${D[be]}`),A(w.tip,"transform",be>=10?"translate(calc(-100% + 28px),-100%)":"translate(-50%,-100%)"),A(w.tip,"opacity",O(ze)),A(w.tip,"left",30+te(be)+"px"),A(w.tip,"top",118+Te(z[be])-18+"px"),ot(vt,u(P,8,13,.4),1)}},we=[["Lisinopril 10 mg","Once daily"],["Metformin 500 mg","Twice daily"],["Atorvastatin 40 mg","Nightly"],["Aspirin 81 mg","Once daily"],["Furosemide 20 mg","Once daily"],["Pantoprazole 40 mg","Before breakfast"]],Me=2,Le=256,pe=92,se=[84,430,690,974],Ve=["Allopurinol 100 mg tablet","Amlodipine 5 mg tablet","Atenolol 25 mg tablet","Atorvastatin 40 mg tablet","Azithromycin 250 mg tablet"],et=["Atorvastatin 10 mg tablet","Atorvastatin 20 mg tablet","Atorvastatin 40 mg tablet","Atorvastatin 80 mg tablet"],wt=2,St="ator",vn=Le+Me*pe+46,dn=Le+Me*pe+82,$t=[7.35,9.95,11.95],ks={name:"mr",dur:13.25,cam:{aim:[1290,360],s:.9,ry:0,rx:46,rz:21,px:660,py:500},html:()=>`<div class="mr-ico"><svg viewBox="0 0 24 24"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M12 7.3v9.4" transform="rotate(-35 12 12)"/></svg></div><div class="mr-title">Discharge med rec</div><div class="mr-stat"><i class="av3">${S}</i><span class="s1">Assistant is checking each medication\u2026</span><span class="s2">5 of 6 matched \xB7 1 needs review</span><span class="s3">All 6 matched</span><span class="s4">Reconciled \xB7 ready for discharge</span></div><div class="pcap"><b>Daniel Okoro</b><span>Jul-02-1961</span><span>MRN 00519274</span><span class="age">65y M</span></div><div class="hdiv" style="top:186px"></div><div class="hd" style="top:214px;left:${se[0]}px">Home medication</div><div class="hd" style="top:214px;left:${se[1]}px">Dose and frequency</div><div class="hd" style="top:214px;left:${se[2]}px">Discharge order</div><div class="hd" style="top:214px;left:${se[3]}px">Status</div><div class="hdiv" style="top:250px"></div>`+we.map(([w,P],Se)=>`<div class="row mrow" style="top:${Le+Se*pe}px;height:${pe}px"><i class="glow"></i><i class="scan"></i><span class="c" style="left:${se[0]}px;font-size:27px">${w}</span><span class="c" style="left:${se[1]}px;font-size:24px;color:#5b6075">${P}</span>`+(Se===Me?`<span class="fld" style="left:${se[2]}px"><span class="fph">Select medication</span><span class="ftx"></span><i class="caret"></i><i class="chev"><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></i></span>`:`<span class="c" style="left:${se[2]}px;font-size:24px">Continue</span>`)+`<i class="okc" style="left:${se[3]+6}px"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-8.8" pathLength="100"/></svg></i>${Se===Me?`<span class="warn" style="left:${se[3]}px">Needs match</span>`:""}${Se<we.length-1?`<i class="div" style="top:${pe}px"></i>`:""}</div>`).join("")+'<div class="mr-sum">6 home medications</div><div class="conf mr-conf">Saved to the discharge medication list</div>',key:()=>`<div class="pop" id="pop"><i class="popsh"></i><div class="popb">${Ve.map(w=>`<div class="opt o0">${w}</div>`).join("")}${et.map(w=>`<div class="opt o1">${w.replace(/^Ator/,"<b>Ator</b>")}</div>`).join("")}</div></div>`+Ce("dbw","left:936px;top:838px;width:180px","Done","Reconciled"),bind:()=>{let w=[...v.querySelectorAll(".mrow")],P=_e=>v.querySelector(_e),Se=t("pop");return{rows:w,scans:w.map(_e=>_e.querySelector(".scan")),oks:w.map(_e=>_e.querySelector(".okc")),warn:P(".warn"),fld:P(".fld"),fph:P(".fph"),ftx:P(".ftx"),caret:P(".fld .caret"),glow:w[Me].querySelector(".glow"),s:[P(".s1"),P(".s2"),P(".s3"),P(".s4")],conf:P(".mr-conf"),pop:Se,popsh:Se.firstChild,popb:Se.querySelector(".popb"),o0:[...Se.querySelectorAll(".o0")],o1:[...Se.querySelectorAll(".o1")],btn:t("dbw")}},render(w,P,Se){let _e=_t=>1.2+_t*.65,Be=h(d(P,$t[0]+.08,$t[0]+.4))*(1-h(d(P,$t[1]+.1,$t[1]+.4))),vt=Math.round(St.length*l((P-7.9)/.9)),ze=h(d(P,8.1,8.6)),be=P>$t[1]+.1,Lt=u(P,$t[0],$t[1]+.25,.15),Ct=u(P,9.5,$t[1]+.1,.15),je=h(d(P,$t[1]+.3,$t[1]+.7)),yt=ce(P,$t[2]),ke=Math.max(ce(P,$t[0]),ce(P,$t[1]),yt),nt=[[.8,4.8],[4.8,10.4],[10.4,12.2],[12.25,99]];w.rows.forEach((_t,st)=>{let xe=d(P,_e(st)-.55,_e(st)+.05),ie=u(P,_e(st)-.55,_e(st)+.15,.15);A(w.scans[st],"opacity",O(ie)),ie>0&&A(w.scans[st],"backgroundPosition",`${(100-xe*100).toFixed(1)}% 0`);let fe=st===Me?je:h(d(P,_e(st),_e(st)+.35));A(w.oks[st],"opacity",O(fe)),A(w.oks[st],"--k",O(fe)),A(w.oks[st],"transform",`scale(${(.7+.3*fe).toFixed(3)})`)});let ut=h(d(P,_e(Me),_e(Me)+.35))*(1-je);A(w.warn,"opacity",O(ut)),A(w.warn,"transform",`scale(${(.85+.15*Math.min(1,ut*1.5)).toFixed(3)})`),A(w.glow,"background","linear-gradient(90deg,color-mix(in srgb,var(--a-peach) 28%,transparent),color-mix(in srgb,var(--a-pink) 10%,transparent) 60%,transparent)"),A(w.glow,"opacity",O(ut*.9)),A(w.fld,"--f",O(Lt)),A(w.fld,"--w",O(ut*(1-Lt)));let Tt=be?et[wt].replace(" tablet",""):P>7.9?St.slice(0,vt):"";A(w.ftx,"text",Tt),A(w.fph,"opacity",Tt?"0":"1"),A(w.fph,"text",Lt>.5&&!be?"Search medications":"Select medication"),A(w.caret,"display",Lt>.5&&!be?"":"none"),A(w.caret,"opacity",Se*1.6%1<.55||P>7.9&&P<8.9?"1":"0"),w.s.forEach((_t,st)=>{let xe=u(P,nt[st][0],nt[st][1],.25);A(_t,"opacity",O(xe)),A(_t,"transform",`translateY(${((1-Math.min(1,xe*2))*8).toFixed(1)}px)`)}),w.s[0].__w.opacity!=="0.000"&&A(w.s[0],"backgroundPosition",`${(100-Se*60%200).toFixed(1)}% 0`),A(w.conf,"opacity",O(h(d(P,$t[2]+.6,$t[2]+1.2)))),ne();let un=18*Be;A(w.pop,"opacity",O(Be)),A(w.pop,"transform",`translateZ(${un.toFixed(2)}px) translateY(${((1-Be)*-10).toFixed(1)}px)`),A(w.popsh,"transform",`translateZ(${(-un).toFixed(2)}px) translate(${(un*.4).toFixed(1)}px,${(un*1.1).toFixed(1)}px)`),A(w.popsh,"filter",`blur(${(6+un*.8).toFixed(1)}px)`),w.o0.forEach(_t=>{A(_t,"opacity",O(1-ze)),A(_t,"display",ze>.98?"none":"")}),w.o1.forEach((_t,st)=>{A(_t,"opacity",O(ze)),A(_t,"display",ze<.02?"none":""),_t.classList.toggle("hl",st===wt&&Ct>.5)}),A(w.popb,"height",8+54*(ze>.5?et.length:Ve.length)+8+"px");let ct=h(d(P,5,5.6)),zt=u(P,11.4,12.6,.3),Rt=h(d(P,$t[2]+.2,$t[2]+.6));re(w.btn,ct,zt,yt,Rt,.35,!1),ot(Q([[6.2,1250,1090],[7.1,760,vn+6],[9,762,vn+8],[9.7,800,dn+8+wt*54+30],[10.2,802,dn+8+wt*54+32],[11.5,1010,878],[12.3,1012,876],[13.6,1250,1100]],P),u(P,6.2,13.6,.4),1-ke*.12)}},Fi=42,Kn=14,Ui=1200,ns=1050,Dr=600,is=525,ss=1.4,rs=27;function Fr(){let w=R.colours;n.style.setProperty("--ground",R.bg==="#fafafa"?"color-mix(in srgb,#fafafa,#faf9f6 calc(var(--warm,0) * 100%))":R.bg),n.style.setProperty("--rim",R.tileRim),n.style.setProperty("--printSh",R.printSh),t("bgGrain").style.opacity=R.bgNoise*.6,t("noiseL").style.opacity=R.gNoise*.5,t("bgGrain").style.display=R.bgNoise?"":"none",t("noiseL").style.display=R.gNoise?"":"none",t("gbg").style.display="none";let P=R.haze;t("tintL").style.background=`linear-gradient(180deg,rgba(255,255,255,${.16*R.light*P}),rgba(255,255,255,0) 18%,rgba(255,255,255,0) 86%,rgba(255,255,255,${.08*R.light*P})),${y(R.tint,R.tintAmt*.16*P)}`,o.querySelector(".back").style.background=`linear-gradient(160deg,rgba(255,255,255,${(.1*P).toFixed(3)}),rgba(220,228,242,${(.06*P).toFixed(3)}))`;let Se=R.tileFrost;t("frostL").style.backdropFilter=t("frostL").style.webkitBackdropFilter=Se>0?`blur(${Se}px)`:"none",t("frostL").style.background=Se>0?`rgba(255,255,255,${Math.min(.3,Se*.012)})`:"none";let _e=R.pv?R.pvW*4:0,Be=t("pvL");Be.style.display=R.pv?"":"none",Be.style.padding=_e+"px",Be.style.opacity=Math.min(1,R.pvB/5)*(.45+R.pvB*.04)*Math.min(1,P),Be.style.backdropFilter=Be.style.webkitBackdropFilter="none";let vt=R.pv?_e:14,ze=Math.min(Kn,Fi-vt);if(Object.assign(t("bevel").style,{inset:vt+"px",borderRadius:ze+"px"}),R.pv){let ct=Ui-2*_e,zt=ns-2*_e,Rt=(st,xe,ie,fe,oe)=>`M${st+oe} ${xe}h${ie-2*oe}a${oe} ${oe} 0 0 1 ${oe} ${oe}v${fe-2*oe}a${oe} ${oe} 0 0 1 ${-oe} ${oe}h${-(ie-2*oe)}a${oe} ${oe} 0 0 1 ${-oe} ${-oe}v${-(fe-2*oe)}a${oe} ${oe} 0 0 1 ${oe} ${-oe}z`,_t=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${Ui}' height='${ns}'><path fill-rule='evenodd' d='${Rt(0,0,Ui,ns,Fi)}${Rt(_e,_e,ct,zt,ze)}'/></svg>`)}")`;Object.assign(Be.style,{padding:0,webkitMask:`${_t} 0 0/100% 100% no-repeat`,mask:`${_t} 0 0/100% 100% no-repeat`})}t("under").style.display=R.under?"":"none",t("spill").style.display=R.spill?"":"none",t("frostL").style.display=R.tileFrost?"":"none",t("under").style.opacity=R.under*1.1,t("under").style.background=`linear-gradient(120deg,${w[0]},${w[1]} 38%,${w[2]} 70%,${w[3]})`,t("spill").style.opacity=R.spill,t("spill").style.background=`conic-gradient(from 200deg,${w[0]},${w[1]},${w[2]},${w[3]},${w[0]})`;let be=R.lights.on,Lt=[],Ct=[],je=[],yt=[],ke=[1730,1470,3170,2760];R.lights.L.forEach((ct,zt)=>{let Rt=w[zt],_t=ct.az*g,st=ct.el*g,xe=be&&ct.on,ie=Math.sin(_t),fe=Math.cos(_t),oe=420*Math.cos(st),lt=Dr+(ct.tx-ie*oe)*ss,Vt=is+(ct.tz-fe*oe)*ss,Ht=ct.glowR*2*ss;if(xe&&ct.floor>0){let pn=l(ct.floor*1.1),bn=Ht/2,ko=lt+1800,zo=Vt+1500;yt.push([ko,zo,bn,`${y(Rt,.9*pn)} 0px,${y(Rt,.35*pn)} ${(.35*bn).toFixed(0)}px,${y(Rt,0)} ${(.7*bn).toFixed(0)}px`]),ke[0]=Math.min(ke[0],ko-.7*bn),ke[1]=Math.min(ke[1],zo-.7*bn),ke[2]=Math.max(ke[2],ko+.7*bn),ke[3]=Math.max(ke[3],zo+.7*bn)}if(!xe)return;let Bt=Math.atan2(ie,-fe)/g,yn=ct.beam*1.4,fn=(pn,bn)=>zt===2?`conic-gradient(from ${Bt-pn}deg at 50% 50%,${y("#FFDCB1",0)} 0deg,${y("#FFDCB1",bn*.5)} ${pn*.45}deg,${y("#FB94C7",bn*.45)} ${pn*.85}deg,${y("#C09EFE",bn*.45)} ${pn*1.25}deg,${y("#64D8EA",bn*.4)} ${pn*1.6}deg,${y("#64D8EA",0)} ${2*pn}deg,transparent ${2*pn}deg)`:`conic-gradient(from ${Bt-pn}deg at 50% 50%,${y(Rt,0)} 0deg,${y(Rt,bn)} ${pn}deg,${y(Rt,0)} ${2*pn}deg,transparent ${2*pn}deg)`;Lt.push(fn(yn,ct.glint/4)),Ct.push(fn(yn*3,ct.gglow*.55));let _i=50+ie*46,md=50+fe*46;je.push(`radial-gradient(${34*ct.size}% ${28*ct.size}% at ${_i}% ${md}%,${y(Rt,ct.refl*.07*(.4+Math.sin(st)*.6))},transparent 70%)`)});{let[ct,zt,Rt,_t]=ke.map(Math.round),st=R.tileLift,xe=t("floorP"),ie=`radial-gradient(720px 645px at ${2450-ct}px ${2115-zt}px,rgba(28,36,54,${(.13*st).toFixed(3)}) 62%,rgba(28,36,54,${(.05*st).toFixed(3)}) 82%,rgba(28,36,54,0) 100%)`;Object.assign(xe.style,{left:ct+"px",top:zt+"px",width:Rt-ct+"px",height:_t-zt+"px",background:[ie].concat(yt.map(([fe,oe,lt,Vt])=>`radial-gradient(circle ${(.7*lt).toFixed(0)}px at ${(fe-ct).toFixed(0)}px ${(oe-zt).toFixed(0)}px,${Vt})`)).join(",")})}t("glintL").style.background=Lt.join(",")||"none",t("ggL").style.background=Ct.join(",")||"none",t("reflL").style.background=je.join(",")||"none",t("world").style.perspective=540/Math.tan(rs/2*g)+"px";let nt=R.thick,ut=(N+1)*nt,Tt=R.edge==="round",un=Tt?R.round*ut*.75:0;o.querySelectorAll(".edge").forEach(ct=>{let zt=+ct.dataset.e,Rt=zt/(W+1),_t=Rt*ut,st=2*Rt-1,xe=Math.sqrt(Math.max(0,1-st*st)),ie=un*xe,fe;if(!Tt)fe=zt<7?"rgba(120,132,156,.38)":"rgba(196,206,224,.55)";else{let oe=l(.5+.5*st),lt=Math.exp(-Math.pow((st-.62)/.16,2)),Vt=Math.round(f(128,236,oe)+lt*19),Ht=Math.round(f(140,241,oe)+lt*14),Bt=Math.round(f(164,250,oe)+lt*5);fe=`rgba(${Math.min(255,Vt)},${Math.min(255,Ht)},${Math.min(255,Bt)},${(f(.34,.62,oe)+lt*.3).toFixed(3)})`}Object.assign(ct.style,{transform:`translateZ(${_t}px)`,inset:-ie+"px",borderRadius:Fi+ie+"px",borderColor:`color-mix(in srgb,${fe},rgba(178,198,196,.3) calc(var(--blue,0) * 75%))`,borderWidth:Tt?"2px":"1.5px"})}),o.querySelectorAll(".gedge").forEach(ct=>{let zt=+ct.dataset.g,Rt=.5,_t=Rt*ut,st=2*Rt-1,xe=un*Math.sqrt(Math.max(0,1-st*st)),ie=l(.5+.5*st),fe=Math.exp(-Math.pow((st-.62)/.16,2));Object.assign(ct.style,{transform:`translateZ(${_t}px)`,inset:-xe+"px",borderRadius:Fi+xe+"px",borderWidth:"2px",borderColor:`rgba(${Math.min(255,Math.round(f(128,236,ie)+fe*19))},${Math.min(255,Math.round(f(140,241,ie)+fe*14))},${Math.min(255,Math.round(f(164,250,ie)+fe*5))},${(f(.34,.62,ie)+fe*.3).toFixed(3)})`})}),o.querySelectorAll(".ghost .gface").forEach(ct=>ct.style.transform=`translateZ(${ut}px)`),t("hplan")&&(t("hplan").style.transform=`translateZ(${ut+1}px)`),t("face").style.transform=`translateZ(${ut}px)`,n.style.setProperty("--rimHard",Tt?1-R.round*.55:1)}let Ni=[ks,F,H,ge],zs=0,an=H,Ur=null,Vs="",Oo=w=>`translate3d(${w.aim[0]}px,${w.aim[1]}px,0) scale(${w.s}) rotateY(${w.ry}deg) rotateX(${w.rx}deg) rotateZ(${w.rz}deg) translate3d(${-w.px}px,${-w.py}px,0)`,Bo=w=>({aim:[960,400],s:.62,ry:0,rx:28,rz:-6,px:w.px,py:w.py});function b(w){zs=(w+Ni.length)%Ni.length,an=Ni[zs],v.innerHTML=an.html(),U.innerHTML=an.key(),Ur=an.bind(),Vs=""}let k=w=>{let P=w*2*Math.PI/48;return{x:56*Math.sin(P*.6),y:24*Math.sin(P*.9+.5),r:1.8*Math.sin(P*.7+1),z:1.02+.02*Math.sin(P*.5+2)}},Y=(()=>{let Be=xe=>40+xe*265,ze=[],be=1,Lt="",Ct="",je=xe=>Math.round(xe*10)/10,yt=()=>` stroke-width="${je(be*1.9)}"${Lt?` stroke-dasharray="${Lt}"`:""}`,ke=(xe,ie,fe,oe,lt)=>ze.push(`<rect x="${je(xe)}" y="${je(ie)}" width="${je(fe)}" height="${je(oe)}" rx="${je(Math.min(lt,fe/2,oe/2))}"${yt()}/>`),nt=xe=>ze.push(`<path d="M${xe.map(ie=>je(ie[0])+" "+je(ie[1])).join("L")}"${yt()}/>`),ut=(xe,ie,fe)=>ze.push(`<circle cx="${je(xe)}" cy="${je(ie)}" r="${je(fe)}"${yt()}/>`),Tt=xe=>{Lt=xe?xe.join(" "):""},un={care:"M10.5 10.4H.4V14.3H6.8C11 14.3 14.4 10.9 14.4 6.7V0H10.5ZM14.4 14.3H24.8V10.4H18.1C13.9 10.4 10.5 13.8 10.5 18V24.7H14.4Z",console:"M.4.4H24.4V8.1C24.4 9.3 23.4 10.2 22.3 10.2H20.4V4.6H.4ZM.4 10.2H20.4V18C20.4 19.1 19.4 20.1 18.3 20.1H16.3V14.5H.4ZM.4 20.1H16.3V24.3H.4Z",agent:"M4.4 2.5L6.6.3L12.3 5.7L17.8.3L20.2 2.6L16.4 6.4A5.8 5.8 0 0 1 8.3 6.6ZM2.5 4.4L.3 6.6L5.7 12.3L.3 17.8L2.6 20.2L6.4 16.4A5.8 5.8 0 0 0 6.6 8.3ZM22.3 4.4L24.4 6.6L18.9 12.3L24.4 17.8L22.1 20.2L18.3 16.4A5.8 5.8 0 0 1 18.1 8.3ZM4.4 22.1L6.6 24.3L12.3 18.9L17.8 24.3L20.2 22L16.4 18.3A5.8 5.8 0 0 0 8.3 18.1Z",revenue:"M1.8 13.5C9.7 13.5 16.4 7.6 16.4.2H22.9V24.5H19.2V5.7C17.4 12.3 10.4 17.3 1.8 17.3ZM10.5 16.9L14.2 14.9V24.5H10.5ZM1.8 18.8C3.1 18.8 4.3 18.7 5.5 18.5V24.5H1.8Z"},ct=(xe,ie,fe,oe,lt)=>{let Vt=oe/24.7;ze.push(`<path d="${un[xe]}" transform="translate(${je(ie-oe/2)} ${je(fe-oe/2)}) scale(${je(Vt*100)/100})" stroke-width="${je(lt*1.9/Vt)}" stroke-linejoin="round"/>`)},zt=(xe,ie,fe)=>{let oe=fe?20:42,lt=fe?42:20;be=.642,ke(xe,ie,oe,lt,4),be=.498,fe?(ke(xe+4,ie+3,12,6,2.5),ke(xe+5,ie+12,10,24,4)):(ke(xe+3,ie+4,6,12,2.5),ke(xe+12,ie+5,24,10,4));let Vt=fe?xe+oe+4:xe-2,Ht=fe?ie+2:ie-14;ke(Vt,Ht,fe?16:22,fe?11:10,2)},Rt={ed(xe,ie){for(let fe=0;fe<4;fe++){let oe=xe+18+fe*52;be=.444,Tt([3,3]),nt([[oe-6,ie+46],[oe-6,ie+126],[oe+38,ie+126]]),Tt(),zt(oe+4,ie+60,1)}be=.642,ke(xe+18,ie+150,194,58,8),be=.498;for(let fe=0;fe<3;fe++)nt([[xe+40+fe*50,ie+170],[xe+60+fe*50,ie+179],[xe+40+fe*50,ie+188]])},ct(xe,ie){let fe=xe+115,oe=ie+120;be=.99,ut(fe,oe,46),be=.594,ut(fe,oe,30),be=.642,ke(fe-90,oe-9,180,18,6),be=.498,ke(fe-70,oe-5,40,10,4),ut(fe-76,oe,5),ke(xe+18,ie+190,90,24,5);for(let lt=0;lt<3;lt++)ke(xe+24+lt*28,ie+194,22,12,2)},or(xe,ie){for(let fe=0;fe<2;fe++){let oe=xe+14+fe*106,lt=ie+44;be=.642,ke(oe,lt,96,170,10),be=.696,ke(oe+38,lt+50,20,70,6),be=.498,ut(oe+48,lt+62,5),Tt([2,3]),ut(oe+48,lt+80,30),Tt(),[[0,-30],[26,15],[-26,15]].forEach(([Vt,Ht])=>ut(oe+48+Vt,lt+80+Ht,7)),ke(oe+10,lt+136,26,20,3)}},ward(xe,ie){ct("care",xe+230-34,ie+32,32,.6);for(let fe=0;fe<4;fe++)zt(xe+16+fe*54,ie+50,1),zt(xe+16+fe*54,ie+140,1);be=.444,Tt([3,3]),nt([[xe+12,ie+122],[xe+218,ie+122]]),Tt()},hub(xe,ie){let fe=xe+115,oe=ie+120;be=1.488,ut(fe,oe,58);for(let lt=0;lt<6;lt++){let Vt=lt/6*Math.PI*2+.3;be=.498,ze.push(`<g transform="translate(${je(fe+Math.cos(Vt)*49)} ${je(oe+Math.sin(Vt)*49)}) rotate(${je((Vt+Math.PI/2)*180/Math.PI)})">`),ke(-8,-4,16,8,2),ze.push("</g>")}ct("agent",fe,oe,58,.7)},icu(xe,ie){for(let fe=0;fe<3;fe++){let oe=xe+16+fe*72;be=.594,ke(oe-6,ie+44,64,96,8),zt(oe+16,ie+70,1),be=.498,ke(oe+42,ie+100,12,22,3)}be=.642,ke(xe+16,ie+162,198,46,8);for(let fe=0;fe<5;fe++)ke(xe+28+fe*36,ie+172,26,14,3)},mri(xe,ie){ct("console",xe+30,ie+30,26,.6);let fe=xe+105,oe=ie+98;be=.444,Tt([3,4]),ke(fe-66,oe-64,132,150,44),Tt(),be=1.2,ke(fe-46,oe-46,92,92,20),be=.8,ut(fe,oe,30),be=.498,Tt([2,3]),ut(fe,oe,21),Tt(),be=.696,ke(fe-13,oe-12,26,112,6),be=.498,ke(fe-8,oe+78,16,12,4),nt([[fe-13,oe+56],[fe+13,oe+56]]),be=.594,Tt([4,3]),nt([[xe+176,ie+16],[xe+176,ie+214]]),Tt(),be=.642,ke(xe+186,ie+60,30,110,6),be=.498;for(let lt=0;lt<3;lt++)ke(xe+192,ie+70+lt*32,18,22,3)},rooms(xe,ie){for(let fe=0;fe<2;fe++){let oe=xe+8+fe*109;be=.642,ke(oe,ie+12,105,206,8),be=.8,ke(oe+30,ie+34,52,104,9),be=1,nt([[oe+32,ie+42],[oe+80,ie+42]]),be=.594,ke(oe+38,ie+50,36,18,7),ke(oe+34,ie+82,44,52,6),be=.444,nt([[oe+34,ie+92],[oe+78,ie+92]]),be=.498,ke(oe+86,ie+36,14,16,3),ut(oe+18,ie+44,5),nt([[oe+10,ie+44],[oe+26,ie+44]]),nt([[oe+18,ie+36],[oe+18,ie+52]]),be=.444,Tt([3,3]),nt([[oe+10,ie+26],[oe+10,ie+150],[oe+96,ie+150]]),Tt(),be=.594,ke(oe+62,ie+164,26,26,7),be=.498,ke(oe+62,ie+164,26,8,3),be=.594,ke(oe+8,ie+172,40,38,5),be=.498,ke(oe+16,ie+182,14,18,6),ut(oe+39,ie+191,5)}},adm(xe,ie){ct("revenue",xe+230-32,ie+30,28,.6),be=.9,ze.push(`<path d="M${je(xe+34)} ${je(ie+52)}Q${je(xe+115)} ${je(ie+136)} ${je(xe+196)} ${je(ie+52)}"${yt()}/>`),ze.push(`<path d="M${je(xe+50)} ${je(ie+50)}Q${je(xe+115)} ${je(ie+114)} ${je(xe+180)} ${je(ie+50)}"${yt()}/>`),be=.498,[[80,62],[115,74],[150,62]].forEach(([fe,oe])=>ut(xe+fe,ie+oe,6));for(let fe=0;fe<3;fe++)for(let oe=0;oe<6;oe++){let lt=xe+30+oe*28,Vt=ie+128+fe*28;be=.498,ke(lt,Vt,18,16,4),be=.642,nt([[lt+1,Vt+16],[lt+17,Vt+16]])}be=.594,ke(xe+196,ie+132,20,64,5),be=.444,nt([[xe+196,ie+148],[xe+216,ie+148]]),be=.594,nt([[xe+90,ie+228],[xe+90,ie+214],[xe+140,ie+214],[xe+140,ie+228]])}};be=.444,Tt([2,6]),[0,1].forEach(xe=>{let ie=Be(xe)+230+17.5;nt([[ie,34],[ie,806]]),nt([[34,ie],[806,ie]])}),Tt(),["ed","ct","or","ward","hub","icu","mri","rooms","adm"].forEach((xe,ie)=>{let fe=Be(ie%3),oe=Be(ie/3|0);be=.894,ke(fe,oe,230,230,14),Rt[xe](fe,oe)}),be=1.086,ke(22,22,796,796,54);let _t=Be(1)+230+35/2;be=.696,nt([[_t-22,816],[_t-22,834]]),nt([[_t+22,816],[_t+22,834]]);let st=1.2;return`<svg viewBox="0 0 1200 1050" aria-hidden="true"><g transform="translate(${(1200-840*st)/2} ${(1050-840*st)/2}) scale(${st})">${ze.join("")}</g></svg>`})();window.__HPLAN=Y;let Z={aim:[1400,360],s:.62,ry:0,rx:58,rz:45,px:600,py:525},G=200,de=0,Ee=0,Ge=0,Ue=!1,Je=document.querySelector(e.handover||"#about"),Qe=i.querySelector(".hero-fade"),$e=(w,P,Se)=>({aim:[f(w.aim[0],P.aim[0],Se),f(w.aim[1],P.aim[1],Se)],s:f(w.s,P.s,Se),ry:f(w.ry,P.ry,Se),rx:f(w.rx,P.rx,Se),rz:f(w.rz,P.rz,Se),px:f(w.px,P.px,Se),py:f(w.py,P.py,Se)}),dt=w=>`translate3d(${w.aim[0].toFixed(1)}px,${w.aim[1].toFixed(1)}px,0) scale(${w.s.toFixed(4)}) rotateY(${w.ry.toFixed(2)}deg) rotateX(${w.rx.toFixed(2)}deg) rotateZ(${w.rz.toFixed(2)}deg) translate3d(${(-w.px).toFixed(1)}px,${(-w.py).toFixed(1)}px,0)`;function Mt(){if(!We||gt||!xt){de=0,Ee=0;return}let w=Je?Je.getBoundingClientRect():null,P=w?Math.max(1,scrollY+w.top+w.height/2-innerHeight/2):Math.max(1,innerHeight*.9);de=l(scrollY/P),Ee=Math.max(0,scrollY-P);let Se=Ee>innerHeight*1.05;Se!==!Et&&(Et=!Se,n.style.visibility=Se?"hidden":"",qt()),A(n,"transform",`translate3d(0,${(-Ee).toFixed(1)}px,0)`);let _e=Nt?Math.round(Nt.getBoundingClientRect().top+Ee):1e9,Be=_e<innerHeight*2.2?`linear-gradient(180deg,#000 0,#000 ${_e-260}px,transparent ${_e-40}px)`:"none";A(n,"webkitMaskImage",Be),A(n,"maskImage",Be)}let Nt=document.querySelector(e.feather||".media");function Ft(w,P){if(de>0){let nt=n.clientWidth/n.clientHeight;Z.aim[0]=1400+l((1.62-nt)*360,0,140)}let Se=We?an.cam:Bo(an.cam),_e=1-Math.pow(1-de,2.2),Be=de>0?$e(Se,Z,_e):Se,vt=de>0?dt(Be):Oo(Be);vt!==Vs&&(Vs=vt,r.style.transform=vt);let ze=1-d(de,0,.35);A(v,"opacity",O(ze)),A(U,"opacity",O(ze)),A(v,"visibility",ze>0?"":"hidden"),A(U,"visibility",ze>0?"":"hidden"),A(a,"visibility",ze>0?"":"hidden");let be=Ee/innerHeight,Lt=22+190*_e+300*Math.min(be,1.1);A(s,"opacity",O(1-d(be,.1,.85))),A(t("hplan"),"opacity",O(d(de,.35,.9)));let Ct=de>0;Ct&&(Ue=!0),[1,2].forEach(nt=>{let ut=t("gh"+nt);A(ut,"display",Ue?"block":"none"),A(ut,"visibility",Ct?"":"hidden"),Ct&&(A(ut,"transform",`translateZ(${(-Lt*nt).toFixed(1)}px)`),A(ut,"opacity",O(Math.min(1,_e*1.6)*1)))}),A(t("shade"),"opacity",O(.22*(1-_e))),A(Qe,"opacity",O(1-d(de,0,.12)));let je=t("uglow");A(je,"display",Ct?"block":"none"),Ct&&A(je,"opacity",O(_e*.55));{let nt=d(de,.3,.7);A(t("apps"),"opacity",O(nt)),A(t("apps"),"visibility",nt>0?"visible":"hidden")}A(t("blueL"),"opacity",O(_e)),A(t("glossL"),"opacity",O(_e)),A(document.documentElement,"--warm",_e.toFixed(2)),A(t("face"),"--rim",O(R.tileRim*(1-.6*_e)));{let nt=95-75*d(de,.2,1)-45*Math.min(be,1);A(t("glossL"),"backgroundPosition",`${nt.toFixed(1)}% ${nt.toFixed(1)}%,0 0,0 0,0 0`)}A(t("slab"),"--blue",O(_e)),A(t("floorP"),"opacity",O(1-_e));let yt=gt?{x:0,y:0,r:0}:k(P);me=yt.r,Ye=yt.x,ht=yt.y,j=yt.z||1,s.style.transform=`translate(${yt.x.toFixed(1)}px,${yt.y.toFixed(1)}px) rotate(${yt.r.toFixed(3)}deg) scale(${(De*j).toFixed(4)})`,A(t("fade"),"opacity",O(gt||de>.02?0:Math.max(Ut?0:1-d(w,0,.7),d(w,an.dur-.7,an.dur))));let ke=t("spec");A(ke.parentNode,"opacity",String(R.light)),A(ke,"transform",`translateX(${(((P*95+R.lightTilt*12)%2200+2200)%2200-400).toFixed(0)}px) rotate(${18+R.lightAz*.5}deg)`),de<.36&&an.render(Ur,w,P)}let gt=matchMedia("(prefers-reduced-motion: reduce)").matches,qe=!1,Ut=!0,xt=!1,kt=0,zn=0,en=0,jn=0,Et=!0,Kt=0,on=()=>{let w=n.getBoundingClientRect();De=+(Math.max(w.width/1920,w.height/1080)*1.04).toFixed(4),We=w.width/w.height>=1.1,n.classList.toggle("run",We&&!gt),Mt(),xt&&gt&&Ft(an.still,6)},jt=w=>{if(Kt=Et&&!document.hidden?requestAnimationFrame(jt):0,w-jn<31&&w-Ge>250)return;let P=Math.min(.1,(w-en)/1e3);en=jn=w,zn=(zn+P)%4800,de<.36&&!qe&&(kt+=P),kt>=an.dur&&(kt=0,Ut=!1,b(zs+1)),Ft(kt,zn)},qt=()=>{!Kt&&Et&&!document.hidden&&!gt&&(en=jn=performance.now(),Kt=requestAnimationFrame(jt))};H.still=11.5,ge.still=14.5,F.still=12,ks.still=13,window.__heroGlass={get sp(){return de},seek:w=>{kt=w},go:w=>{b(Ni.findIndex(P=>P.name===w)),kt=0},get t(){return kt},get scene(){return an.name}};function as(){if(xt)return;if(xt=!0,J(),Fr(),b(0),new ResizeObserver(on).observe(n),on(),gt){ve=!1,Ft(an.still,6),n.classList.add("in");return}kt=0,Ft(0,0),qe=!0,(document.fonts?Promise.race([document.fonts.load("500 24px Inter"),new Promise(P=>setTimeout(P,1500))]):Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{n.classList.add("in"),setTimeout(()=>{qe=!1,kt=0},500)}))),addEventListener("scroll",()=>{Ge=performance.now(),Mt()},{passive:!0}),Mt(),new IntersectionObserver(P=>{n.classList.contains("run")||(Et=P[0].isIntersecting,qt())}).observe(n),document.addEventListener("visibilitychange",qt),qt()}let Vn=window.requestIdleCallback||(w=>setTimeout(w,200));document.readyState==="complete"?Vn(as,{timeout:1200}):addEventListener("load",()=>Vn(as,{timeout:1200}))}function uc(){let i={care:"M0.423,10.421L0.348,10.431L0.276,10.456L0.211,10.493L0.155,10.544L0.108,10.603L0.075,10.670L0.056,10.744L0.050,10.807L0.051,13.930L0.084,14.053L0.155,14.156L0.254,14.233L0.360,14.272L0.436,14.279L6.793,14.279L7.297,14.262L7.792,14.213L8.281,14.131L8.764,14.018L9.238,13.874L9.703,13.699L10.155,13.494L10.593,13.259L11.003,13.004L11.407,12.715L11.800,12.393L12.154,12.062L12.334,11.875L12.501,11.690L12.808,11.317L13.104,10.903L13.359,10.493L13.481,10.275L13.599,10.044L13.799,9.603L13.895,9.360L14.051,8.903L14.182,8.411L14.277,7.937L14.342,7.445L14.362,7.185L14.379,6.698L14.379,0.336L14.358,0.212L14.299,0.102L14.238,0.038L14.175,-0.005L14.092,-0.036L14.006,-0.050L10.894,-0.050L10.783,-0.029L10.682,0.022L10.601,0.102L10.546,0.199L10.528,0.260L10.521,0.336L10.521,10.421ZM24.477,14.279L24.552,14.269L24.624,14.244L24.689,14.207L24.745,14.156L24.785,14.108L24.821,14.041L24.843,13.969L24.850,13.893L24.849,10.770L24.821,10.659L24.755,10.552L24.657,10.473L24.540,10.428L24.464,10.421L18.107,10.421L17.603,10.438L17.108,10.487L16.619,10.569L16.136,10.682L15.662,10.826L15.197,11.001L14.745,11.206L14.307,11.441L13.897,11.696L13.493,11.985L13.100,12.307L12.746,12.638L12.566,12.825L12.399,13.010L12.092,13.383L11.796,13.797L11.541,14.207L11.419,14.425L11.301,14.656L11.101,15.097L11.005,15.340L10.849,15.797L10.718,16.289L10.623,16.763L10.558,17.255L10.538,17.515L10.521,18.002L10.521,24.364L10.542,24.488L10.601,24.598L10.662,24.662L10.736,24.710L10.808,24.736L10.894,24.750L14.006,24.750L14.117,24.729L14.218,24.678L14.299,24.598L14.354,24.501L14.372,24.440L14.379,24.364L14.379,14.279Z",lab:"M9.867,6.833L2.116,18.880L1.991,19.097L1.821,19.456L1.731,19.698L1.659,19.937L1.599,20.191L1.557,20.445L1.524,20.841L1.524,21.100L1.542,21.358L1.575,21.616L1.627,21.869L1.693,22.120L1.774,22.358L1.873,22.597L1.987,22.829L2.192,23.169L2.342,23.379L2.508,23.580L2.684,23.769L2.868,23.940L3.178,24.186L3.394,24.331L3.618,24.459L3.851,24.575L4.090,24.673L4.336,24.756L4.585,24.822L4.832,24.871L5.089,24.906L5.483,24.925L19.072,24.925L19.467,24.906L19.723,24.871L19.969,24.822L20.351,24.714L20.586,24.626L20.821,24.519L21.167,24.325L21.488,24.104L21.688,23.940L21.870,23.769L22.137,23.475L22.289,23.276L22.434,23.060L22.623,22.721L22.778,22.365L22.897,21.994L22.979,21.616L23.024,21.229L23.028,20.942L23.005,20.871L22.960,20.811L22.893,20.763L22.822,20.739L5.629,20.736L14.432,7.048L14.447,6.984L14.444,6.910L14.421,6.840L14.377,6.780L14.333,6.743L14.281,6.718L14.056,6.661L14.056,0.118L14.048,0.061L14.022,-0L13.982,-0.052L13.938,-0.088L13.869,-0.117L13.805,-0.125L10.110,-0.125L10.053,-0.117L9.994,-0.092L9.941,-0.052L9.906,-0.007L9.875,0.061L9.867,0.127ZM12.671,10.642L12.606,10.651L12.546,10.676L12.493,10.716L12.453,10.769L12.429,10.830L12.421,10.896L12.429,10.961L12.455,11.021L18.136,19.925L18.178,19.974L18.260,20.025L18.348,20.040L22.590,20.040L22.693,20.018L22.772,19.962L22.810,19.910L22.833,19.848L22.840,19.776L22.829,19.712L22.679,19.329L22.568,19.104L22.438,18.880L15.286,7.671L15.239,7.615L15.153,7.567L15.055,7.555L14.960,7.582L14.883,7.643L12.951,10.642Z",pharmacy:"M23.089,4.242L23.162,4.141L23.259,3.980L23.338,3.811L23.402,3.633L23.447,3.451L23.468,3.328L23.480,3.204L23.483,3.016L23.475,2.891L23.447,2.705L23.402,2.524L23.361,2.405L23.288,2.233L23.196,2.069L23.089,1.914L23.010,1.817L22.879,1.682L22.785,1.600L22.635,1.488L22.528,1.423L22.361,1.337L22.186,1.267L22.066,1.231L21.883,1.192L21.697,1.170L21.572,1.166L21.446,1.170L21.260,1.192L21.077,1.231L20.957,1.267L20.782,1.337L20.615,1.423L20.408,1.561L20.219,1.726L10.191,11.754L15.193,11.754L15.332,11.740L15.469,11.707L15.600,11.658L15.693,11.610L15.809,11.532L15.916,11.439L22.924,4.431ZM1.348,9.801L1.232,9.949L1.131,10.107L1.045,10.274L0.997,10.389L0.956,10.508L0.911,10.689L0.884,10.875L0.874,11.064L0.884,11.251L0.911,11.437L0.956,11.618L0.997,11.737L1.071,11.909L1.162,12.073L1.269,12.228L1.391,12.371L1.479,12.458L1.623,12.580L1.777,12.687L1.941,12.778L2.055,12.830L2.232,12.893L2.414,12.939L2.600,12.967L2.724,12.975L2.913,12.972L3.098,12.950L3.281,12.911L3.460,12.853L3.576,12.805L3.743,12.719L3.900,12.618L4,12.542L4.139,12.415L12.465,4.089L12.592,3.950L12.704,3.800L12.769,3.693L12.855,3.526L12.903,3.410L12.943,3.291L12.989,3.110L13.017,2.924L13.025,2.800L13.022,2.611L13.010,2.487L12.989,2.364L12.943,2.182L12.903,2.063L12.828,1.891L12.769,1.781L12.668,1.623L12.551,1.476L12.421,1.341L12.278,1.219L12.123,1.112L11.959,1.021L11.787,0.947L11.608,0.890L11.425,0.850L11.238,0.828L11.051,0.826L10.864,0.841L10.679,0.875L10.499,0.925L10.324,0.995L10.157,1.081L9.999,1.182L9.899,1.259L9.761,1.384ZM23.352,14.799L23.468,14.651L23.569,14.493L23.655,14.326L23.703,14.211L23.744,14.092L23.789,13.911L23.816,13.725L23.826,13.536L23.816,13.349L23.789,13.163L23.744,12.982L23.703,12.863L23.629,12.691L23.538,12.527L23.431,12.372L23.309,12.229L23.221,12.142L23.077,12.020L22.923,11.913L22.759,11.822L22.645,11.770L22.468,11.707L22.286,11.661L22.100,11.633L21.976,11.625L21.787,11.628L21.602,11.650L21.419,11.689L21.240,11.747L21.124,11.795L20.957,11.881L20.800,11.982L20.700,12.058L20.561,12.185L12.235,20.511L12.108,20.650L11.996,20.800L11.931,20.907L11.845,21.074L11.797,21.190L11.757,21.309L11.711,21.490L11.683,21.676L11.675,21.800L11.678,21.989L11.690,22.113L11.711,22.236L11.757,22.418L11.797,22.537L11.872,22.709L11.931,22.819L12.032,22.977L12.149,23.124L12.279,23.259L12.422,23.381L12.577,23.488L12.741,23.579L12.913,23.653L13.092,23.710L13.275,23.750L13.462,23.772L13.649,23.774L13.836,23.759L14.021,23.725L14.201,23.675L14.376,23.605L14.543,23.519L14.701,23.418L14.801,23.341L14.939,23.216ZM1.611,20.358L1.538,20.459L1.441,20.620L1.362,20.789L1.298,20.967L1.253,21.149L1.232,21.272L1.220,21.396L1.217,21.584L1.225,21.709L1.253,21.895L1.298,22.076L1.339,22.195L1.412,22.367L1.504,22.531L1.611,22.686L1.690,22.783L1.821,22.918L1.915,23L2.065,23.112L2.172,23.177L2.339,23.263L2.514,23.333L2.694,23.384L2.817,23.408L3.003,23.430L3.128,23.434L3.316,23.425L3.501,23.397L3.683,23.352L3.802,23.311L3.918,23.263L4.085,23.177L4.292,23.039L4.481,22.874L14.509,12.846L9.507,12.846L9.368,12.860L9.231,12.893L9.100,12.942L9.007,12.990L8.891,13.068L8.784,13.161L1.776,20.169Z",revenue:"M2.669,17.281L3.268,17.245L4.163,17.156L4.759,17.074L5.354,16.973L5.942,16.855L6.814,16.645L7.390,16.483L7.963,16.301L8.525,16.104L9.354,15.777L9.899,15.538L10.436,15.281L10.963,15.009L11.730,14.572L12.233,14.260L12.960,13.766L13.432,13.418L13.894,13.054L14.339,12.677L14.981,12.090L15.392,11.680L15.791,11.257L16.173,10.824L16.715,10.156L17.057,9.695L17.386,9.222L17.695,8.741L18.125,8.007L18.392,7.504L18.641,6.991L18.979,6.214L19.183,5.685L19.187,24.365L19.207,24.423L19.246,24.470L19.298,24.503L19.364,24.517L22.747,24.517L22.815,24.504L22.867,24.474L22.919,24.407L22.936,24.328L22.936,0.786L22.927,0.682L22.898,0.575L22.857,0.486L22.797,0.401L22.703,0.310L22.597,0.244L22.475,0.200L22.351,0.183L16.591,0.183L16.531,0.193L16.473,0.226L16.426,0.281L16.404,0.351L16.374,1.058L16.335,1.494L16.280,1.928L16.210,2.361L16.076,3.006L15.967,3.431L15.775,4.063L15.549,4.686L15.291,5.299L14.999,5.898L14.676,6.484L14.323,7.054L13.938,7.608L13.524,8.146L13.081,8.663L12.613,9.159L12.118,9.635L11.597,10.087L11.052,10.516L10.486,10.919L9.899,11.297L9.291,11.648L8.666,11.971L8.024,12.266L7.368,12.531L6.697,12.768L6.014,12.974L5.322,13.149L4.855,13.248L4.150,13.371L3.437,13.462L2.723,13.521L1.932,13.549L1.863,13.571L1.807,13.618L1.777,13.670L1.764,13.736L1.770,17.156L1.793,17.212L1.829,17.255L1.876,17.285L1.929,17.299ZM10.570,16.894L10.531,16.921L10.501,16.960L10.482,17.004L10.473,17.057L10.473,24.328L10.490,24.407L10.520,24.453L10.557,24.485L10.607,24.508L10.655,24.517L14.038,24.517L14.117,24.500L14.163,24.470L14.198,24.429L14.218,24.383L14.227,24.328L14.227,15.083L14.221,15.040L14.205,14.994L14.158,14.937L14.092,14.903L14.026,14.896L13.954,14.915L13.092,15.504L12.276,16.005L11.434,16.469ZM1.764,24.341L1.781,24.407L1.824,24.466L1.880,24.503L1.946,24.517L5.336,24.517L5.384,24.508L5.424,24.492L5.458,24.466L5.489,24.429L5.509,24.383L5.517,24.328L5.517,18.704L5.511,18.655L5.493,18.609L5.462,18.571L5.429,18.545L5.373,18.521L5.311,18.517L4.363,18.655L3.391,18.752L2.740,18.792L1.932,18.814L1.852,18.842L1.792,18.902L1.771,18.953L1.764,19.001Z",operations:"M0.765,3.922L0.887,4.351L1.023,4.776L1.174,5.196L1.338,5.611L1.515,6.021L1.706,6.425L1.910,6.822L2.127,7.211L2.357,7.595L2.599,7.970L2.853,8.337L3.118,8.696L3.396,9.045L3.685,9.386L3.986,9.718L4.295,10.038L4.617,10.348L4.947,10.648L5.287,10.937L5.638,11.215L5.995,11.481L6.362,11.734L6.738,11.976L7.121,12.206L7.380,12.350L7.121,12.494L6.738,12.724L6.362,12.966L5.995,13.219L5.638,13.485L5.287,13.763L4.947,14.052L4.617,14.352L4.295,14.662L3.986,14.982L3.685,15.314L3.396,15.655L3.118,16.004L2.853,16.363L2.599,16.730L2.357,17.105L2.127,17.487L1.910,17.878L1.706,18.275L1.515,18.679L1.338,19.089L1.174,19.504L1.023,19.924L0.887,20.349L0.765,20.778L0.656,21.211L0.561,21.648L0.482,22.087L0.416,22.529L0.365,22.972L0.329,23.417L0.307,23.888L0.337,23.998L0.394,24.099L0.472,24.185L0.567,24.251L0.658,24.288L0.772,24.308L3.212,24.307L3.309,24.288L3.386,24.257L3.456,24.215L3.531,24.150L3.591,24.072L3.635,23.982L3.661,23.886L3.667,23.804L3.667,24.310L3.672,23.973L3.689,23.637L3.716,23.302L3.755,22.968L3.804,22.635L3.865,22.305L3.936,21.977L4.017,21.650L4.109,21.327L4.212,21.006L4.327,20.690L4.449,20.377L4.584,20.069L4.727,19.765L4.881,19.465L5.044,19.171L5.217,18.884L5.399,18.601L5.590,18.324L5.791,18.055L6,17.791L6.217,17.534L6.444,17.285L6.677,17.043L6.919,16.809L7.168,16.584L7.424,16.367L7.688,16.158L7.957,15.957L8.235,15.766L8.517,15.583L8.805,15.410L9.099,15.248L9.398,15.094L9.703,14.950L10.011,14.816L10.323,14.692L10.640,14.580L10.961,14.477L11.284,14.385L11.610,14.302L11.938,14.232L12.269,14.171L12.602,14.122L12.936,14.083L13.272,14.056L13.607,14.039L13.942,14.034L13.942,10.666L13.607,10.661L13.272,10.644L12.936,10.617L12.602,10.578L12.269,10.529L11.938,10.468L11.610,10.398L11.284,10.315L10.961,10.223L10.640,10.120L10.323,10.008L10.011,9.884L9.703,9.750L9.398,9.606L9.099,9.452L8.805,9.290L8.517,9.117L8.235,8.934L7.957,8.743L7.688,8.542L7.424,8.333L7.168,8.116L6.919,7.891L6.677,7.657L6.444,7.415L6.217,7.166L6,6.909L5.791,6.645L5.590,6.376L5.399,6.099L5.217,5.816L5.044,5.528L4.881,5.235L4.727,4.935L4.584,4.631L4.449,4.323L4.327,4.010L4.212,3.694L4.109,3.373L4.017,3.050L3.936,2.723L3.865,2.395L3.804,2.065L3.755,1.732L3.716,1.398L3.689,1.063L3.672,0.727L3.667,0.390L3.667,0.895L3.661,0.814L3.635,0.718L3.599,0.643L3.542,0.562L3.470,0.495L3.386,0.443L3.309,0.412L3.212,0.393L0.772,0.392L0.674,0.408L0.581,0.443L0.484,0.504L0.414,0.575L0.344,0.687L0.307,0.812L0.329,1.283L0.365,1.728L0.416,2.171L0.482,2.613L0.561,3.052L0.656,3.489ZM12.124,4.776L12.275,5.196L12.438,5.611L12.616,6.021L12.807,6.425L13.010,6.822L13.228,7.211L13.457,7.595L13.699,7.970L13.953,8.337L14.219,8.696L14.496,9.045L14.785,9.386L15.086,9.718L15.395,10.038L15.717,10.348L16.047,10.648L16.388,10.937L16.738,11.215L17.096,11.481L17.463,11.734L17.838,11.976L18.222,12.206L18.480,12.350L18.222,12.494L17.838,12.724L17.463,12.966L17.096,13.219L16.738,13.485L16.388,13.763L16.047,14.052L15.717,14.352L15.395,14.662L15.086,14.982L14.785,15.314L14.496,15.655L14.219,16.004L13.953,16.363L13.699,16.730L13.457,17.105L13.228,17.487L13.010,17.878L12.807,18.275L12.616,18.679L12.438,19.089L12.275,19.504L12.124,19.924L11.988,20.349L11.865,20.778L11.757,21.211L11.662,21.648L11.582,22.087L11.516,22.529L11.465,22.972L11.429,23.417L11.407,23.888L11.438,23.998L11.494,24.099L11.572,24.185L11.667,24.251L11.758,24.288L11.872,24.308L14.312,24.307L14.410,24.288L14.487,24.257L14.557,24.215L14.631,24.150L14.692,24.072L14.730,23.998L14.758,23.903L14.767,23.804L14.767,24.310L14.773,23.973L14.789,23.637L14.817,23.302L14.855,22.968L14.905,22.635L14.965,22.305L15.037,21.977L15.118,21.650L15.210,21.327L15.313,21.006L15.427,20.690L15.549,20.377L15.684,20.069L15.827,19.765L15.981,19.465L16.145,19.171L16.318,18.884L16.499,18.601L16.690,18.324L16.891,18.055L17.100,17.791L17.317,17.534L17.544,17.285L17.778,17.043L18.020,16.809L18.268,16.584L18.524,16.367L18.788,16.158L19.058,15.957L19.335,15.766L19.617,15.583L19.906,15.410L20.200,15.248L20.498,15.094L20.803,14.950L21.111,14.816L21.423,14.692L21.741,14.580L22.061,14.477L22.384,14.385L22.710,14.302L23.039,14.232L23.370,14.171L23.703,14.122L24.037,14.083L24.493,14.050L24.493,14.034L23.752,14.034L23.898,14.020L24.037,13.978L24.164,13.909L24.277,13.817L24.369,13.704L24.437,13.576L24.479,13.437L24.493,13.293L24.493,11.407L24.487,11.311L24.468,11.215L24.427,11.102L24.369,10.996L24.294,10.901L24.204,10.819L24.103,10.754L23.991,10.706L23.873,10.676L23.752,10.666L24.493,10.666L24.493,10.650L24.037,10.617L23.703,10.578L23.370,10.529L23.039,10.468L22.710,10.398L22.384,10.315L22.061,10.223L21.741,10.120L21.423,10.008L21.111,9.884L20.803,9.750L20.498,9.606L20.200,9.452L19.906,9.290L19.617,9.117L19.335,8.934L19.058,8.743L18.788,8.542L18.524,8.333L18.268,8.116L18.020,7.891L17.778,7.657L17.544,7.415L17.317,7.166L17.100,6.909L16.891,6.645L16.690,6.376L16.499,6.099L16.318,5.816L16.145,5.528L15.981,5.235L15.827,4.935L15.684,4.631L15.549,4.323L15.427,4.010L15.313,3.694L15.210,3.373L15.118,3.050L15.037,2.723L14.965,2.395L14.905,2.065L14.855,1.732L14.817,1.398L14.789,1.063L14.773,0.727L14.767,0.390L14.767,0.895L14.758,0.797L14.730,0.702L14.683,0.614L14.631,0.550L14.571,0.495L14.487,0.443L14.393,0.408L14.296,0.392L11.856,0.393L11.743,0.418L11.638,0.466L11.548,0.539L11.476,0.628L11.432,0.718L11.407,0.812L11.429,1.283L11.465,1.728L11.516,2.171L11.582,2.613L11.662,3.052L11.757,3.489L11.865,3.922L11.988,4.351Z",insight:"M0.731,0.425L0.660,0.435L0.591,0.458L0.529,0.494L0.475,0.541L0.430,0.599L0.399,0.663L0.382,0.721L0.375,0.793L0.376,3.775L0.408,3.892L0.466,3.982L0.559,4.058L0.671,4.101L0.743,4.107L20.643,4.107L20.648,24.066L20.666,24.137L20.692,24.191L20.768,24.284L20.870,24.347L20.987,24.374L23.969,24.375L24.029,24.368L24.098,24.347L24.162,24.313L24.217,24.267L24.263,24.212L24.297,24.148L24.318,24.079L24.325,24.007L24.325,8.014L24.321,7.757L24.289,7.274L24.223,6.770L24.128,6.295L24.065,6.041L23.997,5.803L23.840,5.345L23.647,4.874L23.432,4.440L23.312,4.224L23.043,3.792L22.761,3.397L22.599,3.194L22.280,2.830L22.107,2.651L21.736,2.304L21.362,1.996L21.153,1.841L20.948,1.700L20.537,1.444L20.089,1.204L19.647,1.005L19.417,0.914L18.936,0.750L18.468,0.624L18.225,0.572L17.969,0.526L17.489,0.462L17.229,0.442L16.736,0.425ZM0.731,5.353L0.660,5.363L0.591,5.387L0.529,5.423L0.483,5.461L0.444,5.507L0.408,5.569L0.385,5.639L0.375,5.709L0.376,8.704L0.408,8.820L0.466,8.910L0.559,8.986L0.660,9.026L0.743,9.036L15.714,9.036L15.714,24.007L15.724,24.090L15.769,24.201L15.848,24.292L15.941,24.347L16.059,24.374L19.041,24.375L19.100,24.368L19.170,24.347L19.233,24.313L19.289,24.267L19.334,24.212L19.369,24.148L19.390,24.079L19.397,24.007L19.397,12.943L19.380,12.450L19.333,11.956L19.250,11.453L19.139,10.982L19.071,10.743L18.908,10.261L18.817,10.031L18.617,9.590L18.378,9.141L18.122,8.730L17.980,8.525L17.670,8.122L17.510,7.933L17.179,7.580L16.808,7.232L16.434,6.925L16.235,6.777L15.811,6.494L15.392,6.252L15.171,6.138L14.708,5.929L14.476,5.838L14.018,5.682L13.527,5.550L13.052,5.456L12.807,5.420L12.313,5.370L11.807,5.353Z","it-suite":"M24.382,0.587L24.365,0.513L24.320,0.444L24.251,0.398L24.170,0.382L0.596,0.385L0.524,0.411L0.471,0.453L0.435,0.513L0.418,0.587L0.421,4.446L0.447,4.518L0.490,4.571L0.556,4.610L0.630,4.624L20.352,4.624L20.352,10.031L20.369,10.112L20.400,10.166L20.446,10.207L20.495,10.232L20.557,10.243L22.262,10.243L22.403,10.237L22.602,10.215L22.746,10.186L22.940,10.131L23.202,10.022L23.378,9.925L23.494,9.847L23.609,9.759L23.758,9.624L23.857,9.517L23.982,9.360L24.133,9.119L24.195,8.994L24.268,8.806L24.342,8.532L24.372,8.326L24.382,8.120ZM20.352,10.441L20.330,10.361L20.285,10.301L20.221,10.259L20.140,10.243L0.589,10.247L0.519,10.274L0.466,10.320L0.432,10.380L0.418,10.448L0.422,14.314L0.447,14.378L0.495,14.436L0.561,14.474L0.630,14.485L16.322,14.485L16.322,19.892L16.339,19.973L16.371,20.026L16.416,20.068L16.466,20.093L16.528,20.104L18.297,20.102L18.442,20.093L18.642,20.064L18.916,19.989L19.103,19.916L19.234,19.852L19.406,19.748L19.519,19.667L19.734,19.480L19.827,19.378L19.953,19.221L20.034,19.100L20.132,18.923L20.241,18.662L20.280,18.528L20.323,18.331L20.342,18.187L20.352,17.981ZM16.322,20.302L16.300,20.222L16.255,20.161L16.191,20.120L16.110,20.104L0.630,20.104L0.582,20.109L0.519,20.135L0.466,20.181L0.432,20.241L0.418,20.309L0.424,24.182L0.450,24.245L0.495,24.297L0.561,24.334L0.630,24.345L16.110,24.345L16.158,24.340L16.222,24.314L16.274,24.268L16.309,24.208L16.322,24.140Z",sentinel:"M8.470,6.727L8.745,6.970L9.036,7.194L9.341,7.398L9.668,7.587L9.988,7.745L10.156,7.817L10.500,7.947L10.851,8.054L11.207,8.137L11.570,8.198L11.936,8.234L12.302,8.246L12.680,8.234L13.046,8.198L13.408,8.137L13.765,8.054L13.941,8.003L14.278,7.889L14.460,7.817L14.784,7.670L14.958,7.581L15.265,7.403L15.429,7.297L15.718,7.090L15.871,6.970L16.138,6.735L16.270,6.601L16.349,6.453L16.435,6.420L16.517,6.362L20.127,2.750L20.184,2.668L20.214,2.582L20.218,2.482L20.198,2.395L20.169,2.335L20.120,2.273L18.165,0.320L18.081,0.265L17.996,0.240L17.906,0.237L17.809,0.261L17.750,0.293L17.697,0.335L12.308,5.725L6.911,0.328L6.838,0.275L6.743,0.242L6.653,0.236L6.555,0.257L6.486,0.293L6.434,0.335L4.489,2.282L4.436,2.354L4.405,2.438L4.395,2.526L4.411,2.616L4.447,2.697L4.496,2.758ZM6.734,16.138L6.978,15.863L7.201,15.572L7.406,15.267L7.594,14.940L7.752,14.620L7.825,14.452L7.955,14.108L8.061,13.757L8.145,13.400L8.205,13.038L8.242,12.672L8.254,12.306L8.242,11.928L8.205,11.562L8.145,11.200L8.061,10.843L8.011,10.667L7.896,10.330L7.825,10.148L7.678,9.824L7.589,9.650L7.411,9.343L7.305,9.179L7.098,8.890L6.978,8.737L6.743,8.470L6.609,8.337L6.460,8.259L6.428,8.172L6.370,8.091L2.758,4.481L2.675,4.424L2.590,4.394L2.489,4.390L2.403,4.410L2.343,4.439L2.281,4.488L0.328,6.443L0.273,6.527L0.248,6.612L0.245,6.701L0.269,6.799L0.301,6.858L0.343,6.911L5.733,12.300L0.336,17.697L0.283,17.770L0.249,17.865L0.244,17.954L0.265,18.052L0.301,18.122L0.343,18.174L2.289,20.119L2.362,20.172L2.446,20.203L2.534,20.213L2.624,20.197L2.705,20.161L2.766,20.112ZM17.881,8.462L17.638,8.737L17.414,9.028L17.204,9.343L17.021,9.660L16.863,9.980L16.791,10.148L16.661,10.492L16.554,10.843L16.470,11.200L16.410,11.562L16.374,11.928L16.361,12.294L16.374,12.672L16.410,13.038L16.470,13.400L16.554,13.757L16.605,13.933L16.719,14.270L16.791,14.452L16.937,14.776L17.027,14.950L17.204,15.257L17.311,15.421L17.518,15.710L17.638,15.863L17.873,16.130L18.007,16.263L18.155,16.341L18.187,16.428L18.246,16.509L21.858,20.119L21.940,20.176L22.026,20.206L22.126,20.210L22.213,20.190L22.273,20.161L22.335,20.112L24.288,18.157L24.343,18.073L24.368,17.988L24.369,17.887L24.347,17.801L24.315,17.742L24.273,17.689L18.882,12.300L24.280,6.903L24.333,6.830L24.366,6.735L24.372,6.646L24.351,6.548L24.315,6.478L24.273,6.426L22.326,4.481L22.254,4.428L22.170,4.397L22.082,4.387L21.992,4.403L21.911,4.439L21.849,4.488ZM16.146,17.873L15.871,17.630L15.580,17.406L15.265,17.197L14.948,17.013L14.628,16.855L14.460,16.783L14.116,16.653L13.765,16.546L13.408,16.463L13.046,16.402L12.680,16.366L12.313,16.354L11.936,16.366L11.570,16.402L11.207,16.463L10.851,16.546L10.675,16.597L10.338,16.711L10.156,16.783L9.832,16.930L9.658,17.019L9.351,17.197L9.187,17.303L8.898,17.510L8.745,17.630L8.478,17.865L8.345,17.999L8.267,18.147L8.180,18.180L8.099,18.238L4.489,21.850L4.432,21.933L4.402,22.018L4.398,22.118L4.418,22.205L4.447,22.265L4.496,22.327L6.451,24.280L6.534,24.335L6.620,24.360L6.720,24.361L6.807,24.339L6.866,24.307L6.919,24.265L12.308,18.875L17.705,24.272L17.778,24.325L17.873,24.358L17.962,24.364L18.060,24.343L18.130,24.307L18.182,24.265L20.127,22.318L20.180,22.246L20.211,22.162L20.221,22.074L20.205,21.984L20.169,21.903L20.120,21.842Z",myrecord:"M21.03,7.174 C19.775,11.421,18.22,13.108,17.297,13.108 C16.994,13.108,16.852,12.92,16.852,12.629 C16.852,12.47,16.896,12.294,16.969,12.091 L18.092,8.92 C18.195,8.629,18.249,8.367,18.249,8.12 C18.249,7.479,17.888,7.03,17.213,7.03 C15.852,7.03,14.888,9.159,14.159,10.537 C13.648,11.469,12.681,13.288,12.4,13.329 C12.214,13.354,12.177,13.181,12.177,12.979 C12.177,12.876,12.195,12.739,12.224,12.603 L13.436,8.647 C13.509,8.415,13.538,8.198,13.538,8.006 C13.538,7.439,13.265,7.03,12.644,7.03 C11.735,7.03,10.553,7.874,9.374,9.896 L9.721,8.603 C9.779,8.371,9.823,8.139,9.823,7.947 C9.823,7.395,9.55,7.03,8.944,7.03 C7.937,7.03,6.623,8.076,5.47,10.216 L5.743,9.052 C5.831,8.688,5.886,8.352,5.886,8.05 C5.886,7.454,5.656,7.034,4.977,7.034 C4.214,7.034,3.349,7.572,2.47,8.923 L2.758,9.288 C3.349,8.459,3.78,8.021,4.068,8.021 C4.225,8.021,4.269,8.168,4.269,8.356 C4.269,8.474,4.254,8.618,4.225,8.765 L2.999,14.161 H4.47 L4.729,13.259 C5.448,10.728,6.918,8.588,7.681,8.588 C7.882,8.588,7.955,8.747,7.955,8.938 C7.955,9.111,7.882,9.402,7.838,9.564 L6.612,14.161 H8.181 L8.367,13.435 C9.13,10.467,10.571,8.592,11.363,8.592 C11.593,8.592,11.666,8.75,11.666,8.971 C11.666,9.13,11.622,9.351,11.564,9.524 L10.655,12.448 C10.568,12.725,10.524,12.986,10.524,13.233 C10.524,13.874,10.841,14.323,11.517,14.323 C13.06,14.323,13.783,12.305,14.44,10.923 C14.856,10.05,15.731,8.087,16.315,8.069 C16.472,8.065,16.56,8.201,16.56,8.389 C16.56,8.492,16.545,8.592,16.501,8.724 L15.421,11.896 C15.304,12.216,15.264,12.537,15.264,12.798 C15.264,13.671,15.753,14.268,16.618,14.268 C17.859,14.268,19.286,13.045,20.625,10.095 L20.092,11.841 C19.1,15.111,17.18,16.22,15.655,16.22 C14.545,16.22,13.724,15.667,13.29,14.607 L12.786,14.971 C12.786,16.323,13.608,17.675,15.439,17.675 C17.541,17.675,20.052,16.003,21.202,11.303 L22.209,7.188 H21.012 L21.03,7.174 Z"},e=[["care","Care"],["lab","Lab"],["pharmacy","Pharmacy"],["revenue","Revenue"],["operations","Operations"],["insight","Insight"],["it-suite","Console"],["sentinel","Agent Studio"],["myrecord","myRecord"]],t=n=>{let s=`<path${n==="myrecord"?"":' fill-rule="evenodd"'} d="${i[n]}"/>`;return`<svg viewBox="0 0 24.7 24.7" aria-hidden="true"><g transform="translate(.22 .34)" fill="#1e2530" fill-opacity=".22">${s}</g><g fill="#fff" fill-opacity=".14">${s}</g><g fill="none" stroke="#262c36" stroke-opacity=".78" stroke-width=".3" stroke-linejoin="round" transform="translate(.08 .1)">${s}</g><g fill="none" stroke="#fff" stroke-width=".3" stroke-linejoin="round" transform="translate(-.12 -.14)">${s}</g></svg>`};window.__lunarGlyphs=i,window.__lunarApps=e.map(([n,s],r)=>{let a=r%5,o=r/5|0,l=102+a*210,c=250+o*300;return`<div class="app${n==="myrecord"?" pt":""}" style="left:${l}px;top:${c}px"><i class="ip"></i>${t(n)}</div>`}).join("")}var fc="lunarTheme";function Nr(i){let e=i==="dark";document.documentElement.dataset.theme=e?"dark":"light",(document.getElementById("lunar-page")||document.body).classList.toggle("theme-dark",e),document.querySelectorAll("[data-lunar-theme]").forEach(n=>{let s=n.getAttribute("data-lunar-theme");s!=="toggle"&&n.setAttribute("aria-pressed",String(s===(e?"dark":"light")))});try{localStorage.setItem(fc,e?"dark":"light")}catch{}}function pc(){let i="light";try{i=localStorage.getItem(fc)||"light"}catch{}Nr(i),document.addEventListener("click",e=>{let t=e.target.closest&&e.target.closest("[data-lunar-theme]");if(!t)return;e.preventDefault();let n=t.getAttribute("data-lunar-theme");Nr(n==="toggle"?document.documentElement.dataset.theme==="dark"?"light":"dark":n)})}var Vc=0,Al=1,Gc=2;var El=1,Hc=2,qn=3,ai=0,tn=1,_n=2,Yn=0,Hi=1,Cl=2,Rl=3,Il=4,Wc=5,Ti=100,Xc=101,$c=102,qc=103,Yc=104,Zc=200,Jc=201,Kc=202,jc=203,aa=204,oa=205,Qc=206,eh=207,th=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,Ba=0,ka=1,za=2,Wi=3,Va=4,Ga=5,Ha=6,Wa=7,Xa=0,lh=1,ch=2,pi=0,hh=1,dh=2,uh=3,fh=4,ph=5,mh=6,xh=7;var Pl=300,Zi=301,Ji=302,Cs=303,$a=304,Lr=306,la=1e3,Hn=1001,ca=1002,gn=1003,gh=1004;var Tr=1005;var ln=1006,qa=1007;var Zn=1008;var Bn=1009,Dl=1010,Fl=1011,Rs=1012,Ya=1013,Ii=1014,kn=1015,mi=1016,Za=1017,Ja=1018,Is=1020,Ul=35902,Nl=35899,Ol=1021,Bl=1022,Pn=1023,bs=1026,Ps=1027,Ka=1028,ja=1029,Qa=1030,eo=1031;var to=1033,Ar=33776,Er=33777,Cr=33778,Rr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,xo=37814,go=37815,_o=37816,vo=37817,yo=37818,bo=37819,Mo=37820,So=37821,wo=36492,Lo=36494,To=36495,Ao=36283,Eo=36284,Co=36285,Ro=36286;var Qs=2300,ha=2301,ra=2302,ml=2400,xl=2401,gl=2402;var _h=3200,vh=3201;var Io=0,yh=1,xi="",Wt="srgb",oi="srgb-linear",er="linear",Pt="srgb";var Vi=7680;var _l=519,bh=512,Mh=513,Sh=514,kl=515,wh=516,Lh=517,Th=518,Ah=519,vl=35044;var zl="300 es",Nn=2e3,tr=2001;function Vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){let i=nr("canvas");return i.style.display="block",i}var mc={},Ms=null;function Gl(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function tt(...i){let e="THREE."+i.shift();Ms?Ms("warn",e,...i):console.warn(e,...i)}function ft(...i){let e="THREE."+i.shift();Ms?Ms("error",e,...i):console.error(e,...i)}function Ss(...i){let e=i.join(" ");e in mc||(mc[e]=!0,tt(...i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,da=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function gd(i,e){return(i%e+e)%e}function Go(i,e,t){return(1-t)*i+t*e}function Gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o>=1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let I=Math.acos(m),T=Math.sin(I);p=Math.sin(p*I)/T,o=Math.sin(o*I)/T,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new V,xc=new ci,rt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],I=s[1],T=s[4],E=s[7],R=s[2],C=s[5],N=s[8];return r[0]=a*y+o*I+l*R,r[3]=a*m+o*T+l*C,r[6]=a*p+o*E+l*N,r[1]=c*y+h*I+d*R,r[4]=c*m+h*T+d*C,r[7]=c*p+h*E+d*N,r[2]=u*y+f*I+g*R,r[5]=u*m+f*T+g*C,r[8]=u*p+f*E+g*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new rt,gc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let i={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oi]:{primaries:e,whitePoint:n,transfer:er,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var bt=_d();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=nr("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vd=0,ws=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var yd=0,$o=new V,cn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=ln,a=Zn,o=Pn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ds(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Pl;cn.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,R=(p+1)/2,C=(h+u)/4,N=(d+y)/4,W=(g+m)/4;return T>E&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=C/n,r=N/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=C/s,r=W/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=N/r,s=W/r),this.set(n,s,r,t),this}let I=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(I)<.001&&(I=1),this.x=(m-g)/I,this.y=(d-y)/I,this.z=(u-h)/I,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new cn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Br.subVectors(this.max,Hs),ls.subVectors(e.a,Hs),cs.subVectors(e.b,Hs),hs.subVectors(e.c,Hs),vi.subVectors(cs,ls),yi.subVectors(hs,cs),Oi.subVectors(ls,hs);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!qo(t,ls,cs,hs,Br)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,ls,cs,hs,Br))?!1:(kr.crossVectors(vi,yi),t=[kr.x,kr.y,kr.z],qo(t,ls,cs,hs,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new V,new V,new V,new V,new V,new V,new V,new V],Dn=new V,Or=new Wn,ls=new V,cs=new V,hs=new V,vi=new V,yi=new V,Oi=new V,Hs=new V,Br=new V,kr=new V,Bi=new V;function qo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bd=new Wn,Ws=new V,Yo=new V,Ai=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Yo)),this.expandByPoint(Ws.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new V,Zo=new V,zr=new V,bi=new V,Jo=new V,Vr=new V,Ko=new V,ma=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zo.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Zo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=bi.dot(this.direction),l=-bi.dot(zr),c=bi.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zo).addScaledVector(zr,u),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){Jo.subVectors(t,e),Vr.subVectors(n,e),Ko.crossVectors(Jo,Vr);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let l=o*this.direction.dot(Vr.crossVectors(bi,Vr));if(l<0)return null;let c=o*this.direction.dot(Jo.cross(bi));if(c<0||l+c>a)return null;let h=-o*bi.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class i{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,Sd)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Mi.crossVectors(n,Mn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Mi.crossVectors(n,Mn)),Mi.normalize(),Gr.crossVectors(Mn,Mi),s[0]=Mi.x,s[4]=Gr.x,s[8]=Mn.x,s[1]=Mi.y,s[5]=Gr.y,s[9]=Mn.y,s[2]=Mi.z,s[6]=Gr.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],I=n[3],T=n[7],E=n[11],R=n[15],C=s[0],N=s[4],W=s[8],S=s[12],v=s[1],U=s[5],q=s[9],J=s[13],A=s[2],O=s[6],Q=s[10],ce=s[14],j=s[3],ve=s[7],me=s[11],De=s[15];return r[0]=a*C+o*v+l*A+c*j,r[4]=a*N+o*U+l*O+c*ve,r[8]=a*W+o*q+l*Q+c*me,r[12]=a*S+o*J+l*ce+c*De,r[1]=h*C+d*v+u*A+f*j,r[5]=h*N+d*U+u*O+f*ve,r[9]=h*W+d*q+u*Q+f*me,r[13]=h*S+d*J+u*ce+f*De,r[2]=g*C+y*v+m*A+p*j,r[6]=g*N+y*U+m*O+p*ve,r[10]=g*W+y*q+m*Q+p*me,r[14]=g*S+y*J+m*ce+p*De,r[3]=I*C+T*v+E*A+R*j,r[7]=I*N+T*U+E*O+R*ve,r[11]=I*W+T*q+E*Q+R*me,r[15]=I*S+T*J+E*ce+R*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+y*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],I=d*m*c-y*u*c+y*l*f-o*m*f-d*l*p+o*u*p,T=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,E=h*y*c-g*d*c+g*o*f-a*y*f-h*o*p+a*d*p,R=g*d*l-h*y*l-g*o*u+a*y*u+h*o*m-a*d*m,C=t*I+n*T+s*E+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=I*N,e[1]=(y*u*r-d*m*r-y*s*f+n*m*f+d*s*p-n*u*p)*N,e[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*p+n*l*p)*N,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*N,e[4]=T*N,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*N,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*N,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*N,e[8]=E*N,e[9]=(g*d*r-h*y*r-g*n*f+t*y*f+h*n*p-t*d*p)*N,e[10]=(a*y*r-g*o*r+g*n*c-t*y*c-a*n*p+t*o*p)*N,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*f-t*o*f)*N,e[12]=R*N,e[13]=(h*y*s-g*d*s+g*n*u-t*y*u-h*n*m+t*d*m)*N,e[14]=(g*o*s-a*y*s-g*n*l+t*y*l+a*n*m-t*o*m)*N,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,I=l*c,T=l*h,E=l*d,R=n.x,C=n.y,N=n.z;return s[0]=(1-(y+p))*R,s[1]=(f+E)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-E)*C,s[5]=(1-(u+p))*C,s[6]=(m+I)*C,s[7]=0,s[8]=(g+T)*N,s[9]=(m-I)*N,s[10]=(1-(u+y))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,h=1/a,d=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Nn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===tr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ds=new V,Fn=new At,Md=new V(0,0,0),Sd=new V(1,1,1),Mi=new V,Gr=new V,Mn=new V,vc=new At,yc=new ci,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,bc=new V,us=new ci,ti=new At,Hr=new V,Xs=new V,Ld=new V,Td=new ci,Mc=new V(1,0,0),Sc=new V(0,1,0),wc=new V(0,0,1),Lc={type:"added"},Ad={type:"removed"},fs={type:"childadded",child:null},jo={type:"childremoved",child:null},hn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Cn,n=new ci,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new rt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Xs,Hr,this.up):ti.lookAt(Hr,Xs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ti),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),fs.child=e,this.dispatchEvent(fs),fs.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new V(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new V,ni=new V,Qo=new V,ii=new V,ps=new V,ms=new V,Tc=new V,el=new V,tl=new V,nl=new V,il=new It,sl=new It,rl=new It,Li=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),ni.subVectors(n,t),Qo.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ni),l=Un.dot(Qo),c=ni.dot(ni),h=ni.dot(Qo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),ni.subVectors(e,t),Un.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Un.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),el.subVectors(e,n);let l=ps.dot(el),c=ms.dot(el);if(l<=0&&c<=0)return t.copy(n);tl.subVectors(e,s);let h=ps.dot(tl),d=ms.dot(tl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ps,a);nl.subVectors(e,r);let f=ps.dot(nl),g=ms.dot(nl);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ms,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Tc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Tc,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=gd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return bt.workingToColorSpace(sn.copy(this),e),Math.round(pt(sn.r*255,0,255))*65536+Math.round(pt(sn.g*255,0,255))*256+Math.round(pt(sn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Wt){bt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Wr);let n=Go(Si.h,Wr.h,t),s=Go(Si.s,Wr.s,t),r=Go(Si.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new it;it.NAMES=Rh;var Ed=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Hi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=oa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new V,Xr=new Ae,Cd=0,xn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var rr=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var En=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rd=0,An=new At,ol=new hn,xs=new V,Sn=new Wn,$s=new Wn,Qt=new V,Rn=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vl(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new En(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Sn.min,$s.min),Sn.expandByPoint(Qt),Qt.addVectors(Sn.max,$s.max),Sn.expandByPoint(Qt)):(Sn.expandByPoint($s.min),Sn.expandByPoint($s.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),Qt.add(xs)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let W=0;W<n.count;W++)o[W]=new V,l[W]=new V;let c=new V,h=new V,d=new V,u=new Ae,f=new Ae,g=new Ae,y=new V,m=new V;function p(W,S,v){c.fromBufferAttribute(n,W),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,W),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),o[W].add(y),o[S].add(y),o[v].add(y),l[W].add(m),l[S].add(m),l[v].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,S=I.length;W<S;++W){let v=I[W],U=v.start,q=v.count;for(let J=U,A=U+q;J<A;J+=3)p(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let T=new V,E=new V,R=new V,C=new V;function N(W){R.fromBufferAttribute(s,W),C.copy(R);let S=o[W];T.copy(S),T.sub(R.multiplyScalar(R.dot(S))).normalize(),E.crossVectors(C,S);let U=E.dot(l[W])<0?-1:1;a.setXYZW(W,T.x,T.y,T.z,U)}for(let W=0,S=I.length;W<S;++W){let v=I[W],U=v.start,q=v.count;for(let J=U,A=U+q;J<A;J+=3)N(e.getX(J+0)),N(e.getX(J+1)),N(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new xn(u,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new At,ki=new ma,$r=new Ai,Ec=new V,qr=new V,Yr=new V,Zr=new V,ll=new V,Jr=new V,Cc=new V,Kr=new V,Dt=class extends hn{constructor(e=new Rn,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ll.fromBufferAttribute(d,e),a?Jr.addScaledVector(ll,h):Jr.addScaledVector(ll.sub(t),h))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!($r.containsPoint(ki.origin)===!1&&(ki.intersectSphere($r,Ec)===null||ki.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],I=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=I,R=T;E<R;E+=3){let C=o.getX(E),N=o.getX(E+1),W=o.getX(E+2);s=jr(this,p,e,n,c,h,d,C,N,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let I=o.getX(m),T=o.getX(m+1),E=o.getX(m+2);s=jr(this,a,e,n,c,h,d,I,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],I=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=I,R=T;E<R;E+=3){let C=E,N=E+1,W=E+2;s=jr(this,p,e,n,c,h,d,C,N,W),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let I=m,T=m+1,E=m+2;s=jr(this,a,e,n,c,h,d,I,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Id(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ai,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function jr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,qr),i.getVertexPosition(l,Yr),i.getVertexPosition(c,Zr);let h=Id(i,e,t,n,qr,Yr,Zr,Cc);if(h){let d=new V;Li.getBarycoord(Cc,qr,Yr,Zr,d),s&&(h.uv=Li.getInterpolatedAttribute(s,o,l,c,d,new Ae)),r&&(h.uv1=Li.getInterpolatedAttribute(r,o,l,c,d,new Ae)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Li.getNormal(qr,Yr,Zr,u.normal),h.face=u,h.barycoord=d}return h}var Xn=class i extends Rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(d,2));function g(y,m,p,I,T,E,R,C,N,W,S){let v=E/N,U=R/W,q=E/2,J=R/2,A=C/2,O=N+1,Q=W+1,ce=0,j=0,ve=new V;for(let me=0;me<Q;me++){let De=me*U-J;for(let We=0;We<O;We++){let Ye=We*v-q;ve[y]=Ye*I,ve[m]=De*T,ve[p]=A,c.push(ve.x,ve.y,ve.z),ve[y]=0,ve[m]=0,ve[p]=C>0?1:-1,h.push(ve.x,ve.y,ve.z),d.push(We/N),d.push(1-me/W),ce+=1}}for(let me=0;me<W;me++)for(let De=0;De<N;De++){let We=u+De+O*me,Ye=u+De+O*(me+1),ht=u+(De+1)+O*(me+1),ot=u+(De+1)+O*me;l.push(We,Ye,ot),l.push(Ye,ht,ot),j+=6}o.addGroup(f,j,S),f+=j,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Ih={clone:Ki,merge:rn},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},or=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new V,Rc=new Ae,Ic=new Ae,Yt=class extends or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Ic),t.subVectors(Ic,Rc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,xa=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new Yt(gs,_s,e,t);r.layers=this.layers,this.add(r);let a=new Yt(gs,_s,e,t);a.layers=this.layers,this.add(a);let o=new Yt(gs,_s,e,t);o.layers=this.layers,this.add(o);let l=new Yt(gs,_s,e,t);l.layers=this.layers,this.add(l);let c=new Yt(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lr=class extends cn{constructor(e=[],t=Zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Yn});r.uniforms.tEquirect.value=t;let a=new Dt(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=ln),new xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},si=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var di=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cr=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gn,h=gn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new At,Pc=new At,Qr=[],Dc=new Wn,Nd=new At,qs=new Dt,Ys=new Ai,dr=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Dc.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Ys.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Pc.multiplyMatrices(n,vs),qs.matrixWorld=Pc,qs.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,Ka,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cl=new V,Od=new V,Bd=new rt,Gn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cl.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bd.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Ai,kd=new Ae(.5,.5),ea=new V,Ts=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],I=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,p-g,R-I).normalize(),s[1].setComponents(c+a,f+h,p+g,R+I).normalize(),s[2].setComponents(c+o,f+d,p+y,R+T).normalize(),s[3].setComponents(c-o,f-d,p-y,R-T).normalize(),n)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,f-u,p-m,R-E).normalize();else if(s[4].setComponents(c-l,f-u,p-m,R-E).normalize(),t===Nn)s[5].setComponents(c+l,f+u,p+m,R+E).normalize();else if(t===tr)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=kd.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ui=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ur=class extends cn{constructor(e,t,n=Ii,s,r,a,o=gn,l=gn,c,h=bs,d=1){if(h!==bs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fr=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new At;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_a=class extends As{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ta=new V,hl=new Wl,dl=new Wl,ul=new Wl,va=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),hl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),dl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),ul.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),dl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ul.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(hl.calc(l),dl.calc(l),ul.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function zd(i,e){let t=1-i;return t*t*e}function Vd(i,e){return 2*(1-i)*i*e}function Gd(i,e){return i*i*e}function Ks(i,e,t,n){return zd(i,e)+Vd(i,t)+Gd(i,n)}function Hd(i,e){let t=1-i;return t*t*t*e}function Wd(i,e){let t=1-i;return 3*t*t*i*e}function Xd(i,e){return 3*(1-i)*i*i*e}function $d(i,e){return i*i*i*e}function js(i,e,t,n,s){return Hd(i,e)+Wd(i,t)+Xd(i,n)+$d(i,s)}var pr=class extends Ln{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Ln{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y),js(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mr=class extends Ln{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Ln{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends Ln{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Ln{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y),Ks(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Fc(o,l.x,c.x,h.x,d.x),Fc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:va,CubicBezierCurve:pr,CubicBezierCurve3:ya,EllipseCurve:As,LineCurve:mr,LineCurve3:ba,QuadraticBezierCurve:xr,QuadraticBezierCurve3:Ma,SplineCurve:gr}),Sa=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yl[s.type]().fromJSON(s))}return this}},_r=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mr(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new pr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new As(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends _r{constructor(e){super(e),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _r().fromJSON(s))}return this}};function qd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ph(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return vr(r,a,t,o,l,c,0),a}function Ph(i,e,t,n,s){let r;if(s===cu(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Uc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Uc(a/n|0,i[a],i[a+1],r);return r&&Es(r,r.next)&&(br(r),r=r.next),r}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||Gt(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&iu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zd(i,n,s,r):Yd(i)){e.push(l.i,i.i,c.i),br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jd(Xi(i),e),vr(i,e,t,n,s,r,2)):a===2&&Kd(i,e,t,n,s,r):vr(Xi(i),e,t,n,s,r,1);break}}}function Yd(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Js(s,o,r,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),p=bl(f,g,e,t,n),I=bl(y,m,e,t,n),T=i.prevZ,E=i.nextZ;for(;T&&T.z>=p&&E&&E.z<=I;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Js(o,h,l,d,c,u,T.x,T.y)&&Gt(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=f&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Js(o,h,l,d,c,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Js(o,h,l,d,c,u,T.x,T.y)&&Gt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=I;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Js(o,h,l,d,c,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Es(n,s)&&Fh(n,t,t.next,s)&&yr(n,s)&&yr(s,n)&&(e.push(n.i,t.i,s.i),br(t),br(t.next),t=i=s),t=t.next}while(t!==i);return Xi(t)}function Kd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&au(a,o)){let l=Uh(a,o);a=Xi(a,a.next),l=Xi(l,l.next),vr(a,e,t,n,s,r,0),vr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ru(c))}s.sort(Qd);for(let r=0;r<s.length;r++)t=eu(s[r],t);return t}function Qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function eu(i,e){let t=tu(i,e);if(!t)return e;let n=Uh(t,i);return Xi(n,n.next),Xi(t,t.next)}function tu(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Es(i,t))return t;do{if(Es(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Dh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);yr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&nu(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function nu(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function iu(i,e,t,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,su(s)}function su(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ru(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Dh(i,e,t,n,s,r,a,o)}function au(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ou(i,e)&&(yr(i,e)&&yr(e,i)&&lu(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Es(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Es(i,e){return i.x===e.x&&i.y===e.y}function Fh(i,e,t,n){let s=ia(Gt(i,e,t)),r=ia(Gt(i,e,n)),a=ia(Gt(t,n,i)),o=ia(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&na(i,t,e)||r===0&&na(i,n,e)||a===0&&na(t,i,n)||o===0&&na(t,e,n))}function na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ia(i){return i>0?1:i<0?-1:0}function ou(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function lu(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uh(i,e){let t=Ml(i.i,i.x,i.y),n=Ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uc(i,e,t,n){let s=Ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cu(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sl=class{static triangulate(e,t,n=2){return qd(e,t,n)}},Gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nc(e),Oc(n,e);let a=e.length;t.forEach(Nc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Oc(n,t[l]);let o=Sl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Oc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $i=class i extends Rn{constructor(e=new Ei([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new En(s,3)),this.setAttribute("uv",new En(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,I=t.UVGenerator!==void 0?t.UVGenerator:hu,T,E=!1,R,C,N,W;p&&(T=p.getSpacedPoints(h),E=!0,u=!1,R=p.computeFrenetFrames(h,!1),C=new V,N=new V,W=new V),u||(m=0,f=0,g=0,y=0);let S=o.extractPoints(c),v=S.shape,U=S.holes;if(!Gi.isClockWise(v)){v=v.reverse();for(let H=0,_=U.length;H<_;H++){let L=U[H];Gi.isClockWise(L)&&(U[H]=L.reverse())}}function J(H){let L=10000000000000001e-36,X=H[0];for(let ee=1;ee<=H.length;ee++){let $=ee%H.length,ue=H[$],ae=ue.x-X.x,ge=ue.y-X.y,M=ae*ae+ge*ge,x=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(X.x),Math.abs(X.y)),D=L*x*x;if(M<=D){H.splice($,1),ee--;continue}X=ue}}J(v),U.forEach(J);let A=U.length,O=v;for(let H=0;H<A;H++){let _=U[H];v=v.concat(_)}function Q(H,_,L){return _||ft("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(_,L)}let ce=v.length;function j(H,_,L){let X,ee,$,ue=H.x-_.x,ae=H.y-_.y,ge=L.x-H.x,M=L.y-H.y,x=ue*ue+ae*ae,D=ue*M-ae*ge;if(Math.abs(D)>Number.EPSILON){let z=Math.sqrt(x),K=Math.sqrt(ge*ge+M*M),B=_.x-ae/z,ye=_.y+ue/z,he=L.x-M/K,Oe=L.y+ge/K,Fe=((he-B)*M-(Oe-ye)*ge)/(ue*M-ae*ge);X=B+ue*Fe-H.x,ee=ye+ae*Fe-H.y;let le=X*X+ee*ee;if(le<=2)return new Ae(X,ee);$=Math.sqrt(le/2)}else{let z=!1;ue>Number.EPSILON?ge>Number.EPSILON&&(z=!0):ue<-Number.EPSILON?ge<-Number.EPSILON&&(z=!0):Math.sign(ae)===Math.sign(M)&&(z=!0),z?(X=-ae,ee=ue,$=Math.sqrt(x)):(X=ue,ee=ae,$=Math.sqrt(x/2))}return new Ae(X/$,ee/$)}let ve=[];for(let H=0,_=O.length,L=_-1,X=H+1;H<_;H++,L++,X++)L===_&&(L=0),X===_&&(X=0),ve[H]=j(O[H],O[L],O[X]);let me=[],De,We=ve.concat();for(let H=0,_=A;H<_;H++){let L=U[H];De=[];for(let X=0,ee=L.length,$=ee-1,ue=X+1;X<ee;X++,$++,ue++)$===ee&&($=0),ue===ee&&(ue=0),De[X]=j(L[X],L[$],L[ue]);me.push(De),We=We.concat(De)}let Ye;if(m===0)Ye=Gi.triangulateShape(O,U);else{let H=[],_=[];for(let L=0;L<m;L++){let X=L/m,ee=f*Math.cos(X*Math.PI/2),$=g*Math.sin(X*Math.PI/2)+y;for(let ue=0,ae=O.length;ue<ae;ue++){let ge=Q(O[ue],ve[ue],$);He(ge.x,ge.y,-ee),X===0&&H.push(ge)}for(let ue=0,ae=A;ue<ae;ue++){let ge=U[ue];De=me[ue];let M=[];for(let x=0,D=ge.length;x<D;x++){let z=Q(ge[x],De[x],$);He(z.x,z.y,-ee),X===0&&M.push(z)}X===0&&_.push(M)}}Ye=Gi.triangulateShape(H,_)}let ht=Ye.length,ot=g+y;for(let H=0;H<ce;H++){let _=u?Q(v[H],We[H],ot):v[H];E?(N.copy(R.normals[0]).multiplyScalar(_.x),C.copy(R.binormals[0]).multiplyScalar(_.y),W.copy(T[0]).add(N).add(C),He(W.x,W.y,W.z)):He(_.x,_.y,0)}for(let H=1;H<=h;H++)for(let _=0;_<ce;_++){let L=u?Q(v[_],We[_],ot):v[_];E?(N.copy(R.normals[H]).multiplyScalar(L.x),C.copy(R.binormals[H]).multiplyScalar(L.y),W.copy(T[H]).add(N).add(C),He(W.x,W.y,W.z)):He(L.x,L.y,d/h*H)}for(let H=m-1;H>=0;H--){let _=H/m,L=f*Math.cos(_*Math.PI/2),X=g*Math.sin(_*Math.PI/2)+y;for(let ee=0,$=O.length;ee<$;ee++){let ue=Q(O[ee],ve[ee],X);He(ue.x,ue.y,d+L)}for(let ee=0,$=U.length;ee<$;ee++){let ue=U[ee];De=me[ee];for(let ae=0,ge=ue.length;ae<ge;ae++){let M=Q(ue[ae],De[ae],X);E?He(M.x,M.y+T[h-1].y,T[h-1].x+L):He(M.x,M.y,d+L)}}}ne(),re();function ne(){let H=s.length/3;if(u){let _=0,L=ce*_;for(let X=0;X<ht;X++){let ee=Ye[X];Pe(ee[2]+L,ee[1]+L,ee[0]+L)}_=h+m*2,L=ce*_;for(let X=0;X<ht;X++){let ee=Ye[X];Pe(ee[0]+L,ee[1]+L,ee[2]+L)}}else{for(let _=0;_<ht;_++){let L=Ye[_];Pe(L[2],L[1],L[0])}for(let _=0;_<ht;_++){let L=Ye[_];Pe(L[0]+ce*h,L[1]+ce*h,L[2]+ce*h)}}n.addGroup(H,s.length/3-H,0)}function re(){let H=s.length/3,_=0;Ce(O,_),_+=O.length;for(let L=0,X=U.length;L<X;L++){let ee=U[L];Ce(ee,_),_+=ee.length}n.addGroup(H,s.length/3-H,1)}function Ce(H,_){let L=H.length;for(;--L>=0;){let X=L,ee=L-1;ee<0&&(ee=H.length-1);for(let $=0,ue=h+m*2;$<ue;$++){let ae=ce*$,ge=ce*($+1),M=_+X+ae,x=_+ee+ae,D=_+ee+ge,z=_+X+ge;Ke(M,x,D,z)}}}function He(H,_,L){l.push(H),l.push(_),l.push(L)}function Pe(H,_,L){mt(H),mt(_),mt(L);let X=s.length/3,ee=I.generateTopUV(n,s,X-3,X-2,X-1);Xe(ee[0]),Xe(ee[1]),Xe(ee[2])}function Ke(H,_,L,X){mt(H),mt(_),mt(X),mt(_),mt(L),mt(X);let ee=s.length/3,$=I.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);Xe($[0]),Xe($[1]),Xe($[3]),Xe($[1]),Xe($[2]),Xe($[3])}function mt(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function Xe(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return du(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yl[s.type]().fromJSON(s)),new i(n,e.options)}},hu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-d),new Ae(u,1-g),new Ae(y,1-p)]:[new Ae(o,1-l),new Ae(h,1-d),new Ae(f,1-g),new Ae(m,1-p)]}};function du(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $n=class i extends Rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let I=p*u-a;for(let T=0;T<c;T++){let E=T*d-r;g.push(E,-I,0),y.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let I=0;I<o;I++){let T=I+c*p,E=I+c*(p+1),R=I+1+c*(p+1),C=I+1+c*p;f.push(T,E,C),f.push(E,R,C)}this.setIndex(f),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(y,3)),this.setAttribute("uv",new En(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Mr=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:r=e,o=2*t-n;break;case gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=e,l=2*n-t;break;case gl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,I=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,E=f*m-f*y;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+I*a[c+R]+T*a[l+R]+E*a[d+R];return r}},Aa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ea=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&uu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ha;var Ci=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Qs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Qs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="vector";var Da=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nh=new Da,Fa=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var fl=new At,Bc=new V,kc=new V,wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kc),t.updateMatrixWorld(),fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zc=new At,Zs=new V,pl=new V,Ll=class extends wl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zs),pl.copy(n.position),pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pl),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,n.coordinateSystem,n.reversedDepth)}},wr=class extends Ua{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Na=class extends or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oa=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xl="\\[\\]\\.:\\/",fu=new RegExp("["+Xl+"]","g"),$l="[^"+Xl+"]",pu="[^"+Xl.replace("\\.","")+"]",mu=/((?:WC+[\/:])*)/.source.replace("WC",$l),xu=/(WCOD+)?/.source.replace("WCOD",pu),gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),_u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),vu=new RegExp("^"+mu+xu+gu+_u+"$"),yu=["material","materials","bones","map"],Tl=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fu,"")}static parseTrackName(e){let t=vu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Tl;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ux=new Float32Array(1);function ql(i,e,t,n){let s=bu(n);switch(t){case Ol:return i*e;case Ka:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case Qa:return i*e*2/s.components*s.byteLength;case eo:return i*e*2/s.components*s.byteLength;case Bl:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case to:return i*e*4/s.components*s.byteLength;case Ar:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(e,8)/4;case no:case so:return Math.max(i,8)*Math.max(e,8)/2;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Lo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bu(i){switch(i){case Bn:case Dl:return{byteLength:1,components:1};case Rs:case Fl:case mi:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Ii:case Ya:case kn:return{byteLength:4,components:1};case Ul:case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function rd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Su(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ff=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ip=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Dp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Op=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$p=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,n0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:wu,alphahash_pars_fragment:Lu,alphamap_fragment:Tu,alphamap_pars_fragment:Au,alphatest_fragment:Eu,alphatest_pars_fragment:Cu,aomap_fragment:Ru,aomap_pars_fragment:Iu,batching_pars_vertex:Pu,batching_vertex:Du,begin_vertex:Fu,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:Gu,color_fragment:Hu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:$u,common:qu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:Ku,emissivemap_fragment:ju,emissivemap_pars_fragment:Qu,colorspace_fragment:ef,colorspace_pars_fragment:tf,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:gf,envmap_vertex:of,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:hf,fog_pars_fragment:df,gradientmap_pars_fragment:uf,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:xf,lights_toon_fragment:_f,lights_toon_pars_fragment:vf,lights_phong_fragment:yf,lights_phong_pars_fragment:bf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:wf,lights_fragment_maps:Lf,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Rf,map_fragment:If,map_pars_fragment:Pf,map_particle_fragment:Df,map_particle_pars_fragment:Ff,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:kf,morphtarget_pars_vertex:zf,morphtarget_vertex:Vf,normal_fragment_begin:Gf,normal_fragment_maps:Hf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:$f,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:Qf,premultiplied_alpha_fragment:ep,project_vertex:tp,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:dp,skinning_vertex:up,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:xp,tonemapping_pars_fragment:gp,transmission_fragment:_p,transmission_pars_fragment:vp,uv_pars_fragment:yp,uv_pars_vertex:bp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:wp,background_frag:Lp,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:Ep,cube_frag:Cp,depth_vert:Rp,depth_frag:Ip,distanceRGBA_vert:Pp,distanceRGBA_frag:Dp,equirect_vert:Fp,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:kp,meshlambert_vert:zp,meshlambert_frag:Vp,meshmatcap_vert:Gp,meshmatcap_frag:Hp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:$p,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Kp,points_vert:jp,points_frag:Qp,shadow_vert:e0,shadow_frag:t0,sprite_vert:n0,sprite_frag:i0},Ie={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Jn={basic:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:rn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:rn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:rn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:rn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:rn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:rn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:rn([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:rn([Ie.lights,Ie.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Jn.physical={uniforms:rn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Po={r:0,b:0,g:0},ji=new Cn,s0=new At;function r0(i,e,t,n,s,r,a){let o=new it(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function y(T){let E=!1,R=g(T);R===null?p(o,l):R&&R.isColor&&(p(R,1),E=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,E){let R=g(E);R&&(R.isCubeTexture||R.mapping===Lr)?(h===void 0&&(h=new Dt(new Xn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ki(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(E.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(ji)),h.material.toneMapped=bt.getTransfer(R.colorSpace)!==Pt,(d!==R||u!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Dt(new $n(2,2),new In({name:"BackgroundMaterial",uniforms:Ki(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=bt.getTransfer(R.colorSpace)!==Pt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,E){T.getRGB(Po,Hl(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,E,a)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:y,addToRenderList:m,dispose:I}}function a0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,U,q,J,A){let O=!1,Q=d(J,q,U);r!==Q&&(r=Q,c(r.object)),O=f(v,J,q,A),O&&g(v,J,q,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(v,U,q,J),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,U,q){let J=q.wireframe===!0,A=n[v.id];A===void 0&&(A={},n[v.id]=A);let O=A[U.id];O===void 0&&(O={},A[U.id]=O);let Q=O[J];return Q===void 0&&(Q=u(l()),O[J]=Q),Q}function u(v){let U=[],q=[],J=[];for(let A=0;A<t;A++)U[A]=0,q[A]=0,J[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:J,object:v,attributes:{},index:null}}function f(v,U,q,J){let A=r.attributes,O=U.attributes,Q=0,ce=q.getAttributes();for(let j in ce)if(ce[j].location>=0){let me=A[j],De=O[j];if(De===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(De=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(De=v.instanceColor)),me===void 0||me.attribute!==De||De&&me.data!==De.data)return!0;Q++}return r.attributesNum!==Q||r.index!==J}function g(v,U,q,J){let A={},O=U.attributes,Q=0,ce=q.getAttributes();for(let j in ce)if(ce[j].location>=0){let me=O[j];me===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let De={};De.attribute=me,me&&me.data&&(De.data=me.data),A[j]=De,Q++}r.attributes=A,r.attributesNum=Q,r.index=J}function y(){let v=r.newAttributes;for(let U=0,q=v.length;U<q;U++)v[U]=0}function m(v){p(v,0)}function p(v,U){let q=r.newAttributes,J=r.enabledAttributes,A=r.attributeDivisors;q[v]=1,J[v]===0&&(i.enableVertexAttribArray(v),J[v]=1),A[v]!==U&&(i.vertexAttribDivisor(v,U),A[v]=U)}function I(){let v=r.newAttributes,U=r.enabledAttributes;for(let q=0,J=U.length;q<J;q++)U[q]!==v[q]&&(i.disableVertexAttribArray(q),U[q]=0)}function T(v,U,q,J,A,O,Q){Q===!0?i.vertexAttribIPointer(v,U,q,A,O):i.vertexAttribPointer(v,U,q,J,A,O)}function E(v,U,q,J){y();let A=J.attributes,O=q.getAttributes(),Q=U.defaultAttributeValues;for(let ce in O){let j=O[ce];if(j.location>=0){let ve=A[ce];if(ve===void 0&&(ce==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),ce==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor)),ve!==void 0){let me=ve.normalized,De=ve.itemSize,We=e.get(ve);if(We===void 0)continue;let Ye=We.buffer,ht=We.type,ot=We.bytesPerElement,ne=ht===i.INT||ht===i.UNSIGNED_INT||ve.gpuType===Ya;if(ve.isInterleavedBufferAttribute){let re=ve.data,Ce=re.stride,He=ve.offset;if(re.isInstancedInterleavedBuffer){for(let Pe=0;Pe<j.locationSize;Pe++)p(j.location+Pe,re.meshPerAttribute);v.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)m(j.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let Pe=0;Pe<j.locationSize;Pe++)T(j.location+Pe,De/j.locationSize,ht,me,Ce*ot,(He+De/j.locationSize*Pe)*ot,ne)}else{if(ve.isInstancedBufferAttribute){for(let re=0;re<j.locationSize;re++)p(j.location+re,ve.meshPerAttribute);v.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let re=0;re<j.locationSize;re++)m(j.location+re);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let re=0;re<j.locationSize;re++)T(j.location+re,De/j.locationSize,ht,me,De*ot,De/j.locationSize*re*ot,ne)}}else if(Q!==void 0){let me=Q[ce];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(j.location,me);break;case 3:i.vertexAttrib3fv(j.location,me);break;case 4:i.vertexAttrib4fv(j.location,me);break;default:i.vertexAttrib1fv(j.location,me)}}}}I()}function R(){W();for(let v in n){let U=n[v];for(let q in U){let J=U[q];for(let A in J)h(J[A].object),delete J[A];delete U[q]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let U=n[v.id];for(let q in U){let J=U[q];for(let A in J)h(J[A].object),delete J[A];delete U[q]}delete n[v.id]}function N(v){for(let U in n){let q=n[U];if(q[v.id]===void 0)continue;let J=q[v.id];for(let A in J)h(J[A].object),delete J[A];delete q[v.id]}}function W(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:m,disableUnusedAttributes:I}}function o0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function l0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Pn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let W=N===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Bn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==kn&&!W)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:I,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:R,maxSamples:C}}function c0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let I=r?0:n,T=I*4,E=p.clippingState||null;l.value=E,E=h(g,u,T,f);for(let R=0;R!==T;++R)E[R]=t[R];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,I=u.matrixWorldInverse;o.getNormalMatrix(I),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,E=f;T!==y;++T,E+=4)a.copy(d[T]).applyMatrix4(I,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function h0(i){let e=new WeakMap;function t(a,o){return o===Cs?a.mapping=Zi:o===$a&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cs||o===$a)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Pi=4,Oh=[.125,.215,.35,.446,.526,.582],es=20,d0=512,Ir=new Na,Bh=new it,Yl=null,Zl=0,Jl=0,Kl=!1,u0=new V,Di=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=u0}=r;Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Zl,Jl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:mi,format:Pn,colorSpace:oi,depthBuffer:!1},s=kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=f0(r)),this._blurMaterial=m0(r,e,t)}return s}_compileMaterial(e){let t=new Dt(new Rn,e);this._renderer.compile(t,Ir)}_sceneToCubeUV(e,t,n,s,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Bh),d.toneMapping=pi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new Xn,new On({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,I=e.background;I?I.isColor&&(m.color.copy(I),e.background=null,p=!0):(m.color.copy(Bh),p=!0);for(let T=0;T<6;T++){let E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;Fs(s,E*R,T>2?R:0,R,R),d.setRenderTarget(s),p&&d.render(y,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zi||e.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Fs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ir)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let I=3*Math.max(this._cubeSize,16),T=4*this._cubeSize;this._ggxMaterial=p0(this._lodMax,I,T)}let a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=.05+c*.95,f=d*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Pi?n-g+Pi:0),p=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Fs(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Ir),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Fs(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,Ir)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ft("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):es;m>es&&tt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],I=0;for(let N=0;N<es;++N){let W=N/y,S=Math.exp(-W*W/2);p.push(S),N===0?I+=S:N<m&&(I+=2*S)}for(let N=0;N<p.length;N++)p[N]=p[N]/I;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:T}=this;u.dTheta.value=g,u.mipInt.value=T-n;let E=this._sizeLods[s],R=3*E*(s>T-Pi?s-T+Pi:0),C=4*(this._cubeSize-E);Fs(t,R,C,3*E,2*E),l.setRenderTarget(t),l.render(d,Ir)}};function f0(i){let e=[],t=[],n=[],s=i,r=i-Pi+1+Oh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Pi?l=Oh[a-i+Pi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,I=new Float32Array(y*g*f),T=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let C=0;C<f;C++){let N=C%3*2/3-1,W=C>2?0:-1,S=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];I.set(S,y*g*C),T.set(u,m*g*C);let v=[C,C,C,C,C,C];E.set(v,p*g*C)}let R=new Rn;R.setAttribute("position",new xn(I,y)),R.setAttribute("uv",new xn(T,m)),R.setAttribute("faceIndex",new xn(E,p)),n.push(new Dt(R,null)),s>Pi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function kh(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function p0(i,e,t){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:d0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function m0(i,e,t){let n=new Float32Array(es),s=new V(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function zh(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Vh(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Fo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Cs||l===$a,h=l===Zi||l===Ji;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Di(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Di(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function g0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let I=f.array;y=f.version;for(let T=0,E=I.length;T<E;T+=3){let R=I[T+0],C=I[T+1],N=I[T+2];u.push(R,C,C,N,N,R)}}else if(g!==void 0){let I=g.array;y=g.version;for(let T=0,E=I.length/3-1;T<E;T+=3){let R=T+0,C=T+1,N=T+2;u.push(R,C,C,N,N,R)}}else return;let m=new(Vl(u)?ar:rr)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function v0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,y,0,g);let p=0;for(let I=0;I<g;I++)p+=f[I]*y[I];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function y0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function b0(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let E=o.attributes.position.count*T,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*R*4*d),N=new ir(C,E,R,d);N.type=kn,N.needsUpdate=!0;let W=T*4;for(let v=0;v<d;v++){let U=m[v],q=p[v],J=I[v],A=E*R*4*v;for(let O=0;O<U.count;O++){let Q=O*W;f===!0&&(s.fromBufferAttribute(U,O),C[A+Q+0]=s.x,C[A+Q+1]=s.y,C[A+Q+2]=s.z,C[A+Q+3]=0),g===!0&&(s.fromBufferAttribute(q,O),C[A+Q+4]=s.x,C[A+Q+5]=s.y,C[A+Q+6]=s.z,C[A+Q+7]=0),y===!0&&(s.fromBufferAttribute(J,O),C[A+Q+8]=s.x,C[A+Q+9]=s.y,C[A+Q+10]=s.z,C[A+Q+11]=J.itemSize===4?s.w:1)}}u={count:d,texture:N,size:new Ae(E,R)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function M0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ad=new cn,Gh=new ur(1,1),od=new ir,ld=new pa,cd=new lr,Hh=[],Wh=[],Xh=new Float32Array(16),$h=new Float32Array(9),qh=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function A0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Jt(t,n)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Jt(t,n)}}function C0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Jt(t,n)}}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function F0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=kl,r=Gh):r=ad,t.setTexture2D(e||r,s)}function k0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ld,s)}function z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cd,s)}function V0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||od,s)}function G0(i){switch(i){case 5126:return S0;case 35664:return w0;case 35665:return L0;case 35666:return T0;case 35674:return A0;case 35675:return E0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return D0;case 5125:return F0;case 36294:return U0;case 36295:return N0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return V0}}function H0(i,e){i.uniform1fv(this.addr,e)}function W0(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function X0(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function $0(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function q0(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Y0(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Z0(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J0(i,e){i.uniform1iv(this.addr,e)}function K0(i,e){i.uniform2iv(this.addr,e)}function j0(i,e){i.uniform3iv(this.addr,e)}function Q0(i,e){i.uniform4iv(this.addr,e)}function em(i,e){i.uniform1uiv(this.addr,e)}function tm(i,e){i.uniform2uiv(this.addr,e)}function nm(i,e){i.uniform3uiv(this.addr,e)}function im(i,e){i.uniform4uiv(this.addr,e)}function sm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ad,r[a])}function rm(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ld,r[a])}function am(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cd,r[a])}function om(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||od,r[a])}function lm(i){switch(i){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return $0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return em;case 36294:return tm;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}var Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G0(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lm(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Yh(i,e){i.seq.push(e),i.map[e.id]=e}function cm(i,e,t){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),a=jl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(t,c===void 0?new Ql(o,i,e):new ec(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new tc(o),Yh(t,d)),t=d}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);cm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hm=37297,dm=0;function um(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jh=new rt;function fm(i){bt._getMatrix(Jh,bt.workingColorSpace,i);let e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(e),o)}else return r}function pm(i,e){let t=fm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mm(i,e){let t;switch(e){case hh:t="Linear";break;case dh:t="Reinhard";break;case uh:t="Cineon";break;case fh:t="ACESFilmic";break;case mh:t="AgX";break;case xh:t="Neutral";break;case ph:t="Custom";break;default:tt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new V;function xm(){bt.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function _m(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(ym,Mm)}var bm=new Map;function Mm(i,e){let t=at[e];if(t===void 0){let n=bm.get(e);if(n!==void 0)t=at[n],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(Sm,wm)}function wm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Tm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Am(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ji&&(e="ENVMAP_MODE_REFRACTION"),e}function Em(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xa:e="ENVMAP_BLENDING_MULTIPLY";break;case lh:e="ENVMAP_BLENDING_MIX";break;case ch:e="ENVMAP_BLENDING_ADD";break}return e}function Cm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Lm(t),c=Tm(t),h=Am(t),d=Em(t),u=Cm(t),f=gm(t),g=_m(r),y=s.createProgram(),m,p,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?at.tonemapping_pars_fragment:"",t.toneMapping!==pi?mm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,pm("linearToOutputTexel",t.outputColorSpace),xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=nc(a),a=jh(a,t),a=Qh(a,t),o=nc(o),o=jh(o,t),o=Qh(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=I+m+a,E=I+p+o,R=Zh(s,s.VERTEX_SHADER,T),C=Zh(s,s.FRAGMENT_SHADER,E);s.attachShader(y,R),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(U){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(y)||"",J=s.getShaderInfoLog(R)||"",A=s.getShaderInfoLog(C)||"",O=q.trim(),Q=J.trim(),ce=A.trim(),j=!0,ve=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,R,C);else{let me=Kh(s,R,"vertex"),De=Kh(s,C,"fragment");ft("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+me+`
`+De)}else O!==""?tt("WebGLProgram: Program Info Log:",O):(Q===""||ce==="")&&(ve=!1);ve&&(U.diagnostics={runnable:j,programLog:O,vertexShader:{log:Q,prefix:m},fragmentShader:{log:ce,prefix:p}})}s.deleteShader(R),s.deleteShader(C),W=new Us(s,y),S=vm(s,y)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,hm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=C,this}var Im=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sc(e),t.set(e,n)),n}},sc=class{constructor(e){this.id=Im++,this.code=e,this.usedTimes=0}};function Pm(i,e,t,n,s,r,a){let o=new sr,l=new ic,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,U,q,J){let A=q.fog,O=J.geometry,Q=S.isMeshStandardMaterial?q.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||Q),j=ce&&ce.mapping===Lr?ce.image.height:null,ve=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&tt("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let me=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,De=me!==void 0?me.length:0,We=0;O.morphAttributes.position!==void 0&&(We=1),O.morphAttributes.normal!==void 0&&(We=2),O.morphAttributes.color!==void 0&&(We=3);let Ye,ht,ot,ne;if(ve){let St=Jn[ve];Ye=St.vertexShader,ht=St.fragmentShader}else Ye=S.vertexShader,ht=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),ne=l.getFragmentShaderID(S);let re=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),He=J.isInstancedMesh===!0,Pe=J.isBatchedMesh===!0,Ke=!!S.map,mt=!!S.matcap,Xe=!!ce,H=!!S.aoMap,_=!!S.lightMap,L=!!S.bumpMap,X=!!S.normalMap,ee=!!S.displacementMap,$=!!S.emissiveMap,ue=!!S.metalnessMap,ae=!!S.roughnessMap,ge=S.anisotropy>0,M=S.clearcoat>0,x=S.dispersion>0,D=S.iridescence>0,z=S.sheen>0,K=S.transmission>0,B=ge&&!!S.anisotropyMap,ye=M&&!!S.clearcoatMap,he=M&&!!S.clearcoatNormalMap,Oe=M&&!!S.clearcoatRoughnessMap,Fe=D&&!!S.iridescenceMap,le=D&&!!S.iridescenceThicknessMap,te=z&&!!S.sheenColorMap,Te=z&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,Re=!!S.specularColorMap,Ze=!!S.specularIntensityMap,F=K&&!!S.transmissionMap,we=K&&!!S.thicknessMap,Me=!!S.gradientMap,Le=!!S.alphaMap,pe=S.alphaTest>0,se=!!S.alphaHash,Ve=!!S.extensions,et=pi;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(et=i.toneMapping);let wt={shaderID:ve,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:ht,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:ne,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&J._colorsTexture!==null,instancing:He,instancingColor:He&&J.instanceColor!==null,instancingMorph:He&&J.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:oi,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:mt,envMap:Xe,envMapMode:Xe&&ce.mapping,envMapCubeUVHeight:j,aoMap:H,lightMap:_,bumpMap:L,normalMap:X,displacementMap:u&&ee,emissiveMap:$,normalMapObjectSpace:X&&S.normalMapType===yh,normalMapTangentSpace:X&&S.normalMapType===Io,metalnessMap:ue,roughnessMap:ae,anisotropy:ge,anisotropyMap:B,clearcoat:M,clearcoatMap:ye,clearcoatNormalMap:he,clearcoatRoughnessMap:Oe,dispersion:x,iridescence:D,iridescenceMap:Fe,iridescenceThicknessMap:le,sheen:z,sheenColorMap:te,sheenRoughnessMap:Te,specularMap:Ne,specularColorMap:Re,specularIntensityMap:Ze,transmission:K,transmissionMap:F,thicknessMap:we,gradientMap:Me,opaque:S.transparent===!1&&S.blending===Hi&&S.alphaToCoverage===!1,alphaMap:Le,alphaTest:pe,alphaHash:se,combine:S.combine,mapUv:Ke&&y(S.map.channel),aoMapUv:H&&y(S.aoMap.channel),lightMapUv:_&&y(S.lightMap.channel),bumpMapUv:L&&y(S.bumpMap.channel),normalMapUv:X&&y(S.normalMap.channel),displacementMapUv:ee&&y(S.displacementMap.channel),emissiveMapUv:$&&y(S.emissiveMap.channel),metalnessMapUv:ue&&y(S.metalnessMap.channel),roughnessMapUv:ae&&y(S.roughnessMap.channel),anisotropyMapUv:B&&y(S.anisotropyMap.channel),clearcoatMapUv:ye&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:te&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&y(S.sheenRoughnessMap.channel),specularMapUv:Ne&&y(S.specularMap.channel),specularColorMapUv:Re&&y(S.specularColorMap.channel),specularIntensityMapUv:Ze&&y(S.specularIntensityMap.channel),transmissionMapUv:F&&y(S.transmissionMap.channel),thicknessMapUv:we&&y(S.thicknessMap.channel),alphaMapUv:Le&&y(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(X||ge),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!O.attributes.uv&&(Ke||Le),fog:!!A,useFog:S.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:J.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:We,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&bt.getTransfer(S.map.colorSpace)===Pt,decodeVideoTextureEmissive:$&&S.emissiveMap.isVideoTexture===!0&&bt.getTransfer(S.emissiveMap.colorSpace)===Pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)v.push(U),v.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(I(v,S),T(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function I(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){let v=g[S.type],U;if(v){let q=Jn[v];U=Ih.clone(q.uniforms)}else U=S.uniforms;return U}function R(S,v){let U;for(let q=0,J=h.length;q<J;q++){let A=h[q];if(A.cacheKey===v){U=A,++U.usedTimes;break}}return U===void 0&&(U=new Rm(i,v,S,r),h.push(U)),U}function C(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function N(S){l.remove(S)}function W(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:R,releaseProgram:C,releaseShaderCache:N,programs:h,dispose:W}}function Dm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,f,g,y,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,u,f,g,y,m){let p=a(d,u,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,y,m){let p=a(d,u,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Fm),n.length>1&&n.sort(u||nd),s.length>1&&s.sort(u||nd)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Um(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new it};break;case"SpotLight":t={position:new V,direction:new V,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bm=0;function km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zm(i){let e=new Nm,t=Om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new At,a=new At;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,I=0,T=0,E=0,R=0,C=0,N=0;c.sort(km);for(let S=0,v=c.length;S<v;S++){let U=c[S],q=U.color,J=U.intensity,A=U.distance,O=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=q.r*J,d+=q.g*J,u+=q.b*J;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],J);N++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ce=U.shadow,j=t.get(U);j.shadowIntensity=ce.intensity,j.shadowBias=ce.bias,j.shadowNormalBias=ce.normalBias,j.shadowRadius=ce.radius,j.shadowMapSize=ce.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=U.shadow.matrix,I++}n.directional[f]=Q,f++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(q).multiplyScalar(J),Q.distance=A,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[y]=Q;let ce=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,ce.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[y]=ce.matrix,U.castShadow){let j=t.get(U);j.shadowIntensity=ce.intensity,j.shadowBias=ce.bias,j.shadowNormalBias=ce.normalBias,j.shadowRadius=ce.radius,j.shadowMapSize=ce.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=O,E++}y++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(q).multiplyScalar(J),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Q,m++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let ce=U.shadow,j=t.get(U);j.shadowIntensity=ce.intensity,j.shadowBias=ce.bias,j.shadowNormalBias=ce.normalBias,j.shadowRadius=ce.radius,j.shadowMapSize=ce.mapSize,j.shadowCameraNear=ce.camera.near,j.shadowCameraFar=ce.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(J),Q.groundColor.copy(U.groundColor).multiplyScalar(J),n.hemi[p]=Q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let W=n.hash;(W.directionalLength!==f||W.pointLength!==g||W.spotLength!==y||W.rectAreaLength!==m||W.hemiLength!==p||W.numDirectionalShadows!==I||W.numPointShadows!==T||W.numSpotShadows!==E||W.numSpotMaps!==R||W.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=N,W.directionalLength=f,W.pointLength=g,W.spotLength=y,W.rectAreaLength=m,W.hemiLength=p,W.numDirectionalShadows=I,W.numPointShadows=T,W.numSpotShadows=E,W.numSpotMaps=R,W.numLightProbes=N,n.version=Bm++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,I=c.length;p<I;p++){let T=c[p];if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(T.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let E=n.hemi[y];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function sd(i){let e=new zm(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Vm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sd(i),e.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wm(i,e,t){let n=new Ts,s=new Ae,r=new Ae,a=new It,o=new wa({depthPacking:vh}),l=new La,c={},h=t.maxTextureSize,d={[ai]:tn,[tn]:ai,[_n]:_n},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Gm,fragmentShader:Hm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let p=this.type;this.render=function(C,N,W){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Yn),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let J=p!==qn&&this.type===qn,A=p===qn&&this.type!==qn;for(let O=0,Q=C.length;O<Q;O++){let ce=C[O],j=ce.shadow;if(j===void 0){tt("WebGLShadowMap:",ce,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ve=j.getFrameExtents();if(s.multiply(ve),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ve.x),s.x=r.x*ve.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ve.y),s.y=r.y*ve.y,j.mapSize.y=r.y)),j.map===null||J===!0||A===!0){let De=this.type!==qn?{minFilter:gn,magFilter:gn}:{};j.map!==null&&j.map.dispose(),j.map=new wn(s.x,s.y,De),j.map.texture.name=ce.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let me=j.getViewportCount();for(let De=0;De<me;De++){let We=j.getViewport(De);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),q.viewport(a),j.updateMatrices(ce,De),n=j.getFrustum(),E(N,W,j.camera,ce,this.type)}j.isPointLightShadow!==!0&&this.type===qn&&I(j,W),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,U)};function I(C,N){let W=e.update(y);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new wn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(N,null,W,u,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(N,null,W,f,y,null)}function T(C,N,W,S){let v=null,U=W.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)v=U;else if(v=W.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let q=v.uuid,J=N.uuid,A=c[q];A===void 0&&(A={},c[q]=A);let O=A[J];O===void 0&&(O=v.clone(),A[J]=O,N.addEventListener("dispose",R)),v=O}if(v.visible=N.visible,v.wireframe=N.wireframe,S===qn?v.side=N.shadowSide!==null?N.shadowSide:N.side:v.side=N.shadowSide!==null?N.shadowSide:d[N.side],v.alphaMap=N.alphaMap,v.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,v.map=N.map,v.clipShadows=N.clipShadows,v.clippingPlanes=N.clippingPlanes,v.clipIntersection=N.clipIntersection,v.displacementMap=N.displacementMap,v.displacementScale=N.displacementScale,v.displacementBias=N.displacementBias,v.wireframeLinewidth=N.wireframeLinewidth,v.linewidth=N.linewidth,W.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=W}return v}function E(C,N,W,S,v){if(C.visible===!1)return;if(C.layers.test(N.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===qn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld);let J=e.update(C),A=C.material;if(Array.isArray(A)){let O=J.groups;for(let Q=0,ce=O.length;Q<ce;Q++){let j=O[Q],ve=A[j.materialIndex];if(ve&&ve.visible){let me=T(C,ve,S,v);C.onBeforeShadow(i,C,N,W,J,me,j),i.renderBufferDirect(W,null,J,me,C,j),C.onAfterShadow(i,C,N,W,J,me,j)}}}else if(A.visible){let O=T(C,A,S,v);C.onBeforeShadow(i,C,N,W,J,O,null),i.renderBufferDirect(W,null,J,O,C,null),C.onAfterShadow(i,C,N,W,J,O,null)}}let q=C.children;for(let J=0,A=q.length;J<A;J++)E(q[J],N,W,S,v)}function R(C){C.target.removeEventListener("dispose",R);for(let W in c){let S=c[W],v=C.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Xm={[Ba]:ka,[za]:Ha,[Va]:Wa,[Wi]:Ga,[ka]:Ba,[Ha]:za,[Wa]:Va,[Ga]:Wi};function $m(i,e){function t(){let F=!1,we=new It,Me=null,Le=new It(0,0,0,0);return{setMask:function(pe){Me!==pe&&!F&&(i.colorMask(pe,pe,pe,pe),Me=pe)},setLocked:function(pe){F=pe},setClear:function(pe,se,Ve,et,wt){wt===!0&&(pe*=et,se*=et,Ve*=et),we.set(pe,se,Ve,et),Le.equals(we)===!1&&(i.clearColor(pe,se,Ve,et),Le.copy(we))},reset:function(){F=!1,Me=null,Le.set(-1,0,0,0)}}}function n(){let F=!1,we=!1,Me=null,Le=null,pe=null;return{setReversed:function(se){if(we!==se){let Ve=e.get("EXT_clip_control");se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),we=se;let et=pe;pe=null,this.setClear(et)}},getReversed:function(){return we},setTest:function(se){se?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(se){Me!==se&&!F&&(i.depthMask(se),Me=se)},setFunc:function(se){if(we&&(se=Xm[se]),Le!==se){switch(se){case Ba:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=se}},setLocked:function(se){F=se},setClear:function(se){pe!==se&&(we&&(se=1-se),i.clearDepth(se),pe=se)},reset:function(){F=!1,Me=null,Le=null,pe=null,we=!1}}}function s(){let F=!1,we=null,Me=null,Le=null,pe=null,se=null,Ve=null,et=null,wt=null;return{setTest:function(St){F||(St?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(St){we!==St&&!F&&(i.stencilMask(St),we=St)},setFunc:function(St,vn,dn){(Me!==St||Le!==vn||pe!==dn)&&(i.stencilFunc(St,vn,dn),Me=St,Le=vn,pe=dn)},setOp:function(St,vn,dn){(se!==St||Ve!==vn||et!==dn)&&(i.stencilOp(St,vn,dn),se=St,Ve=vn,et=dn)},setLocked:function(St){F=St},setClear:function(St){wt!==St&&(i.clearStencil(St),wt=St)},reset:function(){F=!1,we=null,Me=null,Le=null,pe=null,se=null,Ve=null,et=null,wt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,I=null,T=null,E=null,R=null,C=null,N=new it(0,0,0),W=0,S=!1,v=null,U=null,q=null,J=null,A=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ce=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=ce>=1):j.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=ce>=2);let ve=null,me={},De=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),Ye=new It().fromArray(De),ht=new It().fromArray(We);function ot(F,we,Me,Le){let pe=new Uint8Array(4),se=i.createTexture();i.bindTexture(F,se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Me;Ve++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(we+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return se}let ne={};ne[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Wi),L(!1),X(Al),re(i.CULL_FACE),H(Yn);function re(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ce(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function He(F,we){return d[F]!==we?(i.bindFramebuffer(F,we),d[F]=we,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Pe(F,we){let Me=f,Le=!1;if(F){Me=u.get(we),Me===void 0&&(Me=[],u.set(we,Me));let pe=F.textures;if(Me.length!==pe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ve=pe.length;se<Ve;se++)Me[se]=i.COLOR_ATTACHMENT0+se;Me.length=pe.length,Le=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Me)}function Ke(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let mt={[Ti]:i.FUNC_ADD,[Xc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};mt[qc]=i.MIN,mt[Yc]=i.MAX;let Xe={[Zc]:i.ZERO,[Jc]:i.ONE,[Kc]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[jc]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[eh]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,we,Me,Le,pe,se,Ve,et,wt,St){if(F===Yn){y===!0&&(Ce(i.BLEND),y=!1);return}if(y===!1&&(re(i.BLEND),y=!0),F!==Wc){if(F!==m||St!==S){if((p!==Ti||E!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,E=Ti),St)switch(F){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",F);break}else switch(F){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rl:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",F);break}I=null,T=null,R=null,C=null,N.set(0,0,0),W=0,m=F,S=St}return}pe=pe||we,se=se||Me,Ve=Ve||Le,(we!==p||pe!==E)&&(i.blendEquationSeparate(mt[we],mt[pe]),p=we,E=pe),(Me!==I||Le!==T||se!==R||Ve!==C)&&(i.blendFuncSeparate(Xe[Me],Xe[Le],Xe[se],Xe[Ve]),I=Me,T=Le,R=se,C=Ve),(et.equals(N)===!1||wt!==W)&&(i.blendColor(et.r,et.g,et.b,wt),N.copy(et),W=wt),m=F,S=!1}function _(F,we){F.side===_n?Ce(i.CULL_FACE):re(i.CULL_FACE);let Me=F.side===tn;we&&(Me=!Me),L(Me),F.blending===Hi&&F.transparent===!1?H(Yn):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Le=F.stencilWrite;o.setTest(Le),Le&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function X(F){F!==Vc?(re(i.CULL_FACE),F!==U&&(F===Al?i.cullFace(i.BACK):F===Gc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),U=F}function ee(F){F!==q&&(Q&&i.lineWidth(F),q=F)}function $(F,we,Me){F?(re(i.POLYGON_OFFSET_FILL),(J!==we||A!==Me)&&(i.polygonOffset(we,Me),J=we,A=Me)):Ce(i.POLYGON_OFFSET_FILL)}function ue(F){F?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function ae(F){F===void 0&&(F=i.TEXTURE0+O-1),ve!==F&&(i.activeTexture(F),ve=F)}function ge(F,we,Me){Me===void 0&&(ve===null?Me=i.TEXTURE0+O-1:Me=ve);let Le=me[Me];Le===void 0&&(Le={type:void 0,texture:void 0},me[Me]=Le),(Le.type!==F||Le.texture!==we)&&(ve!==Me&&(i.activeTexture(Me),ve=Me),i.bindTexture(F,we||ne[F]),Le.type=F,Le.texture=we)}function M(){let F=me[ve];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function z(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function K(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function he(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Oe(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Fe(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function le(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function te(F){Ye.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ye.copy(F))}function Te(F){ht.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ht.copy(F))}function Ne(F,we){let Me=c.get(we);Me===void 0&&(Me=new WeakMap,c.set(we,Me));let Le=Me.get(F);Le===void 0&&(Le=i.getUniformBlockIndex(we,F.name),Me.set(F,Le))}function Re(F,we){let Le=c.get(we).get(F);l.get(we)!==Le&&(i.uniformBlockBinding(we,Le,F.__bindingPointIndex),l.set(we,Le))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ve=null,me={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,I=null,T=null,E=null,R=null,C=null,N=new it(0,0,0),W=0,S=!1,v=null,U=null,q=null,J=null,A=null,Ye.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ce,bindFramebuffer:He,drawBuffers:Pe,useProgram:Ke,setBlending:H,setMaterial:_,setFlipSided:L,setCullFace:X,setLineWidth:ee,setPolygonOffset:$,setScissorTest:ue,activeTexture:ae,bindTexture:ge,unbindTexture:M,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:Fe,texImage3D:le,updateUBOMapping:Ne,uniformBlockBinding:Re,texStorage2D:he,texStorage3D:Oe,texSubImage2D:z,texSubImage3D:K,compressedTexSubImage2D:B,compressedTexSubImage3D:ye,scissor:te,viewport:Te,reset:Ze}}function qm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return f?new OffscreenCanvas(M,x):nr("canvas")}function y(M,x,D){let z=1,K=ge(M);if((K.width>D||K.height>D)&&(z=D/Math.max(K.width,K.height)),z<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let B=Math.floor(z*K.width),ye=Math.floor(z*K.height);d===void 0&&(d=g(B,ye));let he=x?g(B,ye):d;return he.width=B,he.height=ye,he.getContext("2d").drawImage(M,0,0,B,ye),tt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+B+"x"+ye+")."),he}else return"data"in M&&tt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),M;return M}function m(M){return M.generateMipmaps}function p(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,x,D,z,K=!1){if(M!==null){if(i[M]!==void 0)return i[M];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let B=x;if(x===i.RED&&(D===i.FLOAT&&(B=i.R32F),D===i.HALF_FLOAT&&(B=i.R16F),D===i.UNSIGNED_BYTE&&(B=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.R8UI),D===i.UNSIGNED_SHORT&&(B=i.R16UI),D===i.UNSIGNED_INT&&(B=i.R32UI),D===i.BYTE&&(B=i.R8I),D===i.SHORT&&(B=i.R16I),D===i.INT&&(B=i.R32I)),x===i.RG&&(D===i.FLOAT&&(B=i.RG32F),D===i.HALF_FLOAT&&(B=i.RG16F),D===i.UNSIGNED_BYTE&&(B=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RG8UI),D===i.UNSIGNED_SHORT&&(B=i.RG16UI),D===i.UNSIGNED_INT&&(B=i.RG32UI),D===i.BYTE&&(B=i.RG8I),D===i.SHORT&&(B=i.RG16I),D===i.INT&&(B=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RGB8UI),D===i.UNSIGNED_SHORT&&(B=i.RGB16UI),D===i.UNSIGNED_INT&&(B=i.RGB32UI),D===i.BYTE&&(B=i.RGB8I),D===i.SHORT&&(B=i.RGB16I),D===i.INT&&(B=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),D===i.UNSIGNED_INT&&(B=i.RGBA32UI),D===i.BYTE&&(B=i.RGBA8I),D===i.SHORT&&(B=i.RGBA16I),D===i.INT&&(B=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),x===i.RGBA){let ye=K?er:bt.getTransfer(z);D===i.FLOAT&&(B=i.RGBA32F),D===i.HALF_FLOAT&&(B=i.RGBA16F),D===i.UNSIGNED_BYTE&&(B=ye===Pt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function E(M,x){let D;return M?x===null||x===Ii||x===Is?D=i.DEPTH24_STENCIL8:x===kn?D=i.DEPTH32F_STENCIL8:x===Rs&&(D=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ii||x===Is?D=i.DEPTH_COMPONENT24:x===kn?D=i.DEPTH_COMPONENT32F:x===Rs&&(D=i.DEPTH_COMPONENT16),D}function R(M,x){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==gn&&M.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function C(M){let x=M.target;x.removeEventListener("dispose",C),W(x),x.isVideoTexture&&h.delete(x)}function N(M){let x=M.target;x.removeEventListener("dispose",N),v(x)}function W(M){let x=n.get(M);if(x.__webglInit===void 0)return;let D=M.source,z=u.get(D);if(z){let K=z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(M),Object.keys(z).length===0&&u.delete(D)}n.remove(M)}function S(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let D=M.source,z=u.get(D);delete z[x.__cacheKey],a.memory.textures--}function v(M){let x=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let K=0;K<x.__webglFramebuffer[z].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[z][K]);else i.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)i.deleteFramebuffer(x.__webglFramebuffer[z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=M.textures;for(let z=0,K=D.length;z<K;z++){let B=n.get(D[z]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(D[z])}n.remove(M)}let U=0;function q(){U=0}function J(){let M=U;return M>=s.maxTextures&&tt("WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),U+=1,M}function A(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function O(M,x){let D=n.get(M);if(M.isVideoTexture&&ue(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&D.__version!==M.version){let z=M.image;if(z===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(D,M,x);return}}else M.isExternalTexture&&(D.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function Q(M,x){let D=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){ne(D,M,x);return}else M.isExternalTexture&&(D.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function ce(M,x){let D=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){ne(D,M,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function j(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){re(D,M,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let ve={[la]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},me={[gn]:i.NEAREST,[gh]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},De={[bh]:i.NEVER,[Ah]:i.ALWAYS,[Mh]:i.LESS,[kl]:i.LEQUAL,[Sh]:i.EQUAL,[Th]:i.GEQUAL,[wh]:i.GREATER,[Lh]:i.NOTEQUAL};function We(M,x){if(x.type===kn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===qa||x.magFilter===Tr||x.magFilter===Zn||x.minFilter===ln||x.minFilter===qa||x.minFilter===Tr||x.minFilter===Zn)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ve[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ve[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ve[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,me[x.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,me[x.minFilter]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,De[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gn||x.minFilter!==Tr&&x.minFilter!==Zn||x.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ye(M,x){let D=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",C));let z=x.source,K=u.get(z);K===void 0&&(K={},u.set(z,K));let B=A(x);if(B!==M.__cacheKey){K[B]===void 0&&(K[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[B].usedTimes++;let ye=K[M.__cacheKey];ye!==void 0&&(K[M.__cacheKey].usedTimes--,ye.usedTimes===0&&S(x)),M.__cacheKey=B,M.__webglTexture=K[B].texture}return D}function ht(M,x,D){return Math.floor(Math.floor(M/D)/x)}function ot(M,x,D,z){let B=M.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,z,x.data);else{B.sort((le,te)=>le.start-te.start);let ye=0;for(let le=1;le<B.length;le++){let te=B[ye],Te=B[le],Ne=te.start+te.count,Re=ht(Te.start,x.width,4),Ze=ht(te.start,x.width,4);Te.start<=Ne+1&&Re===Ze&&ht(Te.start+Te.count-1,x.width,4)===Re?te.count=Math.max(te.count,Te.start+Te.count-te.start):(++ye,B[ye]=Te)}B.length=ye+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let le=0,te=B.length;le<te;le++){let Te=B[le],Ne=Math.floor(Te.start/4),Re=Math.ceil(Te.count/4),Ze=Ne%x.width,F=Math.floor(Ne/x.width),we=Re,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ze,F,we,Me,D,z,x.data)}M.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ne(M,x,D){let z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=i.TEXTURE_3D);let K=Ye(M,x),B=x.source;t.bindTexture(z,M.__webglTexture,i.TEXTURE0+D);let ye=n.get(B);if(B.version!==ye.__version||K===!0){t.activeTexture(i.TEXTURE0+D);let he=bt.getPrimaries(bt.workingColorSpace),Oe=x.colorSpace===xi?null:bt.getPrimaries(x.colorSpace),Fe=x.colorSpace===xi||he===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let le=y(x.image,!1,s.maxTextureSize);le=ae(x,le);let te=r.convert(x.format,x.colorSpace),Te=r.convert(x.type),Ne=T(x.internalFormat,te,Te,x.colorSpace,x.isVideoTexture);We(z,x);let Re,Ze=x.mipmaps,F=x.isVideoTexture!==!0,we=ye.__version===void 0||K===!0,Me=B.dataReady,Le=R(x,le);if(x.isDepthTexture)Ne=E(x.format===Ps,x.type),we&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ne,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ne,le.width,le.height,0,te,Te,null));else if(x.isDataTexture)if(Ze.length>0){F&&we&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,Ze[0].width,Ze[0].height);for(let pe=0,se=Ze.length;pe<se;pe++)Re=Ze[pe],F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Re.width,Re.height,te,Te,Re.data):t.texImage2D(i.TEXTURE_2D,pe,Ne,Re.width,Re.height,0,te,Te,Re.data);x.generateMipmaps=!1}else F?(we&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,le.width,le.height),Me&&ot(x,le,te,Te)):t.texImage2D(i.TEXTURE_2D,0,Ne,le.width,le.height,0,te,Te,le.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){F&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ne,Ze[0].width,Ze[0].height,le.depth);for(let pe=0,se=Ze.length;pe<se;pe++)if(Re=Ze[pe],x.format!==Pn)if(te!==null)if(F){if(Me)if(x.layerUpdates.size>0){let Ve=ql(Re.width,Re.height,x.format,x.type);for(let et of x.layerUpdates){let wt=Re.data.subarray(et*Ve/Re.data.BYTES_PER_ELEMENT,(et+1)*Ve/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,et,Re.width,Re.height,1,te,wt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,le.depth,te,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Ne,Re.width,Re.height,le.depth,0,Re.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,le.depth,te,Te,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Ne,Re.width,Re.height,le.depth,0,te,Te,Re.data)}else{F&&we&&t.texStorage2D(i.TEXTURE_2D,Le,Ne,Ze[0].width,Ze[0].height);for(let pe=0,se=Ze.length;pe<se;pe++)Re=Ze[pe],x.format!==Pn?te!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Re.width,Re.height,te,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Ne,Re.width,Re.height,0,Re.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Re.width,Re.height,te,Te,Re.data):t.texImage2D(i.TEXTURE_2D,pe,Ne,Re.width,Re.height,0,te,Te,Re.data)}else if(x.isDataArrayTexture)if(F){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ne,le.width,le.height,le.depth),Me)if(x.layerUpdates.size>0){let pe=ql(le.width,le.height,x.format,x.type);for(let se of x.layerUpdates){let Ve=le.data.subarray(se*pe/le.data.BYTES_PER_ELEMENT,(se+1)*pe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,te,Te,Ve)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,te,Te,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,le.width,le.height,le.depth,0,te,Te,le.data);else if(x.isData3DTexture)F?(we&&t.texStorage3D(i.TEXTURE_3D,Le,Ne,le.width,le.height,le.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,te,Te,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,le.width,le.height,le.depth,0,te,Te,le.data);else if(x.isFramebufferTexture){if(we)if(F)t.texStorage2D(i.TEXTURE_2D,Le,Ne,le.width,le.height);else{let pe=le.width,se=le.height;for(let Ve=0;Ve<Le;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Ne,pe,se,0,te,Te,null),pe>>=1,se>>=1}}else if(Ze.length>0){if(F&&we){let pe=ge(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ne,pe.width,pe.height)}for(let pe=0,se=Ze.length;pe<se;pe++)Re=Ze[pe],F?Me&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te,Te,Re):t.texImage2D(i.TEXTURE_2D,pe,Ne,te,Te,Re);x.generateMipmaps=!1}else if(F){if(we){let pe=ge(le);t.texStorage2D(i.TEXTURE_2D,Le,Ne,pe.width,pe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,Te,le)}else t.texImage2D(i.TEXTURE_2D,0,Ne,te,Te,le);m(x)&&p(z),ye.__version=B.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function re(M,x,D){if(x.image.length!==6)return;let z=Ye(M,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+D);let B=n.get(K);if(K.version!==B.__version||z===!0){t.activeTexture(i.TEXTURE0+D);let ye=bt.getPrimaries(bt.workingColorSpace),he=x.colorSpace===xi?null:bt.getPrimaries(x.colorSpace),Oe=x.colorSpace===xi||ye===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Fe=x.isCompressedTexture||x.image[0].isCompressedTexture,le=x.image[0]&&x.image[0].isDataTexture,te=[];for(let se=0;se<6;se++)!Fe&&!le?te[se]=y(x.image[se],!0,s.maxCubemapSize):te[se]=le?x.image[se].image:x.image[se],te[se]=ae(x,te[se]);let Te=te[0],Ne=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),Ze=T(x.internalFormat,Ne,Re,x.colorSpace),F=x.isVideoTexture!==!0,we=B.__version===void 0||z===!0,Me=K.dataReady,Le=R(x,Te);We(i.TEXTURE_CUBE_MAP,x);let pe;if(Fe){F&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ze,Te.width,Te.height);for(let se=0;se<6;se++){pe=te[se].mipmaps;for(let Ve=0;Ve<pe.length;Ve++){let et=pe[Ve];x.format!==Pn?Ne!==null?F?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve,0,0,et.width,et.height,Ne,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve,Ze,et.width,et.height,0,et.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve,0,0,et.width,et.height,Ne,Re,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve,Ze,et.width,et.height,0,Ne,Re,et.data)}}}else{if(pe=x.mipmaps,F&&we){pe.length>0&&Le++;let se=ge(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ze,se.width,se.height)}for(let se=0;se<6;se++)if(le){F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,te[se].width,te[se].height,Ne,Re,te[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,te[se].width,te[se].height,0,Ne,Re,te[se].data);for(let Ve=0;Ve<pe.length;Ve++){let wt=pe[Ve].image[se].image;F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve+1,0,0,wt.width,wt.height,Ne,Re,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve+1,Ze,wt.width,wt.height,0,Ne,Re,wt.data)}}else{F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,Re,te[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,Ne,Re,te[se]);for(let Ve=0;Ve<pe.length;Ve++){let et=pe[Ve];F?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve+1,0,0,Ne,Re,et.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve+1,Ze,Ne,Re,et.image[se])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),B.__version=K.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Ce(M,x,D,z,K,B){let ye=r.convert(D.format,D.colorSpace),he=r.convert(D.type),Oe=T(D.internalFormat,ye,he,D.colorSpace),Fe=n.get(x),le=n.get(D);if(le.__renderTarget=x,!Fe.__hasExternalTextures){let te=Math.max(1,x.width>>B),Te=Math.max(1,x.height>>B);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,B,Oe,te,Te,x.depth,0,ye,he,null):t.texImage2D(K,B,Oe,te,Te,0,ye,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),$(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,K,le.__webglTexture,0,ee(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,K,le.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(M,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let z=x.depthTexture,K=z&&z.isDepthTexture?z.type:null,B=E(x.stencilBuffer,K),ye=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=ee(x);$(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,B,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,B,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,B,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,M)}else{let z=x.textures;for(let K=0;K<z.length;K++){let B=z[K],ye=r.convert(B.format,B.colorSpace),he=r.convert(B.type),Oe=T(B.internalFormat,ye,he,B.colorSpace),Fe=ee(x);D&&$(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Oe,x.width,x.height):$(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Oe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(x.depthTexture);z.__renderTarget=x,(!z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);let K=z.__webglTexture,B=ee(x);if(x.depthTexture.format===bs)$(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Ps)$(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ke(M){let x=n.get(M),D=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let z=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",K)};z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=z}if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let z=M.texture.mipmaps;z&&z.length>0?Pe(x.__webglFramebuffer[0],M):Pe(x.__webglFramebuffer,M)}else if(D){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=i.createRenderbuffer(),He(x.__webglDepthbuffer[z],M,!1);else{let K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,B)}}else{let z=M.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),He(x.__webglDepthbuffer,M,!1);else{let K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(M,x,D){let z=n.get(M);x!==void 0&&Ce(z.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ke(M)}function Xe(M){let x=M.texture,D=n.get(M),z=n.get(x);M.addEventListener("dispose",N);let K=M.textures,B=M.isWebGLCubeRenderTarget===!0,ye=K.length>1;if(ye||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=x.version,a.memory.textures++),B){D.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[he]=[];for(let Oe=0;Oe<x.mipmaps.length;Oe++)D.__webglFramebuffer[he][Oe]=i.createFramebuffer()}else D.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)D.__webglFramebuffer[he]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ye)for(let he=0,Oe=K.length;he<Oe;he++){let Fe=n.get(K[he]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&$(M)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){let Oe=K[he];D.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[he]);let Fe=r.convert(Oe.format,Oe.colorSpace),le=r.convert(Oe.type),te=T(Oe.internalFormat,Fe,le,Oe.colorSpace,M.isXRRenderTarget===!0),Te=ee(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,D.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),He(D.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),We(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let Oe=0;Oe<x.mipmaps.length;Oe++)Ce(D.__webglFramebuffer[he][Oe],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe);else Ce(D.__webglFramebuffer[he],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let he=0,Oe=K.length;he<Oe;he++){let Fe=K[he],le=n.get(Fe),te=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(te=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,le.__webglTexture),We(te,Fe),Ce(D.__webglFramebuffer,M,Fe,i.COLOR_ATTACHMENT0+he,te,0),m(Fe)&&p(te)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(he=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,z.__webglTexture),We(he,x),x.mipmaps&&x.mipmaps.length>0)for(let Oe=0;Oe<x.mipmaps.length;Oe++)Ce(D.__webglFramebuffer[Oe],M,x,i.COLOR_ATTACHMENT0,he,Oe);else Ce(D.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,he,0);m(x)&&p(he),t.unbindTexture()}M.depthBuffer&&Ke(M)}function H(M){let x=M.textures;for(let D=0,z=x.length;D<z;D++){let K=x[D];if(m(K)){let B=I(M),ye=n.get(K).__webglTexture;t.bindTexture(B,ye),p(B),t.unbindTexture()}}}let _=[],L=[];function X(M){if(M.samples>0){if($(M)===!1){let x=M.textures,D=M.width,z=M.height,K=i.COLOR_BUFFER_BIT,B=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(M),he=x.length>1;if(he)for(let Fe=0;Fe<x.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let Oe=M.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Fe=0;Fe<x.length;Fe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Fe]);let le=n.get(x[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,D,z,0,0,D,z,K,i.NEAREST),l===!0&&(_.length=0,L.length=0,_.push(i.COLOR_ATTACHMENT0+Fe),M.depthBuffer&&M.resolveDepthBuffer===!1&&(_.push(B),L.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Fe=0;Fe<x.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Fe]);let le=n.get(x[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ee(M){return Math.min(s.maxSamples,M.samples)}function $(M){let x=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ue(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function ae(M,x){let D=M.colorSpace,z=M.format,K=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||D!==oi&&D!==xi&&(bt.getTransfer(D)===Pt?(z!==Pn||K!==Bn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",D)),x}function ge(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.setTexture2D=O,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=j,this.rebindTextures=mt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=$}function Ym(i,e){function t(n,s=xi){let r,a=bt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Ol)return i.ALPHA;if(n===Bl)return i.RGB;if(n===Pn)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Qa)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===Ar||n===Er||n===Cr||n===Rr)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===xo||n===go||n===_o||n===vo||n===yo||n===bo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Lo||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Eo||n===Co||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Zm,fragmentShader:Jm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new rc,p={},I=t.getContextAttributes(),T=null,E=null,R=[],C=[],N=new Ae,W=null,S=new Yt;S.viewport=new It;let v=new Yt;v.viewport=new It;let U=[S,v],q=new Oa,J=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let re=R[ne];return re===void 0&&(re=new Ls,R[ne]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ne){let re=R[ne];return re===void 0&&(re=new Ls,R[ne]=re),re.getGripSpace()},this.getHand=function(ne){let re=R[ne];return re===void 0&&(re=new Ls,R[ne]=re),re.getHandSpace()};function O(ne){let re=C.indexOf(ne.inputSource);if(re===-1)return;let Ce=R[re];Ce!==void 0&&(Ce.update(ne.inputSource,ne.frame,c||a),Ce.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Q(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ce);for(let ne=0;ne<R.length;ne++){let re=C[ne];re!==null&&(C[ne]=null,R[ne].disconnect(re))}J=null,A=null,m.reset();for(let ne in p)delete p[ne];e.setRenderTarget(T),f=null,u=null,d=null,s=null,E=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ce),I.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(N),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,Pe=null;I.depth&&(Pe=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=I.stencil?Ps:bs,He=I.stencil?Is:Ii);let Ke={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new wn(u.textureWidth,u.textureHeight,{format:Pn,type:Bn,depthTexture:new ur(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new wn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(ne){for(let re=0;re<ne.removed.length;re++){let Ce=ne.removed[re],He=C.indexOf(Ce);He>=0&&(C[He]=null,R[He].disconnect(Ce))}for(let re=0;re<ne.added.length;re++){let Ce=ne.added[re],He=C.indexOf(Ce);if(He===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=C.length){C.push(Ce),He=Ke;break}else if(C[Ke]===null){C[Ke]=Ce,He=Ke;break}if(He===-1)break}let Pe=R[He];Pe&&Pe.connect(Ce)}}let j=new V,ve=new V;function me(ne,re,Ce){j.setFromMatrixPosition(re.matrixWorld),ve.setFromMatrixPosition(Ce.matrixWorld);let He=j.distanceTo(ve),Pe=re.projectionMatrix.elements,Ke=Ce.projectionMatrix.elements,mt=Pe[14]/(Pe[10]-1),Xe=Pe[14]/(Pe[10]+1),H=(Pe[9]+1)/Pe[5],_=(Pe[9]-1)/Pe[5],L=(Pe[8]-1)/Pe[0],X=(Ke[8]+1)/Ke[0],ee=mt*L,$=mt*X,ue=He/(-L+X),ae=ue*-L;if(re.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ae),ne.translateZ(ue),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Pe[10]===-1)ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ge=mt+ue,M=Xe+ue,x=ee-ae,D=$+(He-ae),z=H*Xe/M*ge,K=_*Xe/M*ge;ne.projectionMatrix.makePerspective(x,D,z,K,ge,M),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function De(ne,re){re===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(re.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let re=ne.near,Ce=ne.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),q.near=v.near=S.near=re,q.far=v.far=S.far=Ce,(J!==q.near||A!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),J=q.near,A=q.far),q.layers.mask=ne.layers.mask|6,S.layers.mask=q.layers.mask&3,v.layers.mask=q.layers.mask&5;let He=ne.parent,Pe=q.cameras;De(q,He);for(let Ke=0;Ke<Pe.length;Ke++)De(Pe[Ke],He);Pe.length===2?me(q,S,v):q.projectionMatrix.copy(S.projectionMatrix),We(ne,q,He)};function We(ne,re,Ce){Ce===null?ne.matrix.copy(re.matrixWorld):(ne.matrix.copy(Ce.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(re.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=da*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(ne){return p[ne]};let Ye=null;function ht(ne,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let He=!1;Ce.length!==q.cameras.length&&(q.cameras.length=0,He=!0);for(let Xe=0;Xe<Ce.length;Xe++){let H=Ce[Xe],_=null;if(f!==null)_=f.getViewport(H);else{let X=d.getViewSubImage(u,H);_=X.viewport,Xe===0&&(e.setRenderTargetTextures(E,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(E))}let L=U[Xe];L===void 0&&(L=new Yt,L.layers.enable(Xe),L.viewport=new It,U[Xe]=L),L.matrix.fromArray(H.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(H.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(_.x,_.y,_.width,_.height),Xe===0&&(q.matrix.copy(L.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),He===!0&&q.cameras.push(L)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Xe=d.getDepthInformation(Ce[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Pe&&Pe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<Ce.length;Xe++){let H=Ce[Xe].camera;if(H){let _=p[H];_||(_=new fr,p[H]=_);let L=d.getCameraImage(H);_.sourceTexture=L}}}}for(let Ce=0;Ce<R.length;Ce++){let He=C[Ce],Pe=R[Ce];He!==null&&Pe!==void 0&&Pe.update(He,re,c||a)}Ye&&Ye(ne,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ot=new rd;ot.setAnimationLoop(ht),this.setAnimationLoop=function(ne){Ye=ne},this.dispose=function(){}}},Qi=new Cn,Km=new At;function jm(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,I,T,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,I,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let I=e.get(p),T=I.envMap,E=I.envMapRotation;T&&(m.envMap.value=T,Qi.copy(E),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Qi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,I,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*I,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,I){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=I.texture,m.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let I=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(I.matrixWorld),m.nearDistance.value=I.shadow.camera.near,m.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,T){let E=T.program;n.uniformBlockBinding(I,E)}function c(I,T){let E=s[I.id];E===void 0&&(g(I),E=h(I),s[I.id]=E,I.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(I,R);let C=e.render.frame;r[I.id]!==C&&(u(I),r[I.id]=C)}function h(I){let T=d();I.__bindingPointIndex=T;let E=i.createBuffer(),R=I.__size,C=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function d(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(I){let T=s[I.id],E=I.uniforms,R=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,N=E.length;C<N;C++){let W=Array.isArray(E[C])?E[C]:[E[C]];for(let S=0,v=W.length;S<v;S++){let U=W[S];if(f(U,C,S,R)===!0){let q=U.__offset,J=Array.isArray(U.value)?U.value:[U.value],A=0;for(let O=0;O<J.length;O++){let Q=J[O],ce=y(Q);typeof Q=="number"||typeof Q=="boolean"?(U.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,q+A,U.__data)):Q.isMatrix3?(U.__data[0]=Q.elements[0],U.__data[1]=Q.elements[1],U.__data[2]=Q.elements[2],U.__data[3]=0,U.__data[4]=Q.elements[3],U.__data[5]=Q.elements[4],U.__data[6]=Q.elements[5],U.__data[7]=0,U.__data[8]=Q.elements[6],U.__data[9]=Q.elements[7],U.__data[10]=Q.elements[8],U.__data[11]=0):(Q.toArray(U.__data,A),A+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(I,T,E,R){let C=I.value,N=T+"_"+E;if(R[N]===void 0)return typeof C=="number"||typeof C=="boolean"?R[N]=C:R[N]=C.clone(),!0;{let W=R[N];if(typeof C=="number"||typeof C=="boolean"){if(W!==C)return R[N]=C,!0}else if(W.equals(C)===!1)return W.copy(C),!0}return!1}function g(I){let T=I.uniforms,E=0,R=16;for(let N=0,W=T.length;N<W;N++){let S=Array.isArray(T[N])?T[N]:[T[N]];for(let v=0,U=S.length;v<U;v++){let q=S[v],J=Array.isArray(q.value)?q.value:[q.value];for(let A=0,O=J.length;A<O;A++){let Q=J[A],ce=y(Q),j=E%R,ve=j%ce.boundary,me=j+ve;E+=ve,me!==0&&R-me<ce.storage&&(E+=R-me),q.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=ce.storage}}}let C=E%R;return C>0&&(E+=R-C),I.__size=E,I.__cache={},this}function y(I){let T={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(T.boundary=4,T.storage=4):I.isVector2?(T.boundary=8,T.storage=8):I.isVector3||I.isColor?(T.boundary=16,T.storage=12):I.isVector4?(T.boundary=16,T.storage=16):I.isMatrix3?(T.boundary=48,T.storage=48):I.isMatrix4?(T.boundary=64,T.storage=64):I.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):tt("WebGLRenderer: Unsupported uniform value type.",I),T}function m(I){let T=I.target;T.removeEventListener("dispose",m);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ex=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),gi=null;function tx(){return gi===null&&(gi=new cr(ex,32,32,Qa,mi),gi.minFilter=ln,gi.magFilter=ln,gi.wrapS=Hn,gi.wrapT=Hn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Ns=class{constructor(e={}){let{canvas:t=Eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Set([to,eo,ja]),y=new Set([Bn,Ii,Rs,Is,Za,Ja]),m=new Uint32Array(4),p=new Int32Array(4),I=null,T=null,E=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1;this._outputColorSpace=Wt;let W=0,S=0,v=null,U=-1,q=null,J=new It,A=new It,O=null,Q=new it(0),ce=0,j=t.width,ve=t.height,me=1,De=null,We=null,Ye=new It(0,0,j,ve),ht=new It(0,0,j,ve),ot=!1,ne=new Ts,re=!1,Ce=!1,He=new At,Pe=new V,Ke=new It,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function H(){return v===null?me:1}let _=n;function L(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),_===null){let k="webgl2";if(_=L(k,b),_===null)throw L(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw b("WebGLRenderer: "+b.message),b}let X,ee,$,ue,ae,ge,M,x,D,z,K,B,ye,he,Oe,Fe,le,te,Te,Ne,Re,Ze,F,we;function Me(){X=new g0(_),X.init(),Ze=new Ym(_,X),ee=new l0(_,X,e,Ze),$=new $m(_,X),ee.reversedDepthBuffer&&u&&$.buffers.depth.setReversed(!0),ue=new y0(_),ae=new Dm,ge=new qm(_,X,$,ae,ee,Ze,ue),M=new h0(C),x=new x0(C),D=new Su(_),F=new a0(_,D),z=new _0(_,D,ue,F),K=new M0(_,z,D,ue),Te=new b0(_,ee,ge),Fe=new c0(ae),B=new Pm(C,M,x,X,ee,F,Fe),ye=new jm(C,ae),he=new Um,Oe=new Vm(X),te=new r0(C,M,x,$,K,f,l),le=new Wm(C,K,ee),we=new Qm(_,ue,ee,$),Ne=new o0(_,X,ue),Re=new v0(_,X,ue),ue.programs=B.programs,C.capabilities=ee,C.extensions=X,C.properties=ae,C.renderLists=he,C.shadowMap=le,C.state=$,C.info=ue}Me();let Le=new ac(C,_);this.xr=Le,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let b=X.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=X.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(b){b!==void 0&&(me=b,this.setSize(j,ve,!1))},this.getSize=function(b){return b.set(j,ve)},this.setSize=function(b,k,Y=!0){if(Le.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,ve=k,t.width=Math.floor(b*me),t.height=Math.floor(k*me),Y===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(j*me,ve*me).floor()},this.setDrawingBufferSize=function(b,k,Y){j=b,ve=k,me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Ye)},this.setViewport=function(b,k,Y,Z){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,k,Y,Z),$.viewport(J.copy(Ye).multiplyScalar(me).round())},this.getScissor=function(b){return b.copy(ht)},this.setScissor=function(b,k,Y,Z){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,k,Y,Z),$.scissor(A.copy(ht).multiplyScalar(me).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){$.setScissorTest(ot=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){We=b},this.getClearColor=function(b){return b.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Y=!0){let Z=0;if(b){let G=!1;if(v!==null){let de=v.texture.format;G=g.has(de)}if(G){let de=v.texture.type,Ee=y.has(de),Ge=te.getClearColor(),Ue=te.getClearAlpha(),Je=Ge.r,Qe=Ge.g,$e=Ge.b;Ee?(m[0]=Je,m[1]=Qe,m[2]=$e,m[3]=Ue,_.clearBufferuiv(_.COLOR,0,m)):(p[0]=Je,p[1]=Qe,p[2]=$e,p[3]=Ue,_.clearBufferiv(_.COLOR,0,p))}else Z|=_.COLOR_BUFFER_BIT}k&&(Z|=_.DEPTH_BUFFER_BIT),Y&&(Z|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),te.dispose(),he.dispose(),Oe.dispose(),ae.dispose(),M.dispose(),x.dispose(),K.dispose(),F.dispose(),we.dispose(),B.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",ks),Le.removeEventListener("sessionend",Fi),Kn.stop()};function pe(b){b.preventDefault(),Gl("WebGLRenderer: Context Lost."),N=!0}function se(){Gl("WebGLRenderer: Context Restored."),N=!1;let b=ue.autoReset,k=le.enabled,Y=le.autoUpdate,Z=le.needsUpdate,G=le.type;Me(),ue.autoReset=b,le.enabled=k,le.autoUpdate=Y,le.needsUpdate=Z,le.type=G}function Ve(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function et(b){let k=b.target;k.removeEventListener("dispose",et),wt(k)}function wt(b){St(b),ae.remove(b)}function St(b){let k=ae.get(b).programs;k!==void 0&&(k.forEach(function(Y){B.releaseProgram(Y)}),b.isShaderMaterial&&B.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Y,Z,G,de){k===null&&(k=mt);let Ee=G.isMesh&&G.matrixWorld.determinant()<0,Ge=zs(b,k,Y,Z,G);$.setMaterial(Z,Ee);let Ue=Y.index,Je=1;if(Z.wireframe===!0){if(Ue=z.getWireframeAttribute(Y),Ue===void 0)return;Je=2}let Qe=Y.drawRange,$e=Y.attributes.position,dt=Qe.start*Je,Mt=(Qe.start+Qe.count)*Je;de!==null&&(dt=Math.max(dt,de.start*Je),Mt=Math.min(Mt,(de.start+de.count)*Je)),Ue!==null?(dt=Math.max(dt,0),Mt=Math.min(Mt,Ue.count)):$e!=null&&(dt=Math.max(dt,0),Mt=Math.min(Mt,$e.count));let Nt=Mt-dt;if(Nt<0||Nt===1/0)return;F.setup(G,Z,Ge,Y,Ue);let Ft,gt=Ne;if(Ue!==null&&(Ft=D.get(Ue),gt=Re,gt.setIndex(Ft)),G.isMesh)Z.wireframe===!0?($.setLineWidth(Z.wireframeLinewidth*H()),gt.setMode(_.LINES)):gt.setMode(_.TRIANGLES);else if(G.isLine){let qe=Z.linewidth;qe===void 0&&(qe=1),$.setLineWidth(qe*H()),G.isLineSegments?gt.setMode(_.LINES):G.isLineLoop?gt.setMode(_.LINE_LOOP):gt.setMode(_.LINE_STRIP)}else G.isPoints?gt.setMode(_.POINTS):G.isSprite&&gt.setMode(_.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ss("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qe=G._multiDrawStarts,Ut=G._multiDrawCounts,xt=G._multiDrawCount,kt=Ue?D.get(Ue).bytesPerElement:1,zn=ae.get(Z).currentProgram.getUniforms();for(let en=0;en<xt;en++)zn.setValue(_,"_gl_DrawID",en),gt.render(qe[en]/kt,Ut[en])}else if(G.isInstancedMesh)gt.renderInstances(dt,Nt,G.count);else if(Y.isInstancedBufferGeometry){let qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,qe);gt.renderInstances(dt,Nt,Ut)}else gt.render(dt,Nt)};function vn(b,k,Y){b.transparent===!0&&b.side===_n&&b.forceSinglePass===!1?(b.side=tn,b.needsUpdate=!0,rs(b,k,Y),b.side=ai,b.needsUpdate=!0,rs(b,k,Y),b.side=_n):rs(b,k,Y)}this.compile=function(b,k,Y=null){Y===null&&(Y=b),T=Oe.get(Y),T.init(k),R.push(T),Y.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==Y&&b.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights();let Z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let Ge=de[Ee];vn(Ge,Y,G),Z.add(Ge)}else vn(de,Y,G),Z.add(de)}),T=R.pop(),Z},this.compileAsync=function(b,k,Y=null){let Z=this.compile(b,k,Y);return new Promise(G=>{function de(){if(Z.forEach(function(Ee){ae.get(Ee).currentProgram.isReady()&&Z.delete(Ee)}),Z.size===0){G(b);return}setTimeout(de,10)}X.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let dn=null;function $t(b){dn&&dn(b)}function ks(){Kn.stop()}function Fi(){Kn.start()}let Kn=new rd;Kn.setAnimationLoop($t),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(b){dn=b,Le.setAnimationLoop(b),b===null?Kn.stop():Kn.start()},Le.addEventListener("sessionstart",ks),Le.addEventListener("sessionend",Fi),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(k),k=Le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,k,v),T=Oe.get(b,R.length),T.init(k),R.push(T),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ne.setFromProjectionMatrix(He,Nn,k.reversedDepth),Ce=this.localClippingEnabled,re=Fe.init(this.clippingPlanes,Ce),I=he.get(b,E.length),I.init(),E.push(I),Le.enabled===!0&&Le.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&Ui(de,k,-1/0,C.sortObjects)}Ui(b,k,0,C.sortObjects),I.finish(),C.sortObjects===!0&&I.sort(De,We),Xe=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Xe&&te.addToRenderList(I,b),this.info.render.frame++,re===!0&&Fe.beginShadows();let Y=T.state.shadowsArray;le.render(Y,b,k),re===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=I.opaque,G=I.transmissive;if(T.setupLights(),k.isArrayCamera){let de=k.cameras;if(G.length>0)for(let Ee=0,Ge=de.length;Ee<Ge;Ee++){let Ue=de[Ee];Dr(Z,G,b,Ue)}Xe&&te.render(b);for(let Ee=0,Ge=de.length;Ee<Ge;Ee++){let Ue=de[Ee];ns(I,b,Ue,Ue.viewport)}}else G.length>0&&Dr(Z,G,b,k),Xe&&te.render(b),ns(I,b,k);v!==null&&S===0&&(ge.updateMultisampleRenderTarget(v),ge.updateRenderTargetMipmap(v)),b.isScene===!0&&b.onAfterRender(C,b,k),F.resetDefaultState(),U=-1,q=null,R.pop(),R.length>0?(T=R[R.length-1],re===!0&&Fe.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?I=E[E.length-1]:I=null};function Ui(b,k,Y,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ne.intersectsSprite(b)){Z&&Ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(He);let Ee=K.update(b),Ge=b.material;Ge.visible&&I.push(b,Ee,Ge,Y,Ke.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ne.intersectsObject(b))){let Ee=K.update(b),Ge=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ke.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ke.copy(Ee.boundingSphere.center)),Ke.applyMatrix4(b.matrixWorld).applyMatrix4(He)),Array.isArray(Ge)){let Ue=Ee.groups;for(let Je=0,Qe=Ue.length;Je<Qe;Je++){let $e=Ue[Je],dt=Ge[$e.materialIndex];dt&&dt.visible&&I.push(b,Ee,dt,Y,Ke.z,$e)}}else Ge.visible&&I.push(b,Ee,Ge,Y,Ke.z,null)}}let de=b.children;for(let Ee=0,Ge=de.length;Ee<Ge;Ee++)Ui(de[Ee],k,Y,Z)}function ns(b,k,Y,Z){let{opaque:G,transmissive:de,transparent:Ee}=b;T.setupLightsView(Y),re===!0&&Fe.setGlobalState(C.clippingPlanes,Y),Z&&$.viewport(J.copy(Z)),G.length>0&&is(G,k,Y),de.length>0&&is(de,k,Y),Ee.length>0&&is(Ee,k,Y),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Dr(b,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;T.state.transmissionRenderTarget[Z.id]===void 0&&(T.state.transmissionRenderTarget[Z.id]=new wn(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?mi:Bn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let de=T.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||J;de.setSize(Ee.z*C.transmissionResolutionScale,Ee.w*C.transmissionResolutionScale);let Ge=C.getRenderTarget(),Ue=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(Q),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&te.render(Y);let Qe=C.toneMapping;C.toneMapping=pi;let $e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),re===!0&&Fe.setGlobalState(C.clippingPlanes,Z),is(b,Y,Z),ge.updateMultisampleRenderTarget(de),ge.updateRenderTargetMipmap(de),X.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Mt=0,Nt=k.length;Mt<Nt;Mt++){let Ft=k[Mt],{object:gt,geometry:qe,material:Ut,group:xt}=Ft;if(Ut.side===_n&&gt.layers.test(Z.layers)){let kt=Ut.side;Ut.side=tn,Ut.needsUpdate=!0,ss(gt,Y,Z,qe,Ut,xt),Ut.side=kt,Ut.needsUpdate=!0,dt=!0}}dt===!0&&(ge.updateMultisampleRenderTarget(de),ge.updateRenderTargetMipmap(de))}C.setRenderTarget(Ge,Ue,Je),C.setClearColor(Q,ce),$e!==void 0&&(Z.viewport=$e),C.toneMapping=Qe}function is(b,k,Y){let Z=k.isScene===!0?k.overrideMaterial:null;for(let G=0,de=b.length;G<de;G++){let Ee=b[G],{object:Ge,geometry:Ue,group:Je}=Ee,Qe=Ee.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Ge.layers.test(Y.layers)&&ss(Ge,k,Y,Ue,Qe,Je)}}function ss(b,k,Y,Z,G,de){b.onBeforeRender(C,k,Y,Z,G,de),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(C,k,Y,Z,b,de),G.transparent===!0&&G.side===_n&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,C.renderBufferDirect(Y,k,Z,G,b,de),G.side=ai,G.needsUpdate=!0,C.renderBufferDirect(Y,k,Z,G,b,de),G.side=_n):C.renderBufferDirect(Y,k,Z,G,b,de),b.onAfterRender(C,k,Y,Z,G,de)}function rs(b,k,Y){k.isScene!==!0&&(k=mt);let Z=ae.get(b),G=T.state.lights,de=T.state.shadowsArray,Ee=G.state.version,Ge=B.getParameters(b,G.state,de,k,Y),Ue=B.getProgramCacheKey(Ge),Je=Z.programs;Z.environment=b.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(b.isMeshStandardMaterial?x:M).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",et),Je=new Map,Z.programs=Je);let Qe=Je.get(Ue);if(Qe!==void 0){if(Z.currentProgram===Qe&&Z.lightsStateVersion===Ee)return Ni(b,Ge),Qe}else Ge.uniforms=B.getUniforms(b),b.onBeforeCompile(Ge,C),Qe=B.acquireProgram(Ge,Ue),Je.set(Ue,Qe),Z.uniforms=Ge.uniforms;let $e=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=Fe.uniform),Ni(b,Ge),Z.needsLights=Ur(b),Z.lightsStateVersion=Ee,Z.needsLights&&($e.ambientLightColor.value=G.state.ambient,$e.lightProbe.value=G.state.probe,$e.directionalLights.value=G.state.directional,$e.directionalLightShadows.value=G.state.directionalShadow,$e.spotLights.value=G.state.spot,$e.spotLightShadows.value=G.state.spotShadow,$e.rectAreaLights.value=G.state.rectArea,$e.ltc_1.value=G.state.rectAreaLTC1,$e.ltc_2.value=G.state.rectAreaLTC2,$e.pointLights.value=G.state.point,$e.pointLightShadows.value=G.state.pointShadow,$e.hemisphereLights.value=G.state.hemi,$e.directionalShadowMap.value=G.state.directionalShadowMap,$e.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$e.spotShadowMap.value=G.state.spotShadowMap,$e.spotLightMatrix.value=G.state.spotLightMatrix,$e.spotLightMap.value=G.state.spotLightMap,$e.pointShadowMap.value=G.state.pointShadowMap,$e.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Qe,Z.uniformsList=null,Qe}function Fr(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Us.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ni(b,k){let Y=ae.get(b);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function zs(b,k,Y,Z,G){k.isScene!==!0&&(k=mt),ge.resetTextureUnits();let de=k.fog,Ee=Z.isMeshStandardMaterial?k.environment:null,Ge=v===null?C.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:oi,Ue=(Z.isMeshStandardMaterial?x:M).get(Z.envMap||Ee),Je=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!Y.morphAttributes.position,dt=!!Y.morphAttributes.normal,Mt=!!Y.morphAttributes.color,Nt=pi;Z.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(Nt=C.toneMapping);let Ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=Ft!==void 0?Ft.length:0,qe=ae.get(Z),Ut=T.state.lights;if(re===!0&&(Ce===!0||b!==q)){let jt=b===q&&Z.id===U;Fe.setState(Z,b,jt)}let xt=!1;Z.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ut.state.version||qe.outputColorSpace!==Ge||G.isBatchedMesh&&qe.batching===!1||!G.isBatchedMesh&&qe.batching===!0||G.isBatchedMesh&&qe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qe.instancing===!1||!G.isInstancedMesh&&qe.instancing===!0||G.isSkinnedMesh&&qe.skinning===!1||!G.isSkinnedMesh&&qe.skinning===!0||G.isInstancedMesh&&qe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qe.instancingMorph===!1&&G.morphTexture!==null||qe.envMap!==Ue||Z.fog===!0&&qe.fog!==de||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Fe.numPlanes||qe.numIntersection!==Fe.numIntersection)||qe.vertexAlphas!==Je||qe.vertexTangents!==Qe||qe.morphTargets!==$e||qe.morphNormals!==dt||qe.morphColors!==Mt||qe.toneMapping!==Nt||qe.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,qe.__version=Z.version);let kt=qe.currentProgram;xt===!0&&(kt=rs(Z,k,G));let zn=!1,en=!1,jn=!1,Et=kt.getUniforms(),Kt=qe.uniforms;if($.useProgram(kt.program)&&(zn=!0,en=!0,jn=!0),Z.id!==U&&(U=Z.id,en=!0),zn||q!==b){$.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Et.setValue(_,"projectionMatrix",b.projectionMatrix),Et.setValue(_,"viewMatrix",b.matrixWorldInverse);let qt=Et.map.cameraPosition;qt!==void 0&&qt.setValue(_,Pe.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&Et.setValue(_,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(_,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,en=!0,jn=!0)}if(G.isSkinnedMesh){Et.setOptional(_,G,"bindMatrix"),Et.setOptional(_,G,"bindMatrixInverse");let jt=G.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Et.setValue(_,"boneTexture",jt.boneTexture,ge))}G.isBatchedMesh&&(Et.setOptional(_,G,"batchingTexture"),Et.setValue(_,"batchingTexture",G._matricesTexture,ge),Et.setOptional(_,G,"batchingIdTexture"),Et.setValue(_,"batchingIdTexture",G._indirectTexture,ge),Et.setOptional(_,G,"batchingColorTexture"),G._colorsTexture!==null&&Et.setValue(_,"batchingColorTexture",G._colorsTexture,ge));let on=Y.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Te.update(G,Y,kt),(en||qe.receiveShadow!==G.receiveShadow)&&(qe.receiveShadow=G.receiveShadow,Et.setValue(_,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Kt.envMap.value=Ue,Kt.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(Kt.envMapIntensity.value=k.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=tx()),en&&(Et.setValue(_,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&an(Kt,jn),de&&Z.fog===!0&&ye.refreshFogUniforms(Kt,de),ye.refreshMaterialUniforms(Kt,Z,me,ve,T.state.transmissionRenderTarget[b.id]),Us.upload(_,Fr(qe),Kt,ge)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Us.upload(_,Fr(qe),Kt,ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(_,"center",G.center),Et.setValue(_,"modelViewMatrix",G.modelViewMatrix),Et.setValue(_,"normalMatrix",G.normalMatrix),Et.setValue(_,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let jt=Z.uniformsGroups;for(let qt=0,as=jt.length;qt<as;qt++){let Vn=jt[qt];we.update(Vn,kt),we.bind(Vn,kt)}}return kt}function an(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Ur(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(b,k,Y){let Z=ae.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ae.get(b.texture).__webglTexture=k,ae.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let Y=ae.get(b);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let Vs=_.createFramebuffer();this.setRenderTarget=function(b,k=0,Y=0){v=b,W=k,S=Y;let Z=!0,G=null,de=!1,Ee=!1;if(b){let Ue=ae.get(b);if(Ue.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(_.FRAMEBUFFER,null),Z=!1;else if(Ue.__webglFramebuffer===void 0)ge.setupRenderTarget(b);else if(Ue.__hasExternalTextures)ge.rebindTextures(b,ae.get(b.texture).__webglTexture,ae.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $e=b.depthTexture;if(Ue.__boundDepthTexture!==$e){if($e!==null&&ae.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(b)}}let Je=b.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ee=!0);let Qe=ae.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?G=Qe[k][Y]:G=Qe[k],de=!0):b.samples>0&&ge.useMultisampledRTT(b)===!1?G=ae.get(b).__webglMultisampledFramebuffer:Array.isArray(Qe)?G=Qe[Y]:G=Qe,J.copy(b.viewport),A.copy(b.scissor),O=b.scissorTest}else J.copy(Ye).multiplyScalar(me).floor(),A.copy(ht).multiplyScalar(me).floor(),O=ot;if(Y!==0&&(G=Vs),$.bindFramebuffer(_.FRAMEBUFFER,G)&&Z&&$.drawBuffers(b,G),$.viewport(J),$.scissor(A),$.setScissorTest(O),de){let Ue=ae.get(b.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ue.__webglTexture,Y)}else if(Ee){let Ue=k;for(let Je=0;Je<b.textures.length;Je++){let Qe=ae.get(b.textures[Je]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,Y,Ue)}}else if(b!==null&&Y!==0){let Ue=ae.get(b.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Ue.__webglTexture,Y)}U=-1},this.readRenderTargetPixels=function(b,k,Y,Z,G,de,Ee,Ge=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue){$.bindFramebuffer(_.FRAMEBUFFER,Ue);try{let Je=b.textures[Ge],Qe=Je.format,$e=Je.type;if(!ee.textureFormatReadable(Qe)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($e)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-Z&&Y>=0&&Y<=b.height-G&&(b.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+Ge),_.readPixels(k,Y,Z,G,Ze.convert(Qe),Ze.convert($e),de))}finally{let Je=v!==null?ae.get(v).__webglFramebuffer:null;$.bindFramebuffer(_.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,k,Y,Z,G,de,Ee,Ge=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ae.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue)if(k>=0&&k<=b.width-Z&&Y>=0&&Y<=b.height-G){$.bindFramebuffer(_.FRAMEBUFFER,Ue);let Je=b.textures[Ge],Qe=Je.format,$e=Je.type;if(!ee.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,dt),_.bufferData(_.PIXEL_PACK_BUFFER,de.byteLength,_.STREAM_READ),b.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+Ge),_.readPixels(k,Y,Z,G,Ze.convert(Qe),Ze.convert($e),0);let Mt=v!==null?ae.get(v).__webglFramebuffer:null;$.bindFramebuffer(_.FRAMEBUFFER,Mt);let Nt=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Ch(_,Nt,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,dt),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,de),_.deleteBuffer(dt),_.deleteSync(Nt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Y=0){let Z=Math.pow(2,-Y),G=Math.floor(b.image.width*Z),de=Math.floor(b.image.height*Z),Ee=k!==null?k.x:0,Ge=k!==null?k.y:0;ge.setTexture2D(b,0),_.copyTexSubImage2D(_.TEXTURE_2D,Y,0,0,Ee,Ge,G,de),$.unbindTexture()};let Oo=_.createFramebuffer(),Bo=_.createFramebuffer();this.copyTextureToTexture=function(b,k,Y=null,Z=null,G=0,de=null){de===null&&(G!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let Ee,Ge,Ue,Je,Qe,$e,dt,Mt,Nt,Ft=b.isCompressedTexture?b.mipmaps[de]:b.image;if(Y!==null)Ee=Y.max.x-Y.min.x,Ge=Y.max.y-Y.min.y,Ue=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,Qe=Y.min.y,$e=Y.isBox3?Y.min.z:0;else{let on=Math.pow(2,-G);Ee=Math.floor(Ft.width*on),Ge=Math.floor(Ft.height*on),b.isDataArrayTexture?Ue=Ft.depth:b.isData3DTexture?Ue=Math.floor(Ft.depth*on):Ue=1,Je=0,Qe=0,$e=0}Z!==null?(dt=Z.x,Mt=Z.y,Nt=Z.z):(dt=0,Mt=0,Nt=0);let gt=Ze.convert(k.format),qe=Ze.convert(k.type),Ut;k.isData3DTexture?(ge.setTexture3D(k,0),Ut=_.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ge.setTexture2DArray(k,0),Ut=_.TEXTURE_2D_ARRAY):(ge.setTexture2D(k,0),Ut=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,k.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,k.unpackAlignment);let xt=_.getParameter(_.UNPACK_ROW_LENGTH),kt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),zn=_.getParameter(_.UNPACK_SKIP_PIXELS),en=_.getParameter(_.UNPACK_SKIP_ROWS),jn=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Ft.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Ft.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Je),_.pixelStorei(_.UNPACK_SKIP_ROWS,Qe),_.pixelStorei(_.UNPACK_SKIP_IMAGES,$e);let Et=b.isDataArrayTexture||b.isData3DTexture,Kt=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let on=ae.get(b),jt=ae.get(k),qt=ae.get(on.__renderTarget),as=ae.get(jt.__renderTarget);$.bindFramebuffer(_.READ_FRAMEBUFFER,qt.__webglFramebuffer),$.bindFramebuffer(_.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let Vn=0;Vn<Ue;Vn++)Et&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ae.get(b).__webglTexture,G,$e+Vn),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,ae.get(k).__webglTexture,de,Nt+Vn)),_.blitFramebuffer(Je,Qe,Ee,Ge,dt,Mt,Ee,Ge,_.DEPTH_BUFFER_BIT,_.NEAREST);$.bindFramebuffer(_.READ_FRAMEBUFFER,null),$.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||ae.has(b)){let on=ae.get(b),jt=ae.get(k);$.bindFramebuffer(_.READ_FRAMEBUFFER,Oo),$.bindFramebuffer(_.DRAW_FRAMEBUFFER,Bo);for(let qt=0;qt<Ue;qt++)Et?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,on.__webglTexture,G,$e+qt):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,on.__webglTexture,G),Kt?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,jt.__webglTexture,de,Nt+qt):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,jt.__webglTexture,de),G!==0?_.blitFramebuffer(Je,Qe,Ee,Ge,dt,Mt,Ee,Ge,_.COLOR_BUFFER_BIT,_.NEAREST):Kt?_.copyTexSubImage3D(Ut,de,dt,Mt,Nt+qt,Je,Qe,Ee,Ge):_.copyTexSubImage2D(Ut,de,dt,Mt,Je,Qe,Ee,Ge);$.bindFramebuffer(_.READ_FRAMEBUFFER,null),$.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else Kt?b.isDataTexture||b.isData3DTexture?_.texSubImage3D(Ut,de,dt,Mt,Nt,Ee,Ge,Ue,gt,qe,Ft.data):k.isCompressedArrayTexture?_.compressedTexSubImage3D(Ut,de,dt,Mt,Nt,Ee,Ge,Ue,gt,Ft.data):_.texSubImage3D(Ut,de,dt,Mt,Nt,Ee,Ge,Ue,gt,qe,Ft):b.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,de,dt,Mt,Ee,Ge,gt,qe,Ft.data):b.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,de,dt,Mt,Ft.width,Ft.height,gt,Ft.data):_.texSubImage2D(_.TEXTURE_2D,de,dt,Mt,Ee,Ge,gt,qe,Ft);_.pixelStorei(_.UNPACK_ROW_LENGTH,xt),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,kt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,zn),_.pixelStorei(_.UNPACK_SKIP_ROWS,en),_.pixelStorei(_.UNPACK_SKIP_IMAGES,jn),de===0&&k.generateMipmaps&&_.generateMipmap(Ut),$.unbindTexture()},this.initRenderTarget=function(b){ae.get(b).__webglFramebuffer===void 0&&ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ge.setTextureCube(b,0):b.isData3DTexture?ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ge.setTexture2DArray(b,0):ge.setTexture2D(b,0),$.unbindTexture()},this.resetState=function(){W=0,S=0,v=null,$.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var ts=i=>document.getElementById(i),nx=+(window.__LOFF??410),dd=+(window.__KEYX||256),ud=+(window.__ENVY??3.14),ix=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),oc=(i,e,t)=>ix((i-e)/(t-e));function sx(){let i=ts("stage"),e=ts("cam"),t=ts("world"),n=ts("gx");if(!i||!e||!window.__heroGlass)return!1;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return!0;let s;try{s=new Ns({antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{return!0}let r=1,a=1920,o=1080,l=540/Math.tan(13.5*Math.PI/180),c=960,h=486;s.outputColorSpace=Wt,s.transmissionResolutionScale=.6,s.setClearColor(16447990,1);let d=s.domElement;Object.assign(d.style,{position:"absolute",left:0,top:0,width:a+"px",height:o+"px",opacity:0,visibility:"hidden",pointerEvents:"none"}),i.insertBefore(d,ts("cursor"));let u=new di,f=new Di(s);{let _=document.createElement("canvas");_.width=1024,_.height=512;let L=_.getContext("2d"),X=L.createLinearGradient(0,0,0,512);X.addColorStop(0,"#e9ecf0"),X.addColorStop(.3,"#c3c8cf"),X.addColorStop(.45,"#8d939c"),X.addColorStop(.55,"#7b818b"),X.addColorStop(.65,"#d5d8dc"),X.addColorStop(1,"#efede9"),L.fillStyle=X,L.fillRect(0,0,1024,512),L.filter="blur(26px)",L.fillStyle="#ffffff",L.fillRect(dd-170,90,340,200),L.filter="blur(16px)",[["#FFDCB1",-150],["#FB94C7",0],["#C09EFE",150]].forEach(([$,ue])=>{L.fillStyle=$,L.fillRect((dd+nx+ue+2048)%1024-80,200,160,125)});let ee=new ui(_);ee.mapping=Cs,ee.colorSpace=Wt,u.environment=f.fromEquirectangular(ee).texture}u.environmentRotation.set(.35,ud,0),u.environmentIntensity=1.05;let g=new Yt(27,a/o,1,2e4);g.position.set(c,-h,l),g.lookAt(c,-h,0),g.updateMatrixWorld(),g.projectionMatrix.makePerspective(-c*1/l,(a-c)*1/l,h*1/l,-(o-h)*1/l,1,2e4),g.projectionMatrixInverse.copy(g.projectionMatrix).invert();let m={color:16777215,transmission:1,roughness:.03,thickness:60,ior:1.5,dispersion:.75,iridescence:.55,iridescenceIOR:1.3,iridescenceThicknessRange:[120,480],clearcoat:.55,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:1.8,side:_n,attenuationColor:new it("#ffffff"),attenuationDistance:1e6},p=_=>(_.userData.see={value:null},_.onBeforeCompile=L=>{L.uniforms.uSeeMap=_.userData.see,L.fragmentShader=L.fragmentShader.replace("#include <transmission_pars_fragment>",at.transmission_pars_fragment.replace("uniform sampler2D transmissionSamplerMap;",`uniform sampler2D transmissionSamplerMap;
uniform sampler2D uSeeMap;`).replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureBicubic( uSeeMap, fragCoord.xy, lod );"))},_.customProgramCacheKey=()=>"seeglass",_),I=new fi(m),T=p(new fi(m)),E=p(new fi(m)),R={type:mi,generateMipmaps:!0,minFilter:Zn,magFilter:ln,samples:2,colorSpace:oi},C=new wn(4,4,R),N=new wn(4,4,R);T.userData.see.value=C.texture,E.userData.see.value=N.texture;let W=1200,S=1050,v=42,U=30,q=12,J=20,A=new Ei;{let _=J,L=J,X=W-J,ee=S-J,$=v-J;A.moveTo(_+$,L),A.lineTo(X-$,L),A.absarc(X-$,L+$,$,-Math.PI/2,0),A.lineTo(X,ee-$),A.absarc(X-$,ee-$,$,0,Math.PI/2),A.lineTo(_+$,ee),A.absarc(_+$,ee-$,$,Math.PI/2,Math.PI),A.lineTo(_,L+$),A.absarc(_+$,L+$,$,Math.PI,Math.PI*1.5)}let O=new $i(A,{depth:U-2*q,bevelEnabled:!0,bevelThickness:q,bevelSize:J,bevelSegments:8,curveSegments:18});O.translate(0,0,q);let Q=(_,L)=>{let X=new Dt(O,_);return X.matrixAutoUpdate=!1,X.renderOrder=L,u.add(X),X},ce=[Q(E,3),Q(T,2),Q(I,1)],j=(_,L)=>{let X=document.createElement("canvas");X.width=W*2,X.height=S*2;let ee=X.getContext("2d");ee.scale(2,2);let $=new ui(X);$.colorSpace=Wt,$.flipY=!1,$.anisotropy=8;let ue=new $n(W,S);ue.translate(W/2,S/2,0);let ae=new Dt(ue,new On({map:$,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,side:_n}));return ae.matrixAutoUpdate=!1,ae.renderOrder=10,ae.userData.z=L,u.add(ae),_(ee,()=>{$.needsUpdate=!0,r=1}),ae},me=(_=>j((L,X)=>{let ee=window.__lunarGlyphs||{},$=["care","lab","pharmacy","revenue","operations","insight","it-suite","sentinel","myrecord"],ue={care:"#29b7cd",revenue:"#8a5cf0",insight:"#12b1ce",sentinel:"#fc109b",operations:"#ffaa00","it-suite":"#44c061",lab:"#ff7e74",pharmacy:"#4f7cf7",myrecord:"#7a6cf0"};$.forEach((ae,ge)=>{let M=ge%5,x=ge/5|0,D=102+M*210,z=250+x*300,K=ae==="myrecord",B=ue[ae],ye=(te,Te)=>{L.beginPath(),K?L.arc(D+78,z+78,78-te,0,Math.PI*2):L.roundRect(D+te,z+te,156-2*te,156-2*te,Te)};if(_==="glow"){let te={care:["#8db6f6","#8ed9ea"],lab:["#ffb1a9","#ffd3b2"],pharmacy:["#9cb2fb","#b6c6ff"],revenue:["#b8a1f7","#d6bdfb"],operations:["#ffcf86","#ffe2b4"],insight:["#8edee2","#a9e9c9"],"it-suite":["#a3e29d","#c6edb1"],sentinel:["#f9b0d3","#d5c1fb"],myrecord:["#bab1f7","#d8cafb"]}[ae];[[te[0],-11,-10],[te[1],11,11]].forEach(([Te,Ne,Re])=>{let Ze=D+78+Ne,F=z+78+Re,we=L.createRadialGradient(Ze,F,0,Ze,F,74);we.addColorStop(0,Te+"4a"),we.addColorStop(.45,Te+"22"),we.addColorStop(.8,Te+"08"),we.addColorStop(1,Te+"00"),L.fillStyle=we,L.fillRect(Ze-74,F-74,148,148)})}else if(_==="tiles"){ye(0,40),L.save(),L.shadowColor="rgba(30,40,60,.16)",L.shadowBlur=16,L.shadowOffsetX=2,L.shadowOffsetY=7,L.fillStyle="rgba(255,255,255,.14)",L.fill(),L.restore(),L.save(),ye(0,40),L.clip(),ye(0,40),L.save(),L.translate(-2,-2.5),L.lineWidth=5,L.strokeStyle="rgba(255,255,255,.9)",L.stroke(),L.restore(),ye(0,40),L.save(),L.translate(2,2.5),L.lineWidth=5,L.strokeStyle="rgba(40,50,72,.16)",L.stroke(),L.restore();let te=15;L.beginPath(),K?(L.arc(D+78,z+78,78,0,Math.PI*2),L.moveTo(D+78+78-te,z+78),L.arc(D+78,z+78,78-te,0,Math.PI*2)):(L.roundRect(D,z,156,156,40),L.roundRect(D+te,z+te,156-2*te,156-2*te,26));let Te=L.createLinearGradient(D,z,D,z+156);Te.addColorStop(0,"rgba(255,255,255,.5)"),Te.addColorStop(.55,"rgba(244,247,252,.3)"),Te.addColorStop(1,"rgba(255,255,255,.42)"),L.fillStyle=Te,L.fill("evenodd"),L.restore(),ye(te,26),L.lineWidth=1.2,L.strokeStyle="rgba(70,80,96,.3)",L.stroke(),L.save(),L.translate(0,1.2),ye(te,26),L.lineWidth=1,L.strokeStyle="rgba(255,255,255,.75)",L.stroke(),L.restore();let Ne=L.createLinearGradient(D,z,D+156,z+156);Ne.addColorStop(0,"rgba(255,255,255,.7)"),Ne.addColorStop(.3,B+"30"),Ne.addColorStop(1,B+"99"),ye(1,39.5),L.lineWidth=2,L.strokeStyle=Ne,L.stroke()}if(!ee[ae])return;let he=new Path2D(ee[ae]),Oe=88/24.7,Fe=K?"nonzero":"evenodd",le=(te,Te,Ne)=>{L.save(),L.translate(D+34+te,z+34+Te),L.scale(Oe,Oe),Ne(),L.restore()};if(_==="glow"){L.save(),L.filter="blur(1.4px)",le(1.4,2.4,()=>{L.fillStyle="rgba(20,24,36,.28)",L.fill(he,Fe)}),L.restore();return}if(_==="glyphs")for(let te=3;te>=1;te--)le(te*.5,te*.75,()=>{L.fillStyle=te===3?"#050506":"#0a0b0d",L.fill(he,Fe)});le(0,0,()=>{let te=L.createLinearGradient(0,0,0,24.7);te.addColorStop(0,"#26272b"),te.addColorStop(1,"#0e0f11"),L.fillStyle=te,L.fill(he,Fe),L.save(),L.clip(he,Fe);let Te=L.createRadialGradient(6,4,0,6,4,16);Te.addColorStop(0,"rgba(255,255,255,.34)"),Te.addColorStop(.45,"rgba(255,255,255,.1)"),Te.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=Te,L.fillRect(0,0,24.7,24.7);let Ne=L.createLinearGradient(0,0,24.7,24.7);Ne.addColorStop(.3,"rgba(255,255,255,0)"),Ne.addColorStop(.36,"rgba(255,255,255,.12)"),Ne.addColorStop(.42,"rgba(255,255,255,0)"),L.fillStyle=Ne,L.fillRect(0,0,24.7,24.7),_==="glyphs"&&(L.lineJoin="round",L.save(),L.translate(.22,.26),L.lineWidth=.5,L.strokeStyle="rgba(0,0,0,.7)",L.stroke(he),L.restore(),L.save(),L.translate(-.18,-.2),L.lineWidth=.4,L.strokeStyle="rgba(255,255,255,.38)",L.stroke(he),L.restore()),L.restore()})}),X()},U+.8))("tiles"),De="tiles",We=j((_,L)=>{let X=window.__HPLAN;if(!X)return;let ee=X.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1050" ').replace(">","><style>*{fill:none;stroke:rgba(58,66,84,.42);stroke-linecap:round}</style>"),$=new Image;$.onload=()=>{_.drawImage($,0,0,W,S),L()},$.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ee)},U+.8);{let _=document.createElement("canvas");_.width=_.height=1024;let L=_.getContext("2d");L.fillStyle="#faf9f6",L.fillRect(0,0,1024,1024);let X=L.createRadialGradient(512,512,0,512,512,210);X.addColorStop(0,"rgba(255,206,176,.3)"),X.addColorStop(.5,"rgba(206,180,250,.13)"),X.addColorStop(.8,"rgba(206,180,250,.03)"),X.addColorStop(1,"rgba(250,249,246,0)"),L.fillStyle=X,L.fillRect(0,0,1024,1024);let ee=L.createRadialGradient(512,512,0,512,512,150);ee.addColorStop(0,"rgba(70,84,110,.22)"),ee.addColorStop(1,"rgba(70,84,110,0)"),L.fillStyle=ee,L.fillRect(0,0,1024,1024);let $=new ui(_);$.colorSpace=Wt;let ue=new $n(9e3,9e3);ue.translate(W/2,S/2,0);var Ye=new Dt(ue,new On({map:$,toneMapped:!1,side:_n}));Ye.matrixAutoUpdate=!1,u.add(Ye)}let ht=new At().makeScale(1,-1,1),ot=new At,ne=new At,re=(_,L)=>{ne.makeTranslation(0,0,L),_.matrix.copy(ht).multiply(ot).multiply(ne),_.matrixWorldNeedsUpdate=!0},Ce="",He=-1,Pe=0,Ke=!1,mt="",Xe=()=>{let _=window.__heroGlass,L=_?_.sp:0,X=oc(L,.3,.55);if(!(X>0&&n.style.visibility!=="hidden"&&!document.hidden)){Ke&&(Ke=!1,d.style.visibility="hidden",d.style.opacity=0,t.style.visibility="");return}Ke||(Ke=!0,d.style.visibility=""),d.style.opacity=X.toFixed(3),t.style.visibility=X>=1?"hidden":"";let $=i.getBoundingClientRect().width/a,ue=Math.min(1.25,Math.max(.5,$*(window.devicePixelRatio||1)));Math.abs(ue-Pe)>.02&&(Pe=ue,s.setPixelRatio(ue),s.setSize(a,o,!1));let ae=e.style.transform,ge=(()=>{let B=/translateZ\((-?[\d.]+)px\)/.exec((ts("gh1")||{}).style?ts("gh1").style.transform:"");return B?-parseFloat(B[1]):212})();(ae!==Ce||ge!==He)&&(Ce=ae,He=ge,ot.fromArray(new DOMMatrix(ae).toFloat64Array()),ce.forEach((B,ye)=>re(B,-ge*ye)),re(me,me.userData.z),re(We,-ge*2+We.userData.z),re(Ye,-ge*2-700));{let B=document.documentElement.dataset.theme==="dark";B!==Ye.userData.dk&&(Ye.userData.dk=B,s.setClearColor(B?14212068:16447990,1),Ye.material.color.setRGB(B?.718:1,B?.748:1,B?.842:1))}{let B=oc(L,.3,.7);me.material.opacity=B}We.material.opacity=oc(L,.35,.9),u.environmentRotation.y=ud-(L-1)*.6;let M=ae+"|"+ge+"|"+L.toFixed(4)+"|"+De+"|"+Ye.userData.dk+"|"+Pe;if(M===mt&&!r)return;mt=M,r=0;let x=s.getDrawingBufferSize(new Ae),D=Math.max(4,x.x*.5|0),z=Math.max(4,x.y*.5|0);(N.width!==D||N.height!==z)&&(C.setSize(D,z),N.setSize(D,z));let K=s.toneMapping;ce[0].visible=ce[1].visible=!1,me.visible=!1,s.setRenderTarget(C),s.render(u,g),ce[1].visible=!0,s.setRenderTarget(N),s.render(u,g),ce[0].visible=!0,me.visible=!0,s.setRenderTarget(null),s.render(u,g)},H=()=>{requestAnimationFrame(H),Xe()};return requestAnimationFrame(H),window.__stack3d={renderer:s,scene:u},!0}(function i(e){!sx()&&e<200&&setTimeout(()=>i(e+1),100)})(0);var No=class extends di{constructor(){super();let e=new Xn;e.deleteAttribute("uv");let t=new qi({side:tn}),n=new qi,s=new wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new dr(e,n,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Dt(e,Bs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Dt(e,Bs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Dt(e,Bs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Dt(e,Bs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Dt(e,Bs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Dt(e,Bs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bs(i){return new Mr({color:0,emissive:16777215,emissiveIntensity:i})}var fd=document.getElementById("fglass3d");fd&&rx(fd);function rx(i){let e=i.parentElement,t=matchMedia("(prefers-reduced-motion: reduce)").matches,n;try{n=new Ns({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{i.remove();return}n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),n.outputColorSpace=Wt,n.transmissionResolutionScale=.75,i.appendChild(n.domElement);let s=new di,r=new Di(n),a=new No;{let _=[[13.5,0,1,0],[-14.5,0,-1,0],[0,13,0,1],[0,-12,0,-1]],[L,X,ee,$]=_[2];[["#FFDCB1",-5.5],["#FB94C7",0],["#C09EFE",5.5]].forEach(([ue,ae])=>{let ge=new Dt(new Xn(1,1,1),new On({color:new it(ue).multiplyScalar(60)}));ge.position.set(L+($?ae:0),15,X+(ee?ae:0)),ge.scale.set(ee?.1:4.6,9,$?.1:4.6),a.add(ge)})}s.environment=r.fromScene(a,.04).texture,s.environmentRotation.set(.5,1.75,0),s.environmentIntensity=.34;let o=document.createElement("canvas"),l=o.getContext("2d"),c=new ui(o);c.colorSpace=Wt;let h=(H,_)=>{o.width=Math.max(2,Math.round(H)),o.height=Math.max(2,Math.round(_));let L=l.createLinearGradient(0,0,H*.34,_*.94);L.addColorStop(0,"#3f3429"),L.addColorStop(.45,"#7a7a72"),L.addColorStop(.75,"#6a6a64"),L.addColorStop(1,"#6b5f52"),l.fillStyle=L,l.fillRect(0,0,H,_);let X=(ee,$,ue,ae,ge)=>{l.save(),l.translate(ee,$),l.scale(ue,ae);let M=l.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,ge),M.addColorStop(.7,ge.replace(/[\d.]+\)$/,"0)")),M.addColorStop(1,ge.replace(/[\d.]+\)$/,"0)")),l.fillStyle=M,l.fillRect(-1,-1,2,2),l.restore()};X(H*.3,0,H*.45,_*.6,"rgba(176,130,90,1)"),X(H*.85,_*.35,H*.4,_*.6,"rgba(154,162,156,1)"),c.needsUpdate=!0},d=new fi({color:15988735,transmission:1,roughness:.03,thickness:60,ior:1.5,dispersion:.75,iridescence:.55,iridescenceIOR:1.3,iridescenceThicknessRange:[120,480],clearcoat:.55,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:1.8,attenuationColor:new it("#eef1f4"),attenuationDistance:900}),u=new si;u.rotation.y=-Math.PI/4,s.add(u);let f=d.clone();f.transparent=!0,f.opacity=.8;let g=34,y=[0,1,2].map(H=>{let _=new Dt(new Rn,H?d:f);return _.position.y=-g*H,u.add(_),_}),m=420,p=26,I=56,T=[[-m,-m+300,-m,m],[-m+300+p,m,-m,-p/2],[-m+300+p,m,p/2,m]],E=[[-m,m,-m,m],[-m,m,-m,m],[-m,m,-m,m]],R=(H,_,L)=>{let X=(L[0]+L[1])/2,ee=(L[2]+L[3])/2,$=(L[1]-L[0])/2,ue=(L[3]-L[2])/2,ae=Math.min(I,$,ue),ge=Math.abs(H-X)-$+ae,M=Math.abs(_-ee)-ue+ae;return Math.hypot(Math.max(ge,0),Math.max(M,0))+Math.min(Math.max(ge,M),0)-ae},C=(H,_,L)=>{let X=Math.max(L-Math.abs(H-_),0)/L;return Math.min(H,_)-X*X*L*.25},N=150,W=-m-40,S=(2*m+80)/N,v=new Float32Array((N+1)*(N+1)),U=(H,_)=>{for(let x=0;x<=N;x++)for(let D=0;D<=N;D++){let z=W+D*S,K=W+x*S,B=R(z,K,H[0]);for(let ye=1;ye<H.length;ye++)B=C(B,R(z,K,H[ye]),_);v[x*(N+1)+D]=B}let L=(x,D)=>v[D*(N+1)+x],X=new Map,ee=new Map,$=(x,D,z)=>(D*(N+2)+x)*2+z+1,ue=(x,D,z)=>{let K=$(x,D,z);if(!X.has(K)){let B=L(x,D),ye=z?L(x,D+1):L(x+1,D),he=B/(B-ye);X.set(K,z?[W+x*S,W+(D+he)*S]:[W+(x+he)*S,W+D*S])}return K},ae=(x,D)=>{(ee.get(x)||ee.set(x,[]).get(x)).push(D),(ee.get(D)||ee.set(D,[]).get(D)).push(x)};for(let x=0;x<N;x++)for(let D=0;D<N;D++){let z=(L(D,x)<0?1:0)|(L(D+1,x)<0?2:0)|(L(D+1,x+1)<0?4:0)|(L(D,x+1)<0?8:0);if(z===0||z===15)continue;let K=()=>ue(D,x,0),B=()=>ue(D+1,x,1),ye=()=>ue(D,x+1,0),he=()=>ue(D,x,1);if(z===5||z===10){let Oe=(L(D,x)+L(D+1,x)+L(D+1,x+1)+L(D,x+1))/4<0;z===5===Oe?(ae(he(),K()),ae(B(),ye())):(ae(he(),ye()),ae(K(),B()));continue}({1:[[he,K]],2:[[K,B]],3:[[he,B]],4:[[B,ye]],6:[[K,ye]],7:[[he,ye]],8:[[ye,he]],9:[[ye,K]],11:[[ye,B]],12:[[B,he]],13:[[B,K]],14:[[K,he]]})[z].forEach(([Oe,Fe])=>ae(Oe(),Fe()))}let ge=[],M=new Set;for(let x of ee.keys()){if(M.has(x))continue;let D=[],z=null,K=x;for(;K&&!M.has(K);){M.add(K),D.push(X.get(K));let B=ee.get(K),ye=B[0]!==z?B[0]:B[1];z=K,K=ye}D.length>8&&ge.push(D)}return ge},q=16,J=11,A=7,O=(H,_)=>{let L=U(H,_).map(ee=>new Ei(ee.map(([$,ue])=>new Ae($,-ue)))),X=new $i(L,{depth:q-2*A,bevelEnabled:!0,bevelThickness:A,bevelSize:J,bevelSegments:8,curveSegments:1});X.rotateX(-Math.PI/2),X.translate(0,-(q-2*A)-A,0),y.forEach(ee=>{if(ee.geometry!==X){let $=ee.geometry;ee.geometry=X,$&&!y.some(ue=>ue.geometry===$)&&$.dispose()}})},Q=new Yt(24,1,10,8e3),ce=6e3,j=new Dt(new $n(1,1),new On({map:c,toneMapped:!1,depthWrite:!1}));j.position.z=-ce,j.renderOrder=-1,Q.add(j),s.add(Q);let ve=()=>{let H=2*ce*Math.tan(Q.fov*Math.PI/360);j.scale.set(H*Q.aspect,H,1)},me=new V(250,-70,200),De=H=>{let _=.12+Math.sin(H*.05)*.05,L=(27+Math.sin(H*.037)*1.5)*Math.PI/180,X=870;Q.position.set(me.x+X*Math.cos(L)*Math.sin(_),me.y+X*Math.sin(L),me.z+X*Math.cos(L)*Math.cos(_)),Q.lookAt(me),u.position.set(110*Math.sin(H*.11),0,80*Math.sin(H*.083+1.3)),u.rotation.y=-Math.PI/4+.14*Math.sin(H*.067+.6)},We=6,Ye=4.5,ht=2*(We+Ye),ot=H=>H<.5?16*H**5:1-(-2*H+2)**5/2,ne="",re=H=>{let _=H%ht,L;return _<We?L=0:_<We+Ye?L=ot((_-We)/Ye):_<2*We+Ye?L=1:L=1-ot((_-2*We-Ye)/Ye),L},Ce=H=>{let _=T.map((ee,$)=>ee.map((ue,ae)=>ue+(E[$][ae]-ue)*H)),L=30+50*Math.sin(Math.PI*H),X=_.flat().map(ee=>ee.toFixed(1)).join()+L.toFixed(1);X!==ne&&(ne=X,O(_,L))},He=()=>{let H=e.clientWidth,_=e.clientHeight;!H||!_||(n.setSize(H,_,!1),n.domElement.style.width=H+"px",n.domElement.style.height=_+"px",Q.aspect=H/_,Q.updateProjectionMatrix(),ve(),h(H,_))};new ResizeObserver(He).observe(e),He();let Pe=0,Ke=performance.now(),mt=!1,Xe=()=>{n.render(s,Q)};Ce(0),De(0),Xe(),!t&&(new IntersectionObserver(H=>{mt=H[0].isIntersecting,Ke=performance.now()}).observe(i),n.setAnimationLoop(H=>{if(!mt||document.hidden)return;let _=Math.min(.1,(H-Ke)/1e3);_<1/30||(Ke=H,Pe+=_,Ce(re(Pe)),De(Pe),Xe())}),i.classList.add("on"),window.__fg={get t(){return Pe},get on(){return mt},seek:H=>{Pe=H,Ce(re(Pe)),De(Pe),Xe()}})}var ax="0.1.0";function pd(i,e){document.getElementById(i)||document.head.appendChild(Object.assign(e(),{id:i}))}function lc(){pd("lunar-glass-inter",()=>Object.assign(document.createElement("link"),{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"})),pd("lunar-glass-css",()=>Object.assign(document.createElement("style"),{textContent:cc})),pc();let i=document.querySelector('[data-lunar-glass="hero"]')||document.getElementById("glass-stage");!i||i.querySelector("#gx")||(i.setAttribute("data-lunar-glass","hero"),i.insertAdjacentHTML("afterbegin",hc),uc(),dc(i,{handover:i.dataset.handover,feather:i.dataset.feather}))}window.LunarGlass={version:ax,setTheme:Nr,mount:lc};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",lc):lc();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
