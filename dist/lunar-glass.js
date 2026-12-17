(()=>{var wc=`/* Lunar hero glass: scene styles, extracted from the v4 prototype (index.html). Everything is scoped to #gx,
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

`;var Lc=`
  <div id="gx" role="img" aria-label="An Assistant conversation printed on a slab of clear glass, seen close up as the camera slowly drifts and turns. A clinician asks for today\u2019s lab results, the Assistant returns them with three values flagged, and the results are added to the H&amp;P note. Sample patient.">
    <div id="stage"><div id="gbg"></div><div id="shade"></div><div class="grain" id="bgGrain"></div>
      <div id="world"><div id="cam"><div id="panel"></div></div></div>
      <div id="cursor"><svg width="34" height="44" viewBox="0 0 17 22"><path d="M1 1v17.2l4.3-4.1 2.9 6.6 2.9-1.3-2.9-6.4h6.1z" fill="#14161c" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg></div>
      <div id="fade"></div></div>
  </div>
  <div class="hero-fade" aria-hidden="true"></div>
<div class="hero-fade" aria-hidden="true"></div>`;function Tc(i,e){let t=S=>document.getElementById(S),n=(S,I)=>{let ge=window.__glassDebug;ge&&ge.log(S,I)},s=t("gx"),r=t("stage"),a=t("cam"),o=t("cursor"),l=t("panel"),c=(S,I=0,ge=1)=>Math.max(I,Math.min(ge,S)),h=S=>S<.5?4*S*S*S:1-Math.pow(-2*S+2,3)/2,u=S=>1-Math.pow(1-S,3),d=(S,I,ge)=>c((S-I)/(ge-I)),p=(S,I,ge,_e=.4)=>Math.min(d(S,I,I+_e),1-d(S,ge-_e,ge)),g=(S,I,ge)=>S+(I-S)*ge,M=Math.PI/180,m=(S,I)=>{let ge=parseInt(S.slice(1),16);return`rgba(${ge>>16},${ge>>8&255},${ge&255},${c(I,0,1).toFixed(3)})`},f=[{az:-46,el:22,floor:.22},{az:-40,el:55,floor:.1},{az:89,el:3,floor:.08},{az:156,el:50,floor:.22}].map(S=>Object.assign({on:1,glint:4,refl:2.5,size:1,floor:.6,glowR:380,tx:0,tz:0,beam:20,gglow:.6},S)),P=[["gSize",.4,2,1],["gInt",0,1.2,0],["gSpeed",0,4,1],["bgNoise",0,1,0],["light",.3,2.5,.9],["lightAz",-180,180,0],["lightTilt",-40,40,0],["under",0,.8,0],["spill",0,1,0],["tileRim",0,2,1],["haze",0,1.5,1],["tileFrost",0,30,0],["tintAmt",0,1,.5],["gNoise",0,1,0],["tileLift",0,2,1],["pvW",2,16,7],["pvB",0,14,5],["thick",.4,3,2],["round",0,1,1],["printSh",0,3,1]],T={};P.forEach(S=>T[S[0]]=S);let A=()=>{let S={pv:1,edge:"round",colours:["#b9c9cc","#dbc8fd","#fb94c7","#ffdcb1"],bg:"#fafafa",tint:"#d7e3ee",lights:{on:1,L:f.map(I=>Object.assign({},I))}};return P.forEach(I=>S[I[0]]=I[3]),S},O="lunarSiteGlass",w=A(),N=S=>{let I=A(),ge=0;return Object.entries(S||{}).forEach(([_e,Fe])=>{T[_e]&&typeof Fe=="number"?(I[_e]=c(Fe,T[_e][1],T[_e][2]),ge++):_e==="colours"&&Array.isArray(Fe)?(Fe.slice(0,4).forEach((gt,Be)=>{/^#[0-9a-f]{6}$/i.test(gt)&&(I.colours[Be]=gt)}),ge++):(_e==="bg"||_e==="tint")&&/^#[0-9a-f]{6}$/i.test(Fe)?(I[_e]=Fe,ge++):_e==="lights"&&Fe&&Array.isArray(Fe.L)?(I.lights={on:Fe.on?1:0,L:f.map((gt,Be)=>Object.assign({},gt,Fe.L[Be]||{}))},ge++):_e==="pv"?I.pv=Fe?1:0:_e==="edge"&&(Fe==="round"||Fe==="flat")&&(I.edge=Fe)}),[I,ge]};try{let S=JSON.parse(localStorage.getItem(O)||"null");S&&(w=N(S)[0])}catch{}let W=14,L=4,_='<svg viewBox="0 0 24 24"><defs><linearGradient id="agr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path fill="url(#agr)" d="M10 4c.5 4.4 3.1 7 7.5 7.5-4.4.5-7 3.1-7.5 7.5-.5-4.4-3.1-7-7.5-7.5 4.4-.5 7-3.1 7.5-7.5z"/><path fill="url(#agr)" d="M18.5 2c.2 1.7 1.2 2.7 2.9 2.9-1.7.2-2.7 1.2-2.9 2.9-.2-1.7-1.2-2.7-2.9-2.9 1.7-.2 2.7-1.2 2.9-2.9z"/></svg>',C,G,X;function j(){let S=`<div id="floor"><i id="uglow"></i><i id="under"></i><i id="floorP"></i></div>${[1,2].map(I=>`<div class="pl ghost" id="gh${I}"><div class="edge gedge" data-g="1"></div><div class="gface"><i class="gbev"></i></div>${I===2?`<div class="hplan" id="hplan">${Ge}</div>`:""}</div>`).join("")}<div class="pl" id="slab"><i id="spill"></i><div class="back"></div>`;for(let I=1;I<=L;I++)S+=`<div class="edge" data-e="${I}"></div>`;S+=`<div class="face" id="face"><i class="layer" id="frostL"></i><i class="layer" id="tintL"></i><i class="layer" id="blueL"></i><i class="layer" id="glossL"></i><i class="layer" id="reflL"></i><i class="layer grain" id="noiseL"></i><i class="layer" id="pvL"></i><i id="bevel"></i><i class="layer" id="crim"></i><i class="layer ring" id="ggL"></i><i class="layer ring" id="glintL"></i><div class="ui" id="ui"></div><div class="apps" id="apps">${window.__lunarApps||""}</div><i class="layer spec"><i id="spec"></i></i><i id="anchor"></i></div><div class="pl" id="key"></div></div>`,l.innerHTML=S,t("noiseL").style.backgroundImage=getComputedStyle(t("bgGrain")).backgroundImage,C=t("ui"),G=t("key"),X=t("anchor")}let E=(S,I,ge)=>{let _e=S.__w||(S.__w={});_e[I]!==ge&&(_e[I]=ge,I==="text"?S.textContent=ge:I[0]==="@"?S.setAttribute(I.slice(1),ge):I[0]==="-"?S.style.setProperty(I,ge):S.style[I]=ge)},U=S=>(+S).toFixed(3),de=(S,I)=>{let ge=S[0].slice(1);for(let _e=0;_e<S.length-1;_e++)if(I>=S[_e][0]){let Fe=S[_e+1],gt=h(d(I,S[_e][0],Fe[0]));ge=[g(S[_e][1],Fe[1],gt),g(S[_e][2],Fe[2],gt)]}return ge},Q=(S,I)=>c(S<I+.15?u(d(S,I-.04,I+.06)):1-u(d(S,I+.15,I+.45))),fe=1,Me=!0,Oe=0,Ye=1,Ke=!0,ct=0,st=0,ne=1920,oe=1080,Ce=0,He=(S,I,ge)=>{let _e=ge*M,Fe=Math.cos(_e),gt=Math.sin(_e),Be=0;for(let be of[-ne/2-S,ne/2-S])for(let St of[-oe/2-I,oe/2-I])Be=Math.max(Be,Math.abs(Fe*be+gt*St)/960,Math.abs(-gt*be+Fe*St)/540);return Be*1.01};function De(S,I,ge){if(E(o,"opacity",U(Me?I:0)),!Me||I<=0)return;X.style.left=S[0]+"px",X.style.top=S[1]+"px";let _e=s.getBoundingClientRect(),Fe=X.getBoundingClientRect(),gt=Fe.left-(_e.left+_e.width/2)-ct,Be=Fe.top-(_e.top+_e.height/2)-st,be=-Oe*M,St=960+(gt*Math.cos(be)-Be*Math.sin(be))/(Ye*fe),At=540+(gt*Math.sin(be)+Be*Math.cos(be))/(Ye*fe);o.style.transform=`translate(${(St-3).toFixed(1)}px,${(At-2).toFixed(1)}px) rotate(${(-Oe).toFixed(3)}deg) scale(${U(ge)})`}let et=()=>E(G,"transform",`translateZ(${((W+1)*w.thick+.8).toFixed(2)}px)`);function dt(S,I,ge,_e,Fe,gt,Be){let[be,St,At,je]=S.children,_t=9*I+2*ge,Ve=_t-_e*(_t+2),nt=Math.max(0,Ve);E(At,"opacity",U(I*(1-Fe))),E(je,"opacity",U(I*Fe)),E(At,"--p",U(_e)),[At,je].forEach(ft=>E(ft,"transform",`translateZ(${Ve.toFixed(2)}px) scale(${(1-_e*.025).toFixed(4)})`)),E(be,"opacity",U(I*c(nt/9)*gt)),E(be,"filter",`blur(${(3+nt).toFixed(1)}px)`),E(be,"transform",`translate(${(nt*.25).toFixed(1)}px,${(nt*.8).toFixed(1)}px) scale(${(.96+nt*.004).toFixed(3)})`),E(St,"opacity",U(I*(1-Fe*.6))),Be&&E(S,"--d",U(Fe)),[...St.children].forEach((ft,Lt)=>{E(ft,"transform",`translateZ(${(Ve*(Lt+1)/7).toFixed(2)}px)`),E(ft,"opacity",U(c(Math.abs(Ve)/3)*.8))})}let $e=(S,I,ge,_e)=>`<div class="abw" id="${S}"${I?` style="${I}"`:""}><i class="ash"></i><i class="ax">${"<b></b>".repeat(6)}</i><span class="abtn a">${ge}</span><span class="abtn b"><svg viewBox="0 0 24 24"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>${_e}</span></div>`,le='<div class="inp"><span class="ph">Ask the Assistant</span><span class="tx"></span><i class="caret"></i><i class="send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></i></div>',v=()=>{let S=I=>C.querySelector(I);return{ph:S(".ph"),tx:S(".tx"),caret:S(".caret"),send:S(".send"),sendSvg:S(".send svg"),ub:S(".ubub"),th:S(".think"),ths:S(".think span"),am:S(".amsg")}};function q(S,I,ge,_e,Fe,gt,Be,be){let St=I<Be+.1?Math.round(_e.length*c((I-Fe)/(gt-Fe))):0,At=ge*1.6%1<.55,je=I<Be?0:Math.sin(Math.PI*d(I,Be,Be+.3)),_t=u(d(I,Be+.05,Be+.55)),Ve=p(I,Be+.5,be,.25),nt=u(d(I,be,be+.6));E(S.tx,"text",_e.slice(0,St)),E(S.ph,"opacity",U(St?0:I>Be?d(I,Be+.2,Be+.5):1)),E(S.caret,"opacity",I>Fe-.3&&I<Be+.05&&(At||I>Fe&&I<gt)?"1":"0"),E(S.caret,"display",St||I>Fe-.3&&I<Be?"":"none"),E(S.send,"--on",U((St?1:0)*(1-d(I,Be+.2,Be+.4)))),E(S.sendSvg,"stroke",St?"var(--ink)":"#8a90a2"),E(S.send,"transform",`scale(${U(1-je*.12)})`),E(S.ub,"opacity",U(_t)),E(S.ub,"transform",`translateY(${((1-_t)*60).toFixed(1)}px)`),E(S.th,"opacity",U(Ve)),Ve>0&&E(S.ths,"backgroundPosition",`${(100-ge*60%200).toFixed(1)}% 0`),E(S.am,"opacity",U(nt)),E(S.am,"clipPath",`inset(-10% ${((1-nt)*100).toFixed(1)}% -10% 0)`)}let Y="Show today\u2019s CBC and BMP results",ce=[["Hemoglobin","10.2 g/dL","12.0\u201315.5","Low"],["WBC","13.8 K/\xB5L","4.5\u201311.0","High"],["Platelets","245 K/\xB5L","150\u2013400",""],["Sodium","138 mmol/L","135\u2013145",""],["Potassium","3.2 mmol/L","3.5\u20135.1","Low"]],ee={name:"asst",dur:10.65,cam:{aim:[1330,375],s:.96,ry:0,rx:38,rz:13,px:600,py:525},html:()=>`<div class="as-ico">${_}</div><div class="as-title">Assistant</div><div class="pcap"><b>Maria Lopez</b><span>Mar-14-1958</span><span>MRN 00482913</span><span class="age">68y F</span></div><div class="hdiv" style="top:170px"></div><div class="ubub">${Y}</div><div class="think"><i class="av2">${_}</i><span>Pulling today\u2019s results\u2026</span></div><div class="amsg"><i class="av2">${_}</i><p>Here are Maria\u2019s results from this morning. Three values are outside the reference range.</p></div><div class="lab"><div class="lt">CBC and BMP<span>Collected Dec-10-2026 06:40a</span></div><div class="lr lh"><span>Test</span><span>Result</span><span>Range</span><span>Flag</span></div>`+ce.map(([S,I,ge,_e])=>`<div class="lr"><span>${S}</span><span>${I}</span><span class="rg">${ge}</span>${_e?`<span class="fl">${_e}</span>`:"<span></span>"}</div>`).join("")+'</div><div class="conf">Inserted under Results in the H&amp;P note</div>'+le,key:()=>$e("abw","",'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M12 10v6"/></svg>Add results to H&amp;P note',"Added to H&amp;P note"),bind:()=>Object.assign(v(),{lab:C.querySelector(".lab"),rows:[...C.querySelectorAll(".lr:not(.lh)")],conf:C.querySelector(".conf"),btn:t("abw")}),render(S,I,ge){let Fe=u(d(I,5.4,6.2)),gt=u(d(I,6.6,7.3)),Be=p(I,8.8,10.2,.3),be=Q(I,9.35),St=u(d(I,9.35+.2,9.35+.6)),At=u(d(I,9.35+.6,9.35+1.2));q(S,I,ge,Y,.8,3,3.3,5),E(S.lab,"opacity",U(Fe)),E(S.lab,"transform",`translateY(${((1-Fe)*24).toFixed(1)}px)`),S.rows.forEach((je,_t)=>{let Ve=u(d(I,5.8+_t*.12,6.2+_t*.12));E(je,"opacity",U(Ve)),E(je,"transform",`translateY(${((1-Ve)*10).toFixed(1)}px)`)}),E(S.conf,"opacity",U(At)),E(S.conf,"transform",`translateX(${((1-At)*-12).toFixed(1)}px)`),et(),dt(S.btn,gt,Be,be,St,.3*(1-St*.85),!0),De(de([[7.2,1250,1080],[8.7,380,837],[9.1,344,824],[10,348,828],[11.4,900,1090]],I),p(I,7.2,11.6,.4),1-be*.12)}},Te=[["C-18272","$7,842.63"],["C-56856","$18,967.41"],["C-736211","$52,384.77"],["C-98362","$5,276.84"],["C-562119","$8,967.41"],["C-56888","$12,822.00"],["C-52561","$7,299.20"]],$=[1,1,.44,.38,.32,.2,.11],D=170,b=96,x=[84,420,800],R={d:"linear-gradient(90deg,transparent 30%,color-mix(in srgb,var(--critical) 15%,transparent) 80%,color-mix(in srgb,var(--critical) 6%,transparent))",w:"linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 13%,transparent),color-mix(in srgb,var(--a-lav) 16%,transparent) 55%,color-mix(in srgb,var(--a-pink) 8%,transparent))",s:"linear-gradient(90deg,color-mix(in srgb,var(--a-cyan) 10%,transparent),color-mix(in srgb,var(--success) 15%,transparent) 55%,transparent 95%)"},B={d:"linear-gradient(var(--a-pink),var(--critical))",w:"linear-gradient(var(--a-cyan),var(--a-lav),var(--a-pink))",s:"linear-gradient(var(--a-cyan),var(--success))"},J={name:"claims",dur:11.25,cam:{aim:[1370,250],s:.7,ry:-10,rx:30,rz:-5,px:620,py:360},html:()=>`<div class="hd" style="left:${x[0]}px">Claims</div><div class="hd" style="left:${x[1]}px">Billed</div><div class="hd" style="left:${x[2]}px">Status</div><div class="hdiv" style="top:162px"></div>`+Te.map(([S,I],ge)=>`<div class="row"><i class="glow"></i><i class="acc"></i><span class="c" style="left:${x[0]}px">${S}</span><span class="c" style="left:${x[1]}px">${I}</span><span class="c st">${ge===1?'<i class="tagbg"></i><span class="skel"><i></i></span><span class="w-den">Denied</span><span class="pill">Working</span><span class="pill">Submitted</span><i class="tagsh"></i><i class="tagx">'+"<b></b>".repeat(7)+"</i>":""}</span>${ge===1?"":`<span class="pill" style="left:${x[2]}px">Paid</span>`}<i class="div"></i></div>`).join("")+["Identifying Issues","Fixing Issues","Resubmitting Claim","Revised Claim Submitted"].map(S=>`<div class="cap">${S}</div>`).join("")+'<svg id="beat" viewBox="0 0 160 70"><defs><linearGradient id="bgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".5" stop-color="#C09EFE"/><stop offset="1" stop-color="#FB94C7"/></linearGradient></defs><path d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="rgba(30,38,54,.10)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path id="beatP" d="M0 35H52L62 12L78 60L92 22L100 35H160" fill="none" stroke="url(#bgC)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="300" stroke-dasharray="120 300"/></svg><svg id="chk" viewBox="0 0 70 70"><defs><linearGradient id="cgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset="1" stop-color="#2f9e6e"/></linearGradient></defs><circle id="chkC" cx="35" cy="35" r="27" fill="none" stroke="url(#cgC)" stroke-width="3.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 35 35)"/><path id="chkP" d="M24 36l8 8 15-17" fill="none" stroke="#2f9e6e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>',key:()=>'<div class="row" id="krow"><span class="c st" id="kst"></span></div>',bind(){let S=[...C.querySelectorAll(".row")],I=[...S[1].querySelectorAll(".st>*")],[ge,,_e,,,Fe,gt]=I;t("kst").append(Fe,gt,ge,_e);let Be=()=>t("kst").style.setProperty("--pw",Math.ceil(_e.scrollWidth)+48+"px");return Be(),document.fonts&&document.fonts.ready.then(Be),{rows:S,parts:I,caps:[...C.querySelectorAll(".cap")],krow:t("krow"),gl:S[1].querySelector(".glow"),ac:S[1].querySelector(".acc"),beat:t("beat"),beatP:t("beatP"),chk:t("chk"),chkC:t("chkC"),chkP:t("chkP")}},render(S,I){I=I<2.6?I:I+3.6;let ge=h(d(I,6.6,7.6)),_e=h(d(I,7.6,8.7)),Fe=Math.sin(Math.PI*d(I,7.5,8.8))*80,gt=Math.sin(Math.PI*d(I,7.6,8.7)),Be=5.2,be=0,St=I<Be+.2?u(d(I,Be-.04,Be+.05)):1-u(d(I,Be+.2,Be+.5))-Math.sin(Math.PI*d(I,Be+.4,Be+.62))*.12;et(),S.rows.forEach((Wt,kt)=>{let bn=D+kt*b-b*ge,pn=$[kt],bi=0;kt===0&&(pn*=1-ge),kt===1&&(bn+=2*b*_e,bi=Fe-be*4),(kt===2||kt===3)&&(bn-=b*_e,pn=g(pn,kt===2?.4:.34,_e)*(1-gt*.6)),kt>=4&&(bn-=b*_e,pn*=1-_e),E(Wt,"transform",`translate3d(0,${bn.toFixed(1)}px,${bi.toFixed(2)}px)`),E(Wt,"opacity",U(pn)),kt===1&&E(S.krow,"transform",`translate3d(0,${bn.toFixed(1)}px,0)`)});let[At,je,_t,Ve,nt,ft,Lt]=S.parts,fn=0,ut=c(be),zt=10*u(fn),Ct=zt-be*(zt+3),bt=Math.max(0,Ct);E(At,"--p",U(ut)),E(At,"transform",`translateY(-50%) translateZ(${Ct.toFixed(2)}px) scale(${(1-ut*.02).toFixed(4)})`),E(_t,"transform",`translateY(-50%) translateZ(${(Ct+.6).toFixed(2)}px) scale(${(1-be*.05).toFixed(4)})`),E(ft,"opacity",U(fn*c(bt/10)*.32)),E(ft,"filter",`blur(${(3+bt*.9).toFixed(1)}px)`),E(ft,"transform",`translateY(-50%) translate(${(bt*.25).toFixed(2)}px,${(bt*.7).toFixed(2)}px) translateZ(.3px) scale(${(.96+bt*.004).toFixed(4)})`),E(Lt,"opacity",U(fn)),[...Lt.children].forEach((Wt,kt)=>{E(Wt,"transform",`translateZ(${(Ct*(kt+1)/(Lt.children.length+1)).toFixed(2)}px)`),E(Wt,"opacity",U(c(Math.abs(Ct)/3)*(Ct<0?.9:.7)))}),E(je,"opacity",U(1-d(I,1.5,1.8))),I<1.9&&E(je.firstChild,"left",(-60+I*170%180).toFixed(0)+"px");let rt=(Wt,kt,bn)=>{let pn=u(d(I,kt,kt+.45));E(Wt,"opacity",U(Math.min(d(I,kt,kt+.12),1-d(I,bn,bn+.2)))),E(Wt,"clipPath",`inset(-20% ${(100-pn*100).toFixed(1)}% -20% 0)`)};rt(_t,1.6,10.1),rt(Ve,10.3,13.5),rt(nt,13.7,99),E(At,"opacity",_t.__w.opacity),E(At,"clipPath",d(I,1.6,2.05)>=1?"none":_t.__w.clipPath);let ye=p(I,1.6,10.3,.5),te=p(I,10.2,13.8,.5),me=d(I,13.6,14.2),ae=me>0?"s":te>0&&I>10.2?"w":"d",ht=ae==="s"?me:ae==="w"?te:ye;E(S.gl,"background",R[ae]),E(S.gl,"opacity",U(ht)),E(S.ac,"background",B[ae]),E(S.ac,"opacity",U(ht)),[[8.5,10.2],[10.2,12.2],[12.2,13.6],[13.6,99]].forEach(([Wt,kt],bn)=>{let pn=S.caps[bn],bi=u(d(I,Wt,Wt+.5));E(pn,"opacity",U(Math.min(d(I,Wt,Wt+.25),1-d(I,kt-.25,kt)))),E(pn,"clipPath",`inset(-20% ${((1-bi)*50).toFixed(1)}% -20% ${((1-bi)*50).toFixed(1)}%)`),E(pn,"transform",`translateY(${((1-bi)*8).toFixed(1)}px)`)});let Vt=p(I,8.5,13.7,.3);E(S.beat,"opacity",U(Vt)),Vt>0&&E(S.beatP,"strokeDashoffset",(120-I*190%420).toFixed(1)),E(S.chk,"opacity",U(d(I,13.8,14.1))),E(S.chkC,"strokeDashoffset",(100-100*u(d(I,13.8,14.6))).toFixed(1)),E(S.chkP,"strokeDashoffset",(100-100*u(d(I,14.4,14.9))).toFixed(1)),De([0,0],0,1)}},H="What\u2019s our average AR days over the last 12 months?",we=["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],he=[2025,2026,2026,2026,2026,2026,2026,2026,2026,2026,2026,2026],Se=[52.4,51,50.3,49.1,47.8,46.9,46.1,45.2,44.6,43.1,41.8,40.2],Ee=45,ie=46,ve=10,We=846,Re=272,Ie=36,Ze=56,F=S=>ie+S*We/11,se=S=>ve+(Ze-S)/(Ze-Ie)*Re,ue=Se.map((S,I)=>`${I?"L":"M"}${F(I).toFixed(1)} ${se(S).toFixed(1)}`).join(""),pe=180,xe=530,re={name:"chart",dur:11.5,cam:{aim:[1450,330],s:.86,ry:-22,rx:18,rz:5,px:640,py:560},html:()=>`<div class="as-ico">${_}</div><div class="as-title">Assistant</div><div class="ctx"><i></i><b>Revenue</b><span>All facilities</span></div><div class="hdiv" style="top:170px"></div><div class="ubub">${H}</div><div class="think"><i class="av2">${_}</i><span>Calculating AR days by month\u2026</span></div><div class="amsg"><i class="av2">${_}</i><p>Average AR days fell from 52.4 to 40.2 over the last 12 months, and have been under the 45-day target since August.</p></div><div class="chart"><div class="ct">Average AR days by month</div><div class="cs">Dec-2025 to Nov-2026 \xB7 Sample data</div><div class="chv"><span class="hv">40.2</span><small>days</small></div><div class="dl">12.2 fewer than Dec-2025</div><svg class="plot" viewBox="0 0 906 322"><defs><linearGradient id="lgC" x1="0" x2="1"><stop offset="0" stop-color="#64D8EA"/><stop offset=".55" stop-color="#8a7cf6"/><stop offset="1" stop-color="#C09EFE"/></linearGradient><linearGradient id="laC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C09EFE" stop-opacity=".22"/><stop offset="1" stop-color="#64D8EA" stop-opacity="0"/></linearGradient></defs>`+[40,45,50,55].map(S=>`<line class="gl" x1="${ie}" x2="${ie+We}" y1="${se(S)}" y2="${se(S)}"/><text x="${ie-12}" y="${se(S)+5}" text-anchor="end">${S}</text>`).join("")+`<line class="tg" x1="${ie}" x2="${ie+We}" y1="${se(Ee)}" y2="${se(Ee)}"/><text x="${ie+8}" y="${se(Ee)-10}">Target 45 days</text>`+we.map((S,I)=>`<text x="${F(I)}" y="${ve+Re+30}" text-anchor="middle">${S}</text>`).join("")+`<path class="area" d="${ue}L${F(11)} ${ve+Re}L${F(0)} ${ve+Re}Z" fill="url(#laC)"/><line class="xh" x1="0" x2="0" y1="${ve}" y2="${ve+Re}" opacity="0"/><path class="ln" d="${ue}" stroke="url(#lgC)" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`+Se.map((S,I)=>`<circle class="pt" cx="${F(I)}" cy="${se(S)}" r="5" stroke="${I<6?"#7fb8f0":"#9d8cf8"}" opacity="0"/>`).join("")+'<circle class="hp" r="8" fill="#8a7cf6" stroke="#fff" stroke-width="3" opacity="0"/></svg><div class="ctip"><b></b><span></span></div></div>'+le,key:()=>"",bind:()=>{let S=I=>C.querySelector(I);return Object.assign(v(),{card:S(".chart"),ln:S(".ln"),area:S(".area"),pts:[...C.querySelectorAll(".pt")],hv:S(".hv"),dl:S(".dl"),xh:S(".xh"),hp:S(".hp"),tip:S(".ctip"),tipB:S(".ctip b"),tipS:S(".ctip span")})},render(S,I,ge){q(S,I,ge,H,.8,3.2,3.5,5.2);let _e=u(d(I,5.6,6.4)),Fe=h(d(I,6.3,8)),gt=de([[8,1250,1090],[8.9,pe+F(6),xe+se(Se[6])+40],[10.8,pe+F(11),xe+se(Se[11])+40],[12.2,pe+F(11)+2,xe+se(Se[11])+42]],I),Be=p(I,8.8,12.9,.25),be=c(Math.round((gt[0]-pe-ie)/(We/11)),0,11);E(S.card,"opacity",U(_e)),E(S.card,"transform",`translateY(${((1-_e)*24).toFixed(1)}px)`),E(S.ln,"strokeDashoffset",(100-Fe*100).toFixed(2)),E(S.area,"clipPath",`inset(0 ${((1-Fe)*100).toFixed(1)}% 0 0)`),S.pts.forEach((St,At)=>E(St,"opacity",Fe*11>=At-.01?"1":"0")),E(S.hv,"text",g(Se[0],Se[11],Fe).toFixed(1)),E(S.dl,"opacity",U(d(I,7.6,8.1))),E(S.xh,"@x1",F(be)),E(S.xh,"@x2",F(be)),E(S.xh,"@opacity",U(Be)),E(S.hp,"@cx",F(be)),E(S.hp,"@cy",se(Se[be])),E(S.hp,"@opacity",U(Be)),E(S.tipB,"text",Se[be].toFixed(1)+" days"),E(S.tipS,"text",`${we[be]}-${he[be]}`),E(S.tip,"transform",be>=10?"translate(calc(-100% + 28px),-100%)":"translate(-50%,-100%)"),E(S.tip,"opacity",U(Be)),E(S.tip,"left",30+F(be)+"px"),E(S.tip,"top",118+se(Se[be])-18+"px"),De(gt,p(I,8,13,.4),1)}},ke=[["Lisinopril 10 mg","Once daily"],["Metformin 500 mg","Twice daily"],["Atorvastatin 40 mg","Nightly"],["Aspirin 81 mg","Once daily"],["Furosemide 20 mg","Once daily"],["Pantoprazole 40 mg","Before breakfast"]],qe=2,Et=256,yt=92,Ht=[84,430,690,974],un=["Allopurinol 100 mg tablet","Amlodipine 5 mg tablet","Atenolol 25 mg tablet","Atorvastatin 40 mg tablet","Azithromycin 250 mg tablet"],Bs=["Atorvastatin 10 mg tablet","Atorvastatin 20 mg tablet","Atorvastatin 40 mg tablet","Atorvastatin 80 mg tablet"],Ni=2,ks="ator",Vn=Et+qe*yt+46,ns=Et+qe*yt+82,$t=[7.35,9.95,11.95],zs={name:"mr",dur:13.25,cam:{aim:[1290,360],s:.9,ry:0,rx:46,rz:21,px:660,py:500},html:()=>`<div class="mr-ico"><svg viewBox="0 0 24 24"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M12 7.3v9.4" transform="rotate(-35 12 12)"/></svg></div><div class="mr-title">Discharge med rec</div><div class="mr-stat"><i class="av3">${_}</i><span class="s1">Assistant is checking each medication\u2026</span><span class="s2">5 of 6 matched \xB7 1 needs review</span><span class="s3">All 6 matched</span><span class="s4">Reconciled \xB7 ready for discharge</span></div><div class="pcap"><b>Daniel Okoro</b><span>Jul-02-1961</span><span>MRN 00519274</span><span class="age">65y M</span></div><div class="hdiv" style="top:186px"></div><div class="hd" style="top:214px;left:${Ht[0]}px">Home medication</div><div class="hd" style="top:214px;left:${Ht[1]}px">Dose and frequency</div><div class="hd" style="top:214px;left:${Ht[2]}px">Discharge order</div><div class="hd" style="top:214px;left:${Ht[3]}px">Status</div><div class="hdiv" style="top:250px"></div>`+ke.map(([S,I],ge)=>`<div class="row mrow" style="top:${Et+ge*yt}px;height:${yt}px"><i class="glow"></i><i class="scan"></i><span class="c" style="left:${Ht[0]}px;font-size:27px">${S}</span><span class="c" style="left:${Ht[1]}px;font-size:24px;color:#5b6075">${I}</span>`+(ge===qe?`<span class="fld" style="left:${Ht[2]}px"><span class="fph">Select medication</span><span class="ftx"></span><i class="caret"></i><i class="chev"><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></i></span>`:`<span class="c" style="left:${Ht[2]}px;font-size:24px">Continue</span>`)+`<i class="okc" style="left:${Ht[3]+6}px"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-8.8" pathLength="100"/></svg></i>${ge===qe?`<span class="warn" style="left:${Ht[3]}px">Needs match</span>`:""}${ge<ke.length-1?`<i class="div" style="top:${yt}px"></i>`:""}</div>`).join("")+'<div class="mr-sum">6 home medications</div><div class="conf mr-conf">Saved to the discharge medication list</div>',key:()=>`<div class="pop" id="pop"><i class="popsh"></i><div class="popb">${un.map(S=>`<div class="opt o0">${S}</div>`).join("")}${Bs.map(S=>`<div class="opt o1">${S.replace(/^Ator/,"<b>Ator</b>")}</div>`).join("")}</div></div>`+$e("dbw","left:936px;top:838px;width:180px","Done","Reconciled"),bind:()=>{let S=[...C.querySelectorAll(".mrow")],I=_e=>C.querySelector(_e),ge=t("pop");return{rows:S,scans:S.map(_e=>_e.querySelector(".scan")),oks:S.map(_e=>_e.querySelector(".okc")),warn:I(".warn"),fld:I(".fld"),fph:I(".fph"),ftx:I(".ftx"),caret:I(".fld .caret"),glow:S[qe].querySelector(".glow"),s:[I(".s1"),I(".s2"),I(".s3"),I(".s4")],conf:I(".mr-conf"),pop:ge,popsh:ge.firstChild,popb:ge.querySelector(".popb"),o0:[...ge.querySelectorAll(".o0")],o1:[...ge.querySelectorAll(".o1")],btn:t("dbw")}},render(S,I,ge){let _e=bt=>1.2+bt*.65,Fe=u(d(I,$t[0]+.08,$t[0]+.4))*(1-u(d(I,$t[1]+.1,$t[1]+.4))),gt=Math.round(ks.length*c((I-7.9)/.9)),Be=u(d(I,8.1,8.6)),be=I>$t[1]+.1,St=p(I,$t[0],$t[1]+.25,.15),At=p(I,9.5,$t[1]+.1,.15),je=u(d(I,$t[1]+.3,$t[1]+.7)),_t=Q(I,$t[2]),Ve=Math.max(Q(I,$t[0]),Q(I,$t[1]),_t),nt=[[.8,4.8],[4.8,10.4],[10.4,12.2],[12.25,99]];S.rows.forEach((bt,rt)=>{let ye=d(I,_e(rt)-.55,_e(rt)+.05),te=p(I,_e(rt)-.55,_e(rt)+.15,.15);E(S.scans[rt],"opacity",U(te)),te>0&&E(S.scans[rt],"backgroundPosition",`${(100-ye*100).toFixed(1)}% 0`);let me=rt===qe?je:u(d(I,_e(rt),_e(rt)+.35));E(S.oks[rt],"opacity",U(me)),E(S.oks[rt],"--k",U(me)),E(S.oks[rt],"transform",`scale(${(.7+.3*me).toFixed(3)})`)});let ft=u(d(I,_e(qe),_e(qe)+.35))*(1-je);E(S.warn,"opacity",U(ft)),E(S.warn,"transform",`scale(${(.85+.15*Math.min(1,ft*1.5)).toFixed(3)})`),E(S.glow,"background","linear-gradient(90deg,color-mix(in srgb,var(--a-peach) 28%,transparent),color-mix(in srgb,var(--a-pink) 10%,transparent) 60%,transparent)"),E(S.glow,"opacity",U(ft*.9)),E(S.fld,"--f",U(St)),E(S.fld,"--w",U(ft*(1-St)));let Lt=be?Bs[Ni].replace(" tablet",""):I>7.9?ks.slice(0,gt):"";E(S.ftx,"text",Lt),E(S.fph,"opacity",Lt?"0":"1"),E(S.fph,"text",St>.5&&!be?"Search medications":"Select medication"),E(S.caret,"display",St>.5&&!be?"":"none"),E(S.caret,"opacity",ge*1.6%1<.55||I>7.9&&I<8.9?"1":"0"),S.s.forEach((bt,rt)=>{let ye=p(I,nt[rt][0],nt[rt][1],.25);E(bt,"opacity",U(ye)),E(bt,"transform",`translateY(${((1-Math.min(1,ye*2))*8).toFixed(1)}px)`)}),S.s[0].__w.opacity!=="0.000"&&E(S.s[0],"backgroundPosition",`${(100-ge*60%200).toFixed(1)}% 0`),E(S.conf,"opacity",U(u(d(I,$t[2]+.6,$t[2]+1.2)))),et();let fn=18*Fe;E(S.pop,"opacity",U(Fe)),E(S.pop,"transform",`translateZ(${fn.toFixed(2)}px) translateY(${((1-Fe)*-10).toFixed(1)}px)`),E(S.popsh,"transform",`translateZ(${(-fn).toFixed(2)}px) translate(${(fn*.4).toFixed(1)}px,${(fn*1.1).toFixed(1)}px)`),E(S.popsh,"filter",`blur(${(6+fn*.8).toFixed(1)}px)`),S.o0.forEach(bt=>{E(bt,"opacity",U(1-Be)),E(bt,"display",Be>.98?"none":"")}),S.o1.forEach((bt,rt)=>{E(bt,"opacity",U(Be)),E(bt,"display",Be<.02?"none":""),bt.classList.toggle("hl",rt===Ni&&At>.5)}),E(S.popb,"height",8+54*(Be>.5?Bs.length:un.length)+8+"px");let ut=u(d(I,5,5.6)),zt=p(I,11.4,12.6,.3),Ct=u(d(I,$t[2]+.2,$t[2]+.6));dt(S.btn,ut,zt,_t,Ct,.35,!1),De(de([[6.2,1250,1090],[7.1,760,Vn+6],[9,762,Vn+8],[9.7,800,ns+8+Ni*54+30],[10.2,802,ns+8+Ni*54+32],[11.5,1010,878],[12.3,1012,876],[13.6,1250,1100]],I),p(I,6.2,13.6,.4),1-Ve*.12)}},Kn=42,Nr=14,_i=1200,is=1050,Or=600,Ho=525,Vs=1.4,Wo=27;function Xo(){let S=w.colours;s.style.setProperty("--ground",w.bg==="#fafafa"?"color-mix(in srgb,#fafafa,#faf9f6 calc(var(--warm,0) * 100%))":w.bg),s.style.setProperty("--rim",w.tileRim),s.style.setProperty("--printSh",w.printSh),t("bgGrain").style.opacity=w.bgNoise*.6,t("noiseL").style.opacity=w.gNoise*.5,t("bgGrain").style.display=w.bgNoise?"":"none",t("noiseL").style.display=w.gNoise?"":"none",t("gbg").style.display="none";let I=w.haze;t("tintL").style.background=`linear-gradient(180deg,rgba(255,255,255,${.16*w.light*I}),rgba(255,255,255,0) 18%,rgba(255,255,255,0) 86%,rgba(255,255,255,${.08*w.light*I})),${m(w.tint,w.tintAmt*.16*I)}`,l.querySelector(".back").style.background=`linear-gradient(160deg,rgba(255,255,255,${(.1*I).toFixed(3)}),rgba(220,228,242,${(.06*I).toFixed(3)}))`;let ge=w.tileFrost;t("frostL").style.backdropFilter=t("frostL").style.webkitBackdropFilter=ge>0?`blur(${ge}px)`:"none",t("frostL").style.background=ge>0?`rgba(255,255,255,${Math.min(.3,ge*.012)})`:"none";let _e=w.pv?w.pvW*4:0,Fe=t("pvL");Fe.style.display=w.pv?"":"none",Fe.style.padding=_e+"px",Fe.style.opacity=Math.min(1,w.pvB/5)*(.45+w.pvB*.04)*Math.min(1,I),Fe.style.backdropFilter=Fe.style.webkitBackdropFilter="none";let gt=w.pv?_e:14,Be=Math.min(Nr,Kn-gt);if(Object.assign(t("bevel").style,{inset:gt+"px",borderRadius:Be+"px"}),w.pv){let ut=_i-2*_e,zt=is-2*_e,Ct=(rt,ye,te,me,ae)=>`M${rt+ae} ${ye}h${te-2*ae}a${ae} ${ae} 0 0 1 ${ae} ${ae}v${me-2*ae}a${ae} ${ae} 0 0 1 ${-ae} ${ae}h${-(te-2*ae)}a${ae} ${ae} 0 0 1 ${-ae} ${-ae}v${-(me-2*ae)}a${ae} ${ae} 0 0 1 ${ae} ${-ae}z`,bt=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${_i}' height='${is}'><path fill-rule='evenodd' d='${Ct(0,0,_i,is,Kn)}${Ct(_e,_e,ut,zt,Be)}'/></svg>`)}")`;Object.assign(Fe.style,{padding:0,webkitMask:`${bt} 0 0/100% 100% no-repeat`,mask:`${bt} 0 0/100% 100% no-repeat`})}t("under").style.display=w.under?"":"none",t("spill").style.display=w.spill?"":"none",t("frostL").style.display=w.tileFrost?"":"none",t("under").style.opacity=w.under*1.1,t("under").style.background=`linear-gradient(120deg,${S[0]},${S[1]} 38%,${S[2]} 70%,${S[3]})`,t("spill").style.opacity=w.spill,t("spill").style.background=`conic-gradient(from 200deg,${S[0]},${S[1]},${S[2]},${S[3]},${S[0]})`;let be=w.lights.on,St=[],At=[],je=[],_t=[],Ve=[1730,1470,3170,2760];w.lights.L.forEach((ut,zt)=>{let Ct=S[zt],bt=ut.az*M,rt=ut.el*M,ye=be&&ut.on,te=Math.sin(bt),me=Math.cos(bt),ae=420*Math.cos(rt),ht=Or+(ut.tx-te*ae)*Vs,Vt=Ho+(ut.tz-me*ae)*Vs,Wt=ut.glowR*2*Vs;if(ye&&ut.floor>0){let mn=c(ut.floor*1.1),yn=Wt/2,Ko=ht+1800,jo=Vt+1500;_t.push([Ko,jo,yn,`${m(Ct,.9*mn)} 0px,${m(Ct,.35*mn)} ${(.35*yn).toFixed(0)}px,${m(Ct,0)} ${(.7*yn).toFixed(0)}px`]),Ve[0]=Math.min(Ve[0],Ko-.7*yn),Ve[1]=Math.min(Ve[1],jo-.7*yn),Ve[2]=Math.max(Ve[2],Ko+.7*yn),Ve[3]=Math.max(Ve[3],jo+.7*yn)}if(!ye)return;let kt=Math.atan2(te,-me)/M,bn=ut.beam*1.4,pn=(mn,yn)=>zt===2?`conic-gradient(from ${kt-mn}deg at 50% 50%,${m("#FFDCB1",0)} 0deg,${m("#FFDCB1",yn*.5)} ${mn*.45}deg,${m("#FB94C7",yn*.45)} ${mn*.85}deg,${m("#C09EFE",yn*.45)} ${mn*1.25}deg,${m("#64D8EA",yn*.4)} ${mn*1.6}deg,${m("#64D8EA",0)} ${2*mn}deg,transparent ${2*mn}deg)`:`conic-gradient(from ${kt-mn}deg at 50% 50%,${m(Ct,0)} 0deg,${m(Ct,yn)} ${mn}deg,${m(Ct,0)} ${2*mn}deg,transparent ${2*mn}deg)`;St.push(pn(bn,ut.glint/4)),At.push(pn(bn*3,ut.gglow*.55));let bi=50+te*46,Fd=50+me*46;je.push(`radial-gradient(${34*ut.size}% ${28*ut.size}% at ${bi}% ${Fd}%,${m(Ct,ut.refl*.07*(.4+Math.sin(rt)*.6))},transparent 70%)`)});{let[ut,zt,Ct,bt]=Ve.map(Math.round),rt=w.tileLift,ye=t("floorP"),te=`radial-gradient(720px 645px at ${2450-ut}px ${2115-zt}px,rgba(28,36,54,${(.13*rt).toFixed(3)}) 62%,rgba(28,36,54,${(.05*rt).toFixed(3)}) 82%,rgba(28,36,54,0) 100%)`;Object.assign(ye.style,{left:ut+"px",top:zt+"px",width:Ct-ut+"px",height:bt-zt+"px",background:[te].concat(_t.map(([me,ae,ht,Vt])=>`radial-gradient(circle ${(.7*ht).toFixed(0)}px at ${(me-ut).toFixed(0)}px ${(ae-zt).toFixed(0)}px,${Vt})`)).join(",")})}t("glintL").style.background=St.join(",")||"none",t("ggL").style.background=At.join(",")||"none",t("reflL").style.background=je.join(",")||"none",t("world").style.perspective=540/Math.tan(Wo/2*M)+"px";let nt=w.thick,ft=(W+1)*nt,Lt=w.edge==="round",fn=Lt?w.round*ft*.75:0;l.querySelectorAll(".edge").forEach(ut=>{let zt=+ut.dataset.e,Ct=zt/(L+1),bt=Ct*ft,rt=2*Ct-1,ye=Math.sqrt(Math.max(0,1-rt*rt)),te=fn*ye,me;if(!Lt)me=zt<7?"rgba(120,132,156,.38)":"rgba(196,206,224,.55)";else{let ae=c(.5+.5*rt),ht=Math.exp(-Math.pow((rt-.62)/.16,2)),Vt=Math.round(g(128,236,ae)+ht*19),Wt=Math.round(g(140,241,ae)+ht*14),kt=Math.round(g(164,250,ae)+ht*5);me=`rgba(${Math.min(255,Vt)},${Math.min(255,Wt)},${Math.min(255,kt)},${(g(.34,.62,ae)+ht*.3).toFixed(3)})`}Object.assign(ut.style,{transform:`translateZ(${bt}px)`,inset:-te+"px",borderRadius:Kn+te+"px",borderColor:`color-mix(in srgb,${me},rgba(178,198,196,.3) calc(var(--blue,0) * 75%))`,borderWidth:Lt?"2px":"1.5px"})}),l.querySelectorAll(".gedge").forEach(ut=>{let zt=+ut.dataset.g,Ct=.5,bt=Ct*ft,rt=2*Ct-1,ye=fn*Math.sqrt(Math.max(0,1-rt*rt)),te=c(.5+.5*rt),me=Math.exp(-Math.pow((rt-.62)/.16,2));Object.assign(ut.style,{transform:`translateZ(${bt}px)`,inset:-ye+"px",borderRadius:Kn+ye+"px",borderWidth:"2px",borderColor:`rgba(${Math.min(255,Math.round(g(128,236,te)+me*19))},${Math.min(255,Math.round(g(140,241,te)+me*14))},${Math.min(255,Math.round(g(164,250,te)+me*5))},${(g(.34,.62,te)+me*.3).toFixed(3)})`})}),l.querySelectorAll(".ghost .gface").forEach(ut=>ut.style.transform=`translateZ(${ft}px)`),t("hplan")&&(t("hplan").style.transform=`translateZ(${ft+1}px)`),t("face").style.transform=`translateZ(${ft}px)`,s.style.setProperty("--rimHard",Lt?1-w.round*.55:1)}let ss=[zs,re,ee,J],Gs=0,y=ee,k=null,Z="",K=S=>`translate3d(${S.aim[0]}px,${S.aim[1]}px,0) scale(${S.s}) rotateY(${S.ry}deg) rotateX(${S.rx}deg) rotateZ(${S.rz}deg) translate3d(${-S.px}px,${-S.py}px,0)`,V=S=>({aim:[960,400],s:.62,ry:0,rx:28,rz:-6,px:S.px,py:S.py});function Le(S){Gs=(S+ss.length)%ss.length,y=ss[Gs],C.innerHTML=y.html(),G.innerHTML=y.key(),k=y.bind(),Z=""}let Ue=S=>{let I=S*2*Math.PI/48;return{x:56*Math.sin(I*.6),y:24*Math.sin(I*.9+.5),r:1.8*Math.sin(I*.7+1),z:1.02+.02*Math.sin(I*.5+2)}},Ge=(()=>{let Fe=ye=>40+ye*265,Be=[],be=1,St="",At="",je=ye=>Math.round(ye*10)/10,_t=()=>` stroke-width="${je(be*1.9)}"${St?` stroke-dasharray="${St}"`:""}`,Ve=(ye,te,me,ae,ht)=>Be.push(`<rect x="${je(ye)}" y="${je(te)}" width="${je(me)}" height="${je(ae)}" rx="${je(Math.min(ht,me/2,ae/2))}"${_t()}/>`),nt=ye=>Be.push(`<path d="M${ye.map(te=>je(te[0])+" "+je(te[1])).join("L")}"${_t()}/>`),ft=(ye,te,me)=>Be.push(`<circle cx="${je(ye)}" cy="${je(te)}" r="${je(me)}"${_t()}/>`),Lt=ye=>{St=ye?ye.join(" "):""},fn={care:"M10.5 10.4H.4V14.3H6.8C11 14.3 14.4 10.9 14.4 6.7V0H10.5ZM14.4 14.3H24.8V10.4H18.1C13.9 10.4 10.5 13.8 10.5 18V24.7H14.4Z",console:"M.4.4H24.4V8.1C24.4 9.3 23.4 10.2 22.3 10.2H20.4V4.6H.4ZM.4 10.2H20.4V18C20.4 19.1 19.4 20.1 18.3 20.1H16.3V14.5H.4ZM.4 20.1H16.3V24.3H.4Z",agent:"M4.4 2.5L6.6.3L12.3 5.7L17.8.3L20.2 2.6L16.4 6.4A5.8 5.8 0 0 1 8.3 6.6ZM2.5 4.4L.3 6.6L5.7 12.3L.3 17.8L2.6 20.2L6.4 16.4A5.8 5.8 0 0 0 6.6 8.3ZM22.3 4.4L24.4 6.6L18.9 12.3L24.4 17.8L22.1 20.2L18.3 16.4A5.8 5.8 0 0 1 18.1 8.3ZM4.4 22.1L6.6 24.3L12.3 18.9L17.8 24.3L20.2 22L16.4 18.3A5.8 5.8 0 0 0 8.3 18.1Z",revenue:"M1.8 13.5C9.7 13.5 16.4 7.6 16.4.2H22.9V24.5H19.2V5.7C17.4 12.3 10.4 17.3 1.8 17.3ZM10.5 16.9L14.2 14.9V24.5H10.5ZM1.8 18.8C3.1 18.8 4.3 18.7 5.5 18.5V24.5H1.8Z"},ut=(ye,te,me,ae,ht)=>{let Vt=ae/24.7;Be.push(`<path d="${fn[ye]}" transform="translate(${je(te-ae/2)} ${je(me-ae/2)}) scale(${je(Vt*100)/100})" stroke-width="${je(ht*1.9/Vt)}" stroke-linejoin="round"/>`)},zt=(ye,te,me)=>{let ae=me?20:42,ht=me?42:20;be=.642,Ve(ye,te,ae,ht,4),be=.498,me?(Ve(ye+4,te+3,12,6,2.5),Ve(ye+5,te+12,10,24,4)):(Ve(ye+3,te+4,6,12,2.5),Ve(ye+12,te+5,24,10,4));let Vt=me?ye+ae+4:ye-2,Wt=me?te+2:te-14;Ve(Vt,Wt,me?16:22,me?11:10,2)},Ct={ed(ye,te){for(let me=0;me<4;me++){let ae=ye+18+me*52;be=.444,Lt([3,3]),nt([[ae-6,te+46],[ae-6,te+126],[ae+38,te+126]]),Lt(),zt(ae+4,te+60,1)}be=.642,Ve(ye+18,te+150,194,58,8),be=.498;for(let me=0;me<3;me++)nt([[ye+40+me*50,te+170],[ye+60+me*50,te+179],[ye+40+me*50,te+188]])},ct(ye,te){let me=ye+115,ae=te+120;be=.99,ft(me,ae,46),be=.594,ft(me,ae,30),be=.642,Ve(me-90,ae-9,180,18,6),be=.498,Ve(me-70,ae-5,40,10,4),ft(me-76,ae,5),Ve(ye+18,te+190,90,24,5);for(let ht=0;ht<3;ht++)Ve(ye+24+ht*28,te+194,22,12,2)},or(ye,te){for(let me=0;me<2;me++){let ae=ye+14+me*106,ht=te+44;be=.642,Ve(ae,ht,96,170,10),be=.696,Ve(ae+38,ht+50,20,70,6),be=.498,ft(ae+48,ht+62,5),Lt([2,3]),ft(ae+48,ht+80,30),Lt(),[[0,-30],[26,15],[-26,15]].forEach(([Vt,Wt])=>ft(ae+48+Vt,ht+80+Wt,7)),Ve(ae+10,ht+136,26,20,3)}},ward(ye,te){ut("care",ye+230-34,te+32,32,.6);for(let me=0;me<4;me++)zt(ye+16+me*54,te+50,1),zt(ye+16+me*54,te+140,1);be=.444,Lt([3,3]),nt([[ye+12,te+122],[ye+218,te+122]]),Lt()},hub(ye,te){let me=ye+115,ae=te+120;be=1.488,ft(me,ae,58);for(let ht=0;ht<6;ht++){let Vt=ht/6*Math.PI*2+.3;be=.498,Be.push(`<g transform="translate(${je(me+Math.cos(Vt)*49)} ${je(ae+Math.sin(Vt)*49)}) rotate(${je((Vt+Math.PI/2)*180/Math.PI)})">`),Ve(-8,-4,16,8,2),Be.push("</g>")}ut("agent",me,ae,58,.7)},icu(ye,te){for(let me=0;me<3;me++){let ae=ye+16+me*72;be=.594,Ve(ae-6,te+44,64,96,8),zt(ae+16,te+70,1),be=.498,Ve(ae+42,te+100,12,22,3)}be=.642,Ve(ye+16,te+162,198,46,8);for(let me=0;me<5;me++)Ve(ye+28+me*36,te+172,26,14,3)},mri(ye,te){ut("console",ye+30,te+30,26,.6);let me=ye+105,ae=te+98;be=.444,Lt([3,4]),Ve(me-66,ae-64,132,150,44),Lt(),be=1.2,Ve(me-46,ae-46,92,92,20),be=.8,ft(me,ae,30),be=.498,Lt([2,3]),ft(me,ae,21),Lt(),be=.696,Ve(me-13,ae-12,26,112,6),be=.498,Ve(me-8,ae+78,16,12,4),nt([[me-13,ae+56],[me+13,ae+56]]),be=.594,Lt([4,3]),nt([[ye+176,te+16],[ye+176,te+214]]),Lt(),be=.642,Ve(ye+186,te+60,30,110,6),be=.498;for(let ht=0;ht<3;ht++)Ve(ye+192,te+70+ht*32,18,22,3)},rooms(ye,te){for(let me=0;me<2;me++){let ae=ye+8+me*109;be=.642,Ve(ae,te+12,105,206,8),be=.8,Ve(ae+30,te+34,52,104,9),be=1,nt([[ae+32,te+42],[ae+80,te+42]]),be=.594,Ve(ae+38,te+50,36,18,7),Ve(ae+34,te+82,44,52,6),be=.444,nt([[ae+34,te+92],[ae+78,te+92]]),be=.498,Ve(ae+86,te+36,14,16,3),ft(ae+18,te+44,5),nt([[ae+10,te+44],[ae+26,te+44]]),nt([[ae+18,te+36],[ae+18,te+52]]),be=.444,Lt([3,3]),nt([[ae+10,te+26],[ae+10,te+150],[ae+96,te+150]]),Lt(),be=.594,Ve(ae+62,te+164,26,26,7),be=.498,Ve(ae+62,te+164,26,8,3),be=.594,Ve(ae+8,te+172,40,38,5),be=.498,Ve(ae+16,te+182,14,18,6),ft(ae+39,te+191,5)}},adm(ye,te){ut("revenue",ye+230-32,te+30,28,.6),be=.9,Be.push(`<path d="M${je(ye+34)} ${je(te+52)}Q${je(ye+115)} ${je(te+136)} ${je(ye+196)} ${je(te+52)}"${_t()}/>`),Be.push(`<path d="M${je(ye+50)} ${je(te+50)}Q${je(ye+115)} ${je(te+114)} ${je(ye+180)} ${je(te+50)}"${_t()}/>`),be=.498,[[80,62],[115,74],[150,62]].forEach(([me,ae])=>ft(ye+me,te+ae,6));for(let me=0;me<3;me++)for(let ae=0;ae<6;ae++){let ht=ye+30+ae*28,Vt=te+128+me*28;be=.498,Ve(ht,Vt,18,16,4),be=.642,nt([[ht+1,Vt+16],[ht+17,Vt+16]])}be=.594,Ve(ye+196,te+132,20,64,5),be=.444,nt([[ye+196,te+148],[ye+216,te+148]]),be=.594,nt([[ye+90,te+228],[ye+90,te+214],[ye+140,te+214],[ye+140,te+228]])}};be=.444,Lt([2,6]),[0,1].forEach(ye=>{let te=Fe(ye)+230+17.5;nt([[te,34],[te,806]]),nt([[34,te],[806,te]])}),Lt(),["ed","ct","or","ward","hub","icu","mri","rooms","adm"].forEach((ye,te)=>{let me=Fe(te%3),ae=Fe(te/3|0);be=.894,Ve(me,ae,230,230,14),Ct[ye](me,ae)}),be=1.086,Ve(22,22,796,796,54);let bt=Fe(1)+230+35/2;be=.696,nt([[bt-22,816],[bt-22,834]]),nt([[bt+22,816],[bt+22,834]]);let rt=1.2;return`<svg viewBox="0 0 1200 1050" aria-hidden="true"><g transform="translate(${(1200-840*rt)/2} ${(1050-840*rt)/2}) scale(${rt})">${Be.join("")}</g></svg>`})();window.__HPLAN=Ge;let ze={aim:[1400,360],s:.62,ry:0,rx:58,rz:45,px:600,py:525},Qe=200,Ne=0,Xe=0,lt=!1,vt=0,Ut=0,Dt=!1,xt=0,Je=1e9,Ft=document.querySelector(e.handover||"#about"),Mt=i.querySelector(".hero-fade"),ln=(S,I,ge)=>({aim:[g(S.aim[0],I.aim[0],ge),g(S.aim[1],I.aim[1],ge)],s:g(S.s,I.s,ge),ry:g(S.ry,I.ry,ge),rx:g(S.rx,I.rx,ge),rz:g(S.rz,I.rz,ge),px:g(S.px,I.px,ge),py:g(S.py,I.py,ge)}),vi=S=>`translate3d(${S.aim[0].toFixed(1)}px,${S.aim[1].toFixed(1)}px,0) scale(${S.s.toFixed(4)}) rotateY(${S.ry.toFixed(2)}deg) rotateX(${S.rx.toFixed(2)}deg) rotateZ(${S.rz.toFixed(2)}deg) translate3d(${(-S.px).toFixed(1)}px,${(-S.py).toFixed(1)}px,0)`;function qt(S){let I=Ft?Ft.getBoundingClientRect():null,ge=I?Math.max(1,scrollY+I.top+I.height/2-innerHeight/2):Math.max(1,innerHeight*.9),_e=en?en.getBoundingClientRect().top+scrollY:1e9;xt&&Math.abs(ge-xt)>2&&nn&&(lt=!0),xt&&Math.abs(ge-xt)>2&&n("settle-moved",{why:S,from:Math.round(xt),to:Math.round(ge),scrollY:Math.round(scrollY),sp:+Ne.toFixed(3)}),xt=ge,Je=_e}function Dn(){if(!Ke||Bt||!nn){Ne=Xe=0,vt=0;return}xt||qt("first"),Xe=c(scrollY/xt),vt=Math.max(0,scrollY-xt);let S=vt>innerHeight*1.05;S!==!Hs&&(Hs=!S,s.style.visibility=S?"hidden":"",Br()),E(s,"transform",`translate3d(0,${(-vt).toFixed(1)}px,0)`);let I=Math.round(Je-scrollY+vt),ge=I<innerHeight*2.2?`linear-gradient(180deg,#000 0,#000 ${I-260}px,transparent ${I-40}px)`:"none";E(s,"webkitMaskImage",ge),E(s,"maskImage",ge)}function Nt(){let S=Xe-Ne;if(!S){lt=!1;return}lt&&Math.abs(S)>.01&&!Bt?(Math.abs(S)>.05&&n("sp-jump",{from:+Ne.toFixed(3),to:+Xe.toFixed(3)}),Ne+=S*.3):(Ne=Xe,lt=!1)}let en=document.querySelector(e.feather||".media");function tn(S,I){if(Ne>0){let nt=s.clientWidth/s.clientHeight;ze.aim[0]=1400+c((1.62-nt)*360,0,140)}let ge=Ke?y.cam:V(y.cam),_e=1-Math.pow(1-Ne,2.2),Fe=Ne>0?ln(ge,ze,_e):ge,gt=Ne>0?vi(Fe):K(Fe);gt!==Z&&(Z=gt,a.style.transform=gt);let Be=1-d(Ne,0,.35);E(C,"opacity",U(Be)),E(G,"opacity",U(Be)),E(C,"visibility",Be>0?"":"hidden"),E(G,"visibility",Be>0?"":"hidden"),E(o,"visibility",Be>0?"":"hidden");let be=vt/innerHeight,St=22+190*_e+300*Math.min(be,1.1);E(r,"opacity",U(1-d(be,.1,.85))),E(t("hplan"),"opacity",U(d(Ne,.35,.9)));let At=Ne>0;At&&(Dt=!0),[1,2].forEach(nt=>{let ft=t("gh"+nt);E(ft,"display",Dt?"block":"none"),E(ft,"visibility",At?"":"hidden"),At&&(E(ft,"transform",`translateZ(${(-St*nt).toFixed(1)}px)`),E(ft,"opacity",U(Math.min(1,_e*1.6)*1)))}),E(t("shade"),"opacity",U(.22*(1-_e))),E(Mt,"opacity",U(1-d(Ne,0,.12)));let je=t("uglow");E(je,"display","block"),E(je,"visibility",At?"":"hidden"),At&&E(je,"opacity",U(_e*.55));{let nt=d(Ne,.3,.7);E(t("apps"),"opacity",U(nt)),E(t("apps"),"visibility",nt>0?"visible":"hidden")}E(t("blueL"),"opacity",U(_e)),E(t("glossL"),"opacity",U(_e)),E(document.documentElement,"--warm",_e.toFixed(2)),E(t("face"),"--rim",U(w.tileRim*(1-.6*_e)));{let nt=95-75*d(Ne,.2,1)-45*Math.min(be,1);E(t("glossL"),"backgroundPosition",`${nt.toFixed(1)}% ${nt.toFixed(1)}%,0 0,0 0,0 0`)}E(t("slab"),"--blue",U(_e)),E(t("floorP"),"opacity",U(1-_e));let _t=Bt?{x:0,y:0,r:0}:Ue(I);Oe=_t.r,ct=_t.x,st=_t.y,fe=Math.max(_t.z||1,He(_t.x,_t.y,_t.r)/Ye),r.style.transform=`translate(${_t.x.toFixed(1)}px,${_t.y.toFixed(1)}px) rotate(${_t.r.toFixed(3)}deg) scale(${(Ye*fe).toFixed(4)})`,E(t("fade"),"opacity",U(Bt||Ne>.02?0:Math.max(rs?0:1-d(S,0,.7),d(S,y.dur-.7,y.dur))));let Ve=t("spec");E(Ve.parentNode,"opacity",String(w.light)),E(Ve,"transform",`translateX(${(((Ce+w.lightTilt*12)%2200+2200)%2200-400).toFixed(0)}px) rotate(${18+w.lightAz*.5}deg)`),Ne<.36&&y.render(k,S,I)}let Bt=matchMedia("(prefers-reduced-motion: reduce)").matches,jt=!1,rs=!0,nn=!1,jn=0,$o=0,qo=0,Yo=0,Hs=!0,Zo=0,yc=()=>{let S=s.getBoundingClientRect();ne=S.width,oe=S.height,Ye=+(Math.max(S.width/1920,S.height/1080)*1.04).toFixed(4),Ke=S.width/S.height>=1.1,s.classList.toggle("run",Ke&&!Bt),nn&&qt("resize"),n("resize",{w:Math.round(S.width),h:Math.round(S.height),wide:Ke}),Dn(),nn&&Bt&&tn(y.still,6)},Mc=S=>{if(Zo=Hs&&!document.hidden?requestAnimationFrame(Mc):0,S-Yo<31&&S-Ut>250&&Ne===Xe)return;let I=Math.min(.1,(S-qo)/1e3);qo=Yo=S,$o=($o+I)%4800,Ce=(Ce+I*95)%2200,Ne<.36&&!jt&&(jn+=I),jn>=y.dur&&(jn=0,rs=!1,Le(Gs+1)),Nt(),tn(jn,$o)},Br=()=>{!Zo&&Hs&&!document.hidden&&!Bt&&(qo=Yo=performance.now(),Zo=requestAnimationFrame(Mc))};ee.still=11.5,J.still=14.5,re.still=12,zs.still=13,window.__heroGlass={get sp(){return Ne},get spTarget(){return Xe},get booted(){return nn},seek:S=>{jn=S},go:S=>{Le(ss.findIndex(I=>I.name===S)),jn=0},get t(){return jn},get scene(){return y.name}};function Jo(S){if(nn)return;nn=!0;let I=performance.now();if(j(),Xo(),Le(0),Dt=!0,new ResizeObserver(yc).observe(s),yc(),Bt){Me=!1,tn(y.still,6),s.classList.add("in");return}qt("boot"),Dn(),Ne=Xe,jn=0,tn(0,0),jt=!0;let _e=scrollY>0||!document.fonts?Promise.resolve():Promise.race([document.fonts.load("500 24px Inter"),new Promise(Fe=>setTimeout(Fe,1500))]);n("boot",{trigger:S||"idle",scrollY:Math.round(scrollY),sp:+Ne.toFixed(3),wide:Ke,buildMs:Math.round(performance.now()-I)}),_e.then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{s.classList.add("in"),n("glass-in",{scrollY:Math.round(scrollY),sp:+Ne.toFixed(3)}),setTimeout(()=>{jt=!1,jn=0},500)}))),addEventListener("load",()=>qt("load")),document.fonts&&document.fonts.ready.then(()=>qt("fonts"));{let Fe=0;new ResizeObserver(()=>{Fe||(Fe=requestAnimationFrame(()=>{Fe=0,qt("layout"),Dn()}))}).observe(document.body)}addEventListener("scroll",()=>{Ut=performance.now(),Dn()},{passive:!0}),Dn(),new IntersectionObserver(Fe=>{s.classList.contains("run")||(Hs=Fe[0].isIntersecting,Br())}).observe(s),document.addEventListener("visibilitychange",Br),Br()}let Sc=window.requestIdleCallback||(S=>setTimeout(S,200));document.readyState==="complete"?Sc(()=>Jo("idle"),{timeout:1200}):addEventListener("load",()=>Sc(()=>Jo("idle"),{timeout:1200})),addEventListener("scroll",function S(){removeEventListener("scroll",S),n("first-scroll",{beforeBoot:!nn,scrollY:Math.round(scrollY)}),nn||Jo("scroll")},{passive:!0})}function Ec(){let i={care:"M0.423,10.421L0.348,10.431L0.276,10.456L0.211,10.493L0.155,10.544L0.108,10.603L0.075,10.670L0.056,10.744L0.050,10.807L0.051,13.930L0.084,14.053L0.155,14.156L0.254,14.233L0.360,14.272L0.436,14.279L6.793,14.279L7.297,14.262L7.792,14.213L8.281,14.131L8.764,14.018L9.238,13.874L9.703,13.699L10.155,13.494L10.593,13.259L11.003,13.004L11.407,12.715L11.800,12.393L12.154,12.062L12.334,11.875L12.501,11.690L12.808,11.317L13.104,10.903L13.359,10.493L13.481,10.275L13.599,10.044L13.799,9.603L13.895,9.360L14.051,8.903L14.182,8.411L14.277,7.937L14.342,7.445L14.362,7.185L14.379,6.698L14.379,0.336L14.358,0.212L14.299,0.102L14.238,0.038L14.175,-0.005L14.092,-0.036L14.006,-0.050L10.894,-0.050L10.783,-0.029L10.682,0.022L10.601,0.102L10.546,0.199L10.528,0.260L10.521,0.336L10.521,10.421ZM24.477,14.279L24.552,14.269L24.624,14.244L24.689,14.207L24.745,14.156L24.785,14.108L24.821,14.041L24.843,13.969L24.850,13.893L24.849,10.770L24.821,10.659L24.755,10.552L24.657,10.473L24.540,10.428L24.464,10.421L18.107,10.421L17.603,10.438L17.108,10.487L16.619,10.569L16.136,10.682L15.662,10.826L15.197,11.001L14.745,11.206L14.307,11.441L13.897,11.696L13.493,11.985L13.100,12.307L12.746,12.638L12.566,12.825L12.399,13.010L12.092,13.383L11.796,13.797L11.541,14.207L11.419,14.425L11.301,14.656L11.101,15.097L11.005,15.340L10.849,15.797L10.718,16.289L10.623,16.763L10.558,17.255L10.538,17.515L10.521,18.002L10.521,24.364L10.542,24.488L10.601,24.598L10.662,24.662L10.736,24.710L10.808,24.736L10.894,24.750L14.006,24.750L14.117,24.729L14.218,24.678L14.299,24.598L14.354,24.501L14.372,24.440L14.379,24.364L14.379,14.279Z",lab:"M9.867,6.833L2.116,18.880L1.991,19.097L1.821,19.456L1.731,19.698L1.659,19.937L1.599,20.191L1.557,20.445L1.524,20.841L1.524,21.100L1.542,21.358L1.575,21.616L1.627,21.869L1.693,22.120L1.774,22.358L1.873,22.597L1.987,22.829L2.192,23.169L2.342,23.379L2.508,23.580L2.684,23.769L2.868,23.940L3.178,24.186L3.394,24.331L3.618,24.459L3.851,24.575L4.090,24.673L4.336,24.756L4.585,24.822L4.832,24.871L5.089,24.906L5.483,24.925L19.072,24.925L19.467,24.906L19.723,24.871L19.969,24.822L20.351,24.714L20.586,24.626L20.821,24.519L21.167,24.325L21.488,24.104L21.688,23.940L21.870,23.769L22.137,23.475L22.289,23.276L22.434,23.060L22.623,22.721L22.778,22.365L22.897,21.994L22.979,21.616L23.024,21.229L23.028,20.942L23.005,20.871L22.960,20.811L22.893,20.763L22.822,20.739L5.629,20.736L14.432,7.048L14.447,6.984L14.444,6.910L14.421,6.840L14.377,6.780L14.333,6.743L14.281,6.718L14.056,6.661L14.056,0.118L14.048,0.061L14.022,-0L13.982,-0.052L13.938,-0.088L13.869,-0.117L13.805,-0.125L10.110,-0.125L10.053,-0.117L9.994,-0.092L9.941,-0.052L9.906,-0.007L9.875,0.061L9.867,0.127ZM12.671,10.642L12.606,10.651L12.546,10.676L12.493,10.716L12.453,10.769L12.429,10.830L12.421,10.896L12.429,10.961L12.455,11.021L18.136,19.925L18.178,19.974L18.260,20.025L18.348,20.040L22.590,20.040L22.693,20.018L22.772,19.962L22.810,19.910L22.833,19.848L22.840,19.776L22.829,19.712L22.679,19.329L22.568,19.104L22.438,18.880L15.286,7.671L15.239,7.615L15.153,7.567L15.055,7.555L14.960,7.582L14.883,7.643L12.951,10.642Z",pharmacy:"M23.089,4.242L23.162,4.141L23.259,3.980L23.338,3.811L23.402,3.633L23.447,3.451L23.468,3.328L23.480,3.204L23.483,3.016L23.475,2.891L23.447,2.705L23.402,2.524L23.361,2.405L23.288,2.233L23.196,2.069L23.089,1.914L23.010,1.817L22.879,1.682L22.785,1.600L22.635,1.488L22.528,1.423L22.361,1.337L22.186,1.267L22.066,1.231L21.883,1.192L21.697,1.170L21.572,1.166L21.446,1.170L21.260,1.192L21.077,1.231L20.957,1.267L20.782,1.337L20.615,1.423L20.408,1.561L20.219,1.726L10.191,11.754L15.193,11.754L15.332,11.740L15.469,11.707L15.600,11.658L15.693,11.610L15.809,11.532L15.916,11.439L22.924,4.431ZM1.348,9.801L1.232,9.949L1.131,10.107L1.045,10.274L0.997,10.389L0.956,10.508L0.911,10.689L0.884,10.875L0.874,11.064L0.884,11.251L0.911,11.437L0.956,11.618L0.997,11.737L1.071,11.909L1.162,12.073L1.269,12.228L1.391,12.371L1.479,12.458L1.623,12.580L1.777,12.687L1.941,12.778L2.055,12.830L2.232,12.893L2.414,12.939L2.600,12.967L2.724,12.975L2.913,12.972L3.098,12.950L3.281,12.911L3.460,12.853L3.576,12.805L3.743,12.719L3.900,12.618L4,12.542L4.139,12.415L12.465,4.089L12.592,3.950L12.704,3.800L12.769,3.693L12.855,3.526L12.903,3.410L12.943,3.291L12.989,3.110L13.017,2.924L13.025,2.800L13.022,2.611L13.010,2.487L12.989,2.364L12.943,2.182L12.903,2.063L12.828,1.891L12.769,1.781L12.668,1.623L12.551,1.476L12.421,1.341L12.278,1.219L12.123,1.112L11.959,1.021L11.787,0.947L11.608,0.890L11.425,0.850L11.238,0.828L11.051,0.826L10.864,0.841L10.679,0.875L10.499,0.925L10.324,0.995L10.157,1.081L9.999,1.182L9.899,1.259L9.761,1.384ZM23.352,14.799L23.468,14.651L23.569,14.493L23.655,14.326L23.703,14.211L23.744,14.092L23.789,13.911L23.816,13.725L23.826,13.536L23.816,13.349L23.789,13.163L23.744,12.982L23.703,12.863L23.629,12.691L23.538,12.527L23.431,12.372L23.309,12.229L23.221,12.142L23.077,12.020L22.923,11.913L22.759,11.822L22.645,11.770L22.468,11.707L22.286,11.661L22.100,11.633L21.976,11.625L21.787,11.628L21.602,11.650L21.419,11.689L21.240,11.747L21.124,11.795L20.957,11.881L20.800,11.982L20.700,12.058L20.561,12.185L12.235,20.511L12.108,20.650L11.996,20.800L11.931,20.907L11.845,21.074L11.797,21.190L11.757,21.309L11.711,21.490L11.683,21.676L11.675,21.800L11.678,21.989L11.690,22.113L11.711,22.236L11.757,22.418L11.797,22.537L11.872,22.709L11.931,22.819L12.032,22.977L12.149,23.124L12.279,23.259L12.422,23.381L12.577,23.488L12.741,23.579L12.913,23.653L13.092,23.710L13.275,23.750L13.462,23.772L13.649,23.774L13.836,23.759L14.021,23.725L14.201,23.675L14.376,23.605L14.543,23.519L14.701,23.418L14.801,23.341L14.939,23.216ZM1.611,20.358L1.538,20.459L1.441,20.620L1.362,20.789L1.298,20.967L1.253,21.149L1.232,21.272L1.220,21.396L1.217,21.584L1.225,21.709L1.253,21.895L1.298,22.076L1.339,22.195L1.412,22.367L1.504,22.531L1.611,22.686L1.690,22.783L1.821,22.918L1.915,23L2.065,23.112L2.172,23.177L2.339,23.263L2.514,23.333L2.694,23.384L2.817,23.408L3.003,23.430L3.128,23.434L3.316,23.425L3.501,23.397L3.683,23.352L3.802,23.311L3.918,23.263L4.085,23.177L4.292,23.039L4.481,22.874L14.509,12.846L9.507,12.846L9.368,12.860L9.231,12.893L9.100,12.942L9.007,12.990L8.891,13.068L8.784,13.161L1.776,20.169Z",revenue:"M2.669,17.281L3.268,17.245L4.163,17.156L4.759,17.074L5.354,16.973L5.942,16.855L6.814,16.645L7.390,16.483L7.963,16.301L8.525,16.104L9.354,15.777L9.899,15.538L10.436,15.281L10.963,15.009L11.730,14.572L12.233,14.260L12.960,13.766L13.432,13.418L13.894,13.054L14.339,12.677L14.981,12.090L15.392,11.680L15.791,11.257L16.173,10.824L16.715,10.156L17.057,9.695L17.386,9.222L17.695,8.741L18.125,8.007L18.392,7.504L18.641,6.991L18.979,6.214L19.183,5.685L19.187,24.365L19.207,24.423L19.246,24.470L19.298,24.503L19.364,24.517L22.747,24.517L22.815,24.504L22.867,24.474L22.919,24.407L22.936,24.328L22.936,0.786L22.927,0.682L22.898,0.575L22.857,0.486L22.797,0.401L22.703,0.310L22.597,0.244L22.475,0.200L22.351,0.183L16.591,0.183L16.531,0.193L16.473,0.226L16.426,0.281L16.404,0.351L16.374,1.058L16.335,1.494L16.280,1.928L16.210,2.361L16.076,3.006L15.967,3.431L15.775,4.063L15.549,4.686L15.291,5.299L14.999,5.898L14.676,6.484L14.323,7.054L13.938,7.608L13.524,8.146L13.081,8.663L12.613,9.159L12.118,9.635L11.597,10.087L11.052,10.516L10.486,10.919L9.899,11.297L9.291,11.648L8.666,11.971L8.024,12.266L7.368,12.531L6.697,12.768L6.014,12.974L5.322,13.149L4.855,13.248L4.150,13.371L3.437,13.462L2.723,13.521L1.932,13.549L1.863,13.571L1.807,13.618L1.777,13.670L1.764,13.736L1.770,17.156L1.793,17.212L1.829,17.255L1.876,17.285L1.929,17.299ZM10.570,16.894L10.531,16.921L10.501,16.960L10.482,17.004L10.473,17.057L10.473,24.328L10.490,24.407L10.520,24.453L10.557,24.485L10.607,24.508L10.655,24.517L14.038,24.517L14.117,24.500L14.163,24.470L14.198,24.429L14.218,24.383L14.227,24.328L14.227,15.083L14.221,15.040L14.205,14.994L14.158,14.937L14.092,14.903L14.026,14.896L13.954,14.915L13.092,15.504L12.276,16.005L11.434,16.469ZM1.764,24.341L1.781,24.407L1.824,24.466L1.880,24.503L1.946,24.517L5.336,24.517L5.384,24.508L5.424,24.492L5.458,24.466L5.489,24.429L5.509,24.383L5.517,24.328L5.517,18.704L5.511,18.655L5.493,18.609L5.462,18.571L5.429,18.545L5.373,18.521L5.311,18.517L4.363,18.655L3.391,18.752L2.740,18.792L1.932,18.814L1.852,18.842L1.792,18.902L1.771,18.953L1.764,19.001Z",operations:"M0.765,3.922L0.887,4.351L1.023,4.776L1.174,5.196L1.338,5.611L1.515,6.021L1.706,6.425L1.910,6.822L2.127,7.211L2.357,7.595L2.599,7.970L2.853,8.337L3.118,8.696L3.396,9.045L3.685,9.386L3.986,9.718L4.295,10.038L4.617,10.348L4.947,10.648L5.287,10.937L5.638,11.215L5.995,11.481L6.362,11.734L6.738,11.976L7.121,12.206L7.380,12.350L7.121,12.494L6.738,12.724L6.362,12.966L5.995,13.219L5.638,13.485L5.287,13.763L4.947,14.052L4.617,14.352L4.295,14.662L3.986,14.982L3.685,15.314L3.396,15.655L3.118,16.004L2.853,16.363L2.599,16.730L2.357,17.105L2.127,17.487L1.910,17.878L1.706,18.275L1.515,18.679L1.338,19.089L1.174,19.504L1.023,19.924L0.887,20.349L0.765,20.778L0.656,21.211L0.561,21.648L0.482,22.087L0.416,22.529L0.365,22.972L0.329,23.417L0.307,23.888L0.337,23.998L0.394,24.099L0.472,24.185L0.567,24.251L0.658,24.288L0.772,24.308L3.212,24.307L3.309,24.288L3.386,24.257L3.456,24.215L3.531,24.150L3.591,24.072L3.635,23.982L3.661,23.886L3.667,23.804L3.667,24.310L3.672,23.973L3.689,23.637L3.716,23.302L3.755,22.968L3.804,22.635L3.865,22.305L3.936,21.977L4.017,21.650L4.109,21.327L4.212,21.006L4.327,20.690L4.449,20.377L4.584,20.069L4.727,19.765L4.881,19.465L5.044,19.171L5.217,18.884L5.399,18.601L5.590,18.324L5.791,18.055L6,17.791L6.217,17.534L6.444,17.285L6.677,17.043L6.919,16.809L7.168,16.584L7.424,16.367L7.688,16.158L7.957,15.957L8.235,15.766L8.517,15.583L8.805,15.410L9.099,15.248L9.398,15.094L9.703,14.950L10.011,14.816L10.323,14.692L10.640,14.580L10.961,14.477L11.284,14.385L11.610,14.302L11.938,14.232L12.269,14.171L12.602,14.122L12.936,14.083L13.272,14.056L13.607,14.039L13.942,14.034L13.942,10.666L13.607,10.661L13.272,10.644L12.936,10.617L12.602,10.578L12.269,10.529L11.938,10.468L11.610,10.398L11.284,10.315L10.961,10.223L10.640,10.120L10.323,10.008L10.011,9.884L9.703,9.750L9.398,9.606L9.099,9.452L8.805,9.290L8.517,9.117L8.235,8.934L7.957,8.743L7.688,8.542L7.424,8.333L7.168,8.116L6.919,7.891L6.677,7.657L6.444,7.415L6.217,7.166L6,6.909L5.791,6.645L5.590,6.376L5.399,6.099L5.217,5.816L5.044,5.528L4.881,5.235L4.727,4.935L4.584,4.631L4.449,4.323L4.327,4.010L4.212,3.694L4.109,3.373L4.017,3.050L3.936,2.723L3.865,2.395L3.804,2.065L3.755,1.732L3.716,1.398L3.689,1.063L3.672,0.727L3.667,0.390L3.667,0.895L3.661,0.814L3.635,0.718L3.599,0.643L3.542,0.562L3.470,0.495L3.386,0.443L3.309,0.412L3.212,0.393L0.772,0.392L0.674,0.408L0.581,0.443L0.484,0.504L0.414,0.575L0.344,0.687L0.307,0.812L0.329,1.283L0.365,1.728L0.416,2.171L0.482,2.613L0.561,3.052L0.656,3.489ZM12.124,4.776L12.275,5.196L12.438,5.611L12.616,6.021L12.807,6.425L13.010,6.822L13.228,7.211L13.457,7.595L13.699,7.970L13.953,8.337L14.219,8.696L14.496,9.045L14.785,9.386L15.086,9.718L15.395,10.038L15.717,10.348L16.047,10.648L16.388,10.937L16.738,11.215L17.096,11.481L17.463,11.734L17.838,11.976L18.222,12.206L18.480,12.350L18.222,12.494L17.838,12.724L17.463,12.966L17.096,13.219L16.738,13.485L16.388,13.763L16.047,14.052L15.717,14.352L15.395,14.662L15.086,14.982L14.785,15.314L14.496,15.655L14.219,16.004L13.953,16.363L13.699,16.730L13.457,17.105L13.228,17.487L13.010,17.878L12.807,18.275L12.616,18.679L12.438,19.089L12.275,19.504L12.124,19.924L11.988,20.349L11.865,20.778L11.757,21.211L11.662,21.648L11.582,22.087L11.516,22.529L11.465,22.972L11.429,23.417L11.407,23.888L11.438,23.998L11.494,24.099L11.572,24.185L11.667,24.251L11.758,24.288L11.872,24.308L14.312,24.307L14.410,24.288L14.487,24.257L14.557,24.215L14.631,24.150L14.692,24.072L14.730,23.998L14.758,23.903L14.767,23.804L14.767,24.310L14.773,23.973L14.789,23.637L14.817,23.302L14.855,22.968L14.905,22.635L14.965,22.305L15.037,21.977L15.118,21.650L15.210,21.327L15.313,21.006L15.427,20.690L15.549,20.377L15.684,20.069L15.827,19.765L15.981,19.465L16.145,19.171L16.318,18.884L16.499,18.601L16.690,18.324L16.891,18.055L17.100,17.791L17.317,17.534L17.544,17.285L17.778,17.043L18.020,16.809L18.268,16.584L18.524,16.367L18.788,16.158L19.058,15.957L19.335,15.766L19.617,15.583L19.906,15.410L20.200,15.248L20.498,15.094L20.803,14.950L21.111,14.816L21.423,14.692L21.741,14.580L22.061,14.477L22.384,14.385L22.710,14.302L23.039,14.232L23.370,14.171L23.703,14.122L24.037,14.083L24.493,14.050L24.493,14.034L23.752,14.034L23.898,14.020L24.037,13.978L24.164,13.909L24.277,13.817L24.369,13.704L24.437,13.576L24.479,13.437L24.493,13.293L24.493,11.407L24.487,11.311L24.468,11.215L24.427,11.102L24.369,10.996L24.294,10.901L24.204,10.819L24.103,10.754L23.991,10.706L23.873,10.676L23.752,10.666L24.493,10.666L24.493,10.650L24.037,10.617L23.703,10.578L23.370,10.529L23.039,10.468L22.710,10.398L22.384,10.315L22.061,10.223L21.741,10.120L21.423,10.008L21.111,9.884L20.803,9.750L20.498,9.606L20.200,9.452L19.906,9.290L19.617,9.117L19.335,8.934L19.058,8.743L18.788,8.542L18.524,8.333L18.268,8.116L18.020,7.891L17.778,7.657L17.544,7.415L17.317,7.166L17.100,6.909L16.891,6.645L16.690,6.376L16.499,6.099L16.318,5.816L16.145,5.528L15.981,5.235L15.827,4.935L15.684,4.631L15.549,4.323L15.427,4.010L15.313,3.694L15.210,3.373L15.118,3.050L15.037,2.723L14.965,2.395L14.905,2.065L14.855,1.732L14.817,1.398L14.789,1.063L14.773,0.727L14.767,0.390L14.767,0.895L14.758,0.797L14.730,0.702L14.683,0.614L14.631,0.550L14.571,0.495L14.487,0.443L14.393,0.408L14.296,0.392L11.856,0.393L11.743,0.418L11.638,0.466L11.548,0.539L11.476,0.628L11.432,0.718L11.407,0.812L11.429,1.283L11.465,1.728L11.516,2.171L11.582,2.613L11.662,3.052L11.757,3.489L11.865,3.922L11.988,4.351Z",insight:"M0.731,0.425L0.660,0.435L0.591,0.458L0.529,0.494L0.475,0.541L0.430,0.599L0.399,0.663L0.382,0.721L0.375,0.793L0.376,3.775L0.408,3.892L0.466,3.982L0.559,4.058L0.671,4.101L0.743,4.107L20.643,4.107L20.648,24.066L20.666,24.137L20.692,24.191L20.768,24.284L20.870,24.347L20.987,24.374L23.969,24.375L24.029,24.368L24.098,24.347L24.162,24.313L24.217,24.267L24.263,24.212L24.297,24.148L24.318,24.079L24.325,24.007L24.325,8.014L24.321,7.757L24.289,7.274L24.223,6.770L24.128,6.295L24.065,6.041L23.997,5.803L23.840,5.345L23.647,4.874L23.432,4.440L23.312,4.224L23.043,3.792L22.761,3.397L22.599,3.194L22.280,2.830L22.107,2.651L21.736,2.304L21.362,1.996L21.153,1.841L20.948,1.700L20.537,1.444L20.089,1.204L19.647,1.005L19.417,0.914L18.936,0.750L18.468,0.624L18.225,0.572L17.969,0.526L17.489,0.462L17.229,0.442L16.736,0.425ZM0.731,5.353L0.660,5.363L0.591,5.387L0.529,5.423L0.483,5.461L0.444,5.507L0.408,5.569L0.385,5.639L0.375,5.709L0.376,8.704L0.408,8.820L0.466,8.910L0.559,8.986L0.660,9.026L0.743,9.036L15.714,9.036L15.714,24.007L15.724,24.090L15.769,24.201L15.848,24.292L15.941,24.347L16.059,24.374L19.041,24.375L19.100,24.368L19.170,24.347L19.233,24.313L19.289,24.267L19.334,24.212L19.369,24.148L19.390,24.079L19.397,24.007L19.397,12.943L19.380,12.450L19.333,11.956L19.250,11.453L19.139,10.982L19.071,10.743L18.908,10.261L18.817,10.031L18.617,9.590L18.378,9.141L18.122,8.730L17.980,8.525L17.670,8.122L17.510,7.933L17.179,7.580L16.808,7.232L16.434,6.925L16.235,6.777L15.811,6.494L15.392,6.252L15.171,6.138L14.708,5.929L14.476,5.838L14.018,5.682L13.527,5.550L13.052,5.456L12.807,5.420L12.313,5.370L11.807,5.353Z","it-suite":"M24.382,0.587L24.365,0.513L24.320,0.444L24.251,0.398L24.170,0.382L0.596,0.385L0.524,0.411L0.471,0.453L0.435,0.513L0.418,0.587L0.421,4.446L0.447,4.518L0.490,4.571L0.556,4.610L0.630,4.624L20.352,4.624L20.352,10.031L20.369,10.112L20.400,10.166L20.446,10.207L20.495,10.232L20.557,10.243L22.262,10.243L22.403,10.237L22.602,10.215L22.746,10.186L22.940,10.131L23.202,10.022L23.378,9.925L23.494,9.847L23.609,9.759L23.758,9.624L23.857,9.517L23.982,9.360L24.133,9.119L24.195,8.994L24.268,8.806L24.342,8.532L24.372,8.326L24.382,8.120ZM20.352,10.441L20.330,10.361L20.285,10.301L20.221,10.259L20.140,10.243L0.589,10.247L0.519,10.274L0.466,10.320L0.432,10.380L0.418,10.448L0.422,14.314L0.447,14.378L0.495,14.436L0.561,14.474L0.630,14.485L16.322,14.485L16.322,19.892L16.339,19.973L16.371,20.026L16.416,20.068L16.466,20.093L16.528,20.104L18.297,20.102L18.442,20.093L18.642,20.064L18.916,19.989L19.103,19.916L19.234,19.852L19.406,19.748L19.519,19.667L19.734,19.480L19.827,19.378L19.953,19.221L20.034,19.100L20.132,18.923L20.241,18.662L20.280,18.528L20.323,18.331L20.342,18.187L20.352,17.981ZM16.322,20.302L16.300,20.222L16.255,20.161L16.191,20.120L16.110,20.104L0.630,20.104L0.582,20.109L0.519,20.135L0.466,20.181L0.432,20.241L0.418,20.309L0.424,24.182L0.450,24.245L0.495,24.297L0.561,24.334L0.630,24.345L16.110,24.345L16.158,24.340L16.222,24.314L16.274,24.268L16.309,24.208L16.322,24.140Z",sentinel:"M8.470,6.727L8.745,6.970L9.036,7.194L9.341,7.398L9.668,7.587L9.988,7.745L10.156,7.817L10.500,7.947L10.851,8.054L11.207,8.137L11.570,8.198L11.936,8.234L12.302,8.246L12.680,8.234L13.046,8.198L13.408,8.137L13.765,8.054L13.941,8.003L14.278,7.889L14.460,7.817L14.784,7.670L14.958,7.581L15.265,7.403L15.429,7.297L15.718,7.090L15.871,6.970L16.138,6.735L16.270,6.601L16.349,6.453L16.435,6.420L16.517,6.362L20.127,2.750L20.184,2.668L20.214,2.582L20.218,2.482L20.198,2.395L20.169,2.335L20.120,2.273L18.165,0.320L18.081,0.265L17.996,0.240L17.906,0.237L17.809,0.261L17.750,0.293L17.697,0.335L12.308,5.725L6.911,0.328L6.838,0.275L6.743,0.242L6.653,0.236L6.555,0.257L6.486,0.293L6.434,0.335L4.489,2.282L4.436,2.354L4.405,2.438L4.395,2.526L4.411,2.616L4.447,2.697L4.496,2.758ZM6.734,16.138L6.978,15.863L7.201,15.572L7.406,15.267L7.594,14.940L7.752,14.620L7.825,14.452L7.955,14.108L8.061,13.757L8.145,13.400L8.205,13.038L8.242,12.672L8.254,12.306L8.242,11.928L8.205,11.562L8.145,11.200L8.061,10.843L8.011,10.667L7.896,10.330L7.825,10.148L7.678,9.824L7.589,9.650L7.411,9.343L7.305,9.179L7.098,8.890L6.978,8.737L6.743,8.470L6.609,8.337L6.460,8.259L6.428,8.172L6.370,8.091L2.758,4.481L2.675,4.424L2.590,4.394L2.489,4.390L2.403,4.410L2.343,4.439L2.281,4.488L0.328,6.443L0.273,6.527L0.248,6.612L0.245,6.701L0.269,6.799L0.301,6.858L0.343,6.911L5.733,12.300L0.336,17.697L0.283,17.770L0.249,17.865L0.244,17.954L0.265,18.052L0.301,18.122L0.343,18.174L2.289,20.119L2.362,20.172L2.446,20.203L2.534,20.213L2.624,20.197L2.705,20.161L2.766,20.112ZM17.881,8.462L17.638,8.737L17.414,9.028L17.204,9.343L17.021,9.660L16.863,9.980L16.791,10.148L16.661,10.492L16.554,10.843L16.470,11.200L16.410,11.562L16.374,11.928L16.361,12.294L16.374,12.672L16.410,13.038L16.470,13.400L16.554,13.757L16.605,13.933L16.719,14.270L16.791,14.452L16.937,14.776L17.027,14.950L17.204,15.257L17.311,15.421L17.518,15.710L17.638,15.863L17.873,16.130L18.007,16.263L18.155,16.341L18.187,16.428L18.246,16.509L21.858,20.119L21.940,20.176L22.026,20.206L22.126,20.210L22.213,20.190L22.273,20.161L22.335,20.112L24.288,18.157L24.343,18.073L24.368,17.988L24.369,17.887L24.347,17.801L24.315,17.742L24.273,17.689L18.882,12.300L24.280,6.903L24.333,6.830L24.366,6.735L24.372,6.646L24.351,6.548L24.315,6.478L24.273,6.426L22.326,4.481L22.254,4.428L22.170,4.397L22.082,4.387L21.992,4.403L21.911,4.439L21.849,4.488ZM16.146,17.873L15.871,17.630L15.580,17.406L15.265,17.197L14.948,17.013L14.628,16.855L14.460,16.783L14.116,16.653L13.765,16.546L13.408,16.463L13.046,16.402L12.680,16.366L12.313,16.354L11.936,16.366L11.570,16.402L11.207,16.463L10.851,16.546L10.675,16.597L10.338,16.711L10.156,16.783L9.832,16.930L9.658,17.019L9.351,17.197L9.187,17.303L8.898,17.510L8.745,17.630L8.478,17.865L8.345,17.999L8.267,18.147L8.180,18.180L8.099,18.238L4.489,21.850L4.432,21.933L4.402,22.018L4.398,22.118L4.418,22.205L4.447,22.265L4.496,22.327L6.451,24.280L6.534,24.335L6.620,24.360L6.720,24.361L6.807,24.339L6.866,24.307L6.919,24.265L12.308,18.875L17.705,24.272L17.778,24.325L17.873,24.358L17.962,24.364L18.060,24.343L18.130,24.307L18.182,24.265L20.127,22.318L20.180,22.246L20.211,22.162L20.221,22.074L20.205,21.984L20.169,21.903L20.120,21.842Z",myrecord:"M21.03,7.174 C19.775,11.421,18.22,13.108,17.297,13.108 C16.994,13.108,16.852,12.92,16.852,12.629 C16.852,12.47,16.896,12.294,16.969,12.091 L18.092,8.92 C18.195,8.629,18.249,8.367,18.249,8.12 C18.249,7.479,17.888,7.03,17.213,7.03 C15.852,7.03,14.888,9.159,14.159,10.537 C13.648,11.469,12.681,13.288,12.4,13.329 C12.214,13.354,12.177,13.181,12.177,12.979 C12.177,12.876,12.195,12.739,12.224,12.603 L13.436,8.647 C13.509,8.415,13.538,8.198,13.538,8.006 C13.538,7.439,13.265,7.03,12.644,7.03 C11.735,7.03,10.553,7.874,9.374,9.896 L9.721,8.603 C9.779,8.371,9.823,8.139,9.823,7.947 C9.823,7.395,9.55,7.03,8.944,7.03 C7.937,7.03,6.623,8.076,5.47,10.216 L5.743,9.052 C5.831,8.688,5.886,8.352,5.886,8.05 C5.886,7.454,5.656,7.034,4.977,7.034 C4.214,7.034,3.349,7.572,2.47,8.923 L2.758,9.288 C3.349,8.459,3.78,8.021,4.068,8.021 C4.225,8.021,4.269,8.168,4.269,8.356 C4.269,8.474,4.254,8.618,4.225,8.765 L2.999,14.161 H4.47 L4.729,13.259 C5.448,10.728,6.918,8.588,7.681,8.588 C7.882,8.588,7.955,8.747,7.955,8.938 C7.955,9.111,7.882,9.402,7.838,9.564 L6.612,14.161 H8.181 L8.367,13.435 C9.13,10.467,10.571,8.592,11.363,8.592 C11.593,8.592,11.666,8.75,11.666,8.971 C11.666,9.13,11.622,9.351,11.564,9.524 L10.655,12.448 C10.568,12.725,10.524,12.986,10.524,13.233 C10.524,13.874,10.841,14.323,11.517,14.323 C13.06,14.323,13.783,12.305,14.44,10.923 C14.856,10.05,15.731,8.087,16.315,8.069 C16.472,8.065,16.56,8.201,16.56,8.389 C16.56,8.492,16.545,8.592,16.501,8.724 L15.421,11.896 C15.304,12.216,15.264,12.537,15.264,12.798 C15.264,13.671,15.753,14.268,16.618,14.268 C17.859,14.268,19.286,13.045,20.625,10.095 L20.092,11.841 C19.1,15.111,17.18,16.22,15.655,16.22 C14.545,16.22,13.724,15.667,13.29,14.607 L12.786,14.971 C12.786,16.323,13.608,17.675,15.439,17.675 C17.541,17.675,20.052,16.003,21.202,11.303 L22.209,7.188 H21.012 L21.03,7.174 Z"},e=[["care","Care"],["lab","Lab"],["pharmacy","Pharmacy"],["revenue","Revenue"],["operations","Operations"],["insight","Insight"],["it-suite","Console"],["sentinel","Agent Studio"],["myrecord","myRecord"]],t=n=>{let s=`<path${n==="myrecord"?"":' fill-rule="evenodd"'} d="${i[n]}"/>`;return`<svg viewBox="0 0 24.7 24.7" aria-hidden="true"><g transform="translate(.22 .34)" fill="#1e2530" fill-opacity=".22">${s}</g><g fill="#fff" fill-opacity=".14">${s}</g><g fill="none" stroke="#262c36" stroke-opacity=".78" stroke-width=".3" stroke-linejoin="round" transform="translate(.08 .1)">${s}</g><g fill="none" stroke="#fff" stroke-width=".3" stroke-linejoin="round" transform="translate(-.12 -.14)">${s}</g></svg>`};window.__lunarGlyphs=i,window.__lunarApps=e.map(([n,s],r)=>{let a=r%5,o=r/5|0,l=102+a*210,c=250+o*300;return`<div class="app${n==="myrecord"?" pt":""}" style="left:${l}px;top:${c}px"><i class="ip"></i>${t(n)}</div>`}).join("")}var Ac="lunarTheme";function kr(i){let e=i==="dark";document.documentElement.dataset.theme=e?"dark":"light",(document.getElementById("lunar-page")||document.body).classList.toggle("theme-dark",e),document.querySelectorAll("[data-lunar-theme]").forEach(n=>{let s=n.getAttribute("data-lunar-theme");s!=="toggle"&&n.setAttribute("aria-pressed",String(s===(e?"dark":"light")))});try{localStorage.setItem(Ac,e?"dark":"light")}catch{}}function Cc(){let i="light";try{i=localStorage.getItem(Ac)||"light"}catch{}kr(i),document.addEventListener("click",e=>{let t=e.target.closest&&e.target.closest("[data-lunar-theme]");if(!t)return;e.preventDefault();let n=t.getAttribute("data-lunar-theme");kr(n==="toggle"?document.documentElement.dataset.theme==="dark"?"light":"dark":n)})}var Nd=(()=>{try{return/[?&]glassdebug\b/.test(location.search)||localStorage.getItem("glassdebug")==="1"}catch{return!1}})();function Rc(i){if(!Nd||window.__glassDebug)return;let e=performance.now(),t=()=>Math.round(performance.now()),n=[],s={},r=600,a=()=>{let _=window.__heroGlass;return _?+_.sp.toFixed(3):null},o=(_,C={})=>{s[_]=(s[_]||0)+1,n.length<r&&n.push({t:t(),type:_,sp:a(),scrollY:Math.round(scrollY),...C}),w()};window.__glassDebug={log:o,events:n,counts:s};let l=()=>{let _="unknown";try{let E=document.createElement("canvas").getContext("webgl"),U=E&&E.getExtension("WEBGL_debug_renderer_info");_=U?E.getParameter(U.UNMASKED_RENDERER_WEBGL):E?E.getParameter(E.RENDERER):"no webgl"}catch{}let C=performance.getEntriesByType("resource"),G=E=>{let U=C.find(de=>E.test(de.name));return U?U.transferSize===0?"cache":`network ${Math.round(U.duration)}ms`:"not seen"},X=performance.getEntriesByType("navigation")[0]||{},j=navigator.connection||{};return{version:i,url:location.href.split("#")[0],ua:navigator.userAgent,gpu:_,dpr:devicePixelRatio,viewport:`${innerWidth}x${innerHeight}`,screen:`${screen.width}x${screen.height}`,cores:navigator.hardwareConcurrency,memoryGB:navigator.deviceMemory,net:j.effectiveType,saveData:j.saveData,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,theme:document.documentElement.dataset.theme||"light",glassScript:G(/lunar-glass/),interFont:G(/fonts\.(googleapis|gstatic)/),navType:X.type,domContentLoaded:Math.round(X.domContentLoadedEventEnd||0),load:Math.round(X.loadEventEnd||0)}},c=(_,C,G={})=>{try{new PerformanceObserver(X=>X.getEntries().forEach(C)).observe({type:_,buffered:!0,...G})}catch{}};c("longtask",_=>o("long-task",{ms:Math.round(_.duration),at:Math.round(_.startTime)})),c("long-animation-frame",_=>{_.duration>80&&o("long-anim-frame",{ms:Math.round(_.duration),at:Math.round(_.startTime),scripts:(_.scripts||[]).slice(0,3).map(C=>`${C.invoker||""} ${Math.round(C.duration)}ms`.trim())})}),c("layout-shift",_=>{_.value>.001&&o("layout-shift",{value:+_.value.toFixed(4),input:_.hadRecentInput,nodes:(_.sources||[]).slice(0,3).map(C=>C.node?C.node.id?"#"+C.node.id:C.node.className&&typeof C.node.className=="string"?"."+C.node.className.split(" ")[0]:C.node.nodeName:"?")})}),document.fonts&&document.fonts.addEventListener("loadingdone",_=>o("fonts-loaded",{faces:_.fontfaces.map(C=>`${C.family} ${C.weight}`).slice(0,6)})),addEventListener("load",()=>o("page-load")),addEventListener("resize",()=>o("window-resize",{w:innerWidth,h:innerHeight}));let h=0,u=0,d=0,p=0,g=0,M=0;addEventListener("scroll",()=>{g=performance.now()},{passive:!0});let m=_=>{if(h){let C=_-h;C>50&&!document.hidden&&(M++,o("slow-frame",{ms:Math.round(C),scrolling:_-g<300}))}h=_,u++,_-p>500&&(d=Math.round(u*1e3/(_-p)),u=0,p=_,O()),requestAnimationFrame(m)};requestAnimationFrame(m),document.addEventListener("visibilitychange",()=>{h=0,o(document.hidden?"tab-hidden":"tab-shown")});let f=document.createElement("div");f.setAttribute("data-glass-debug",""),f.style.cssText="position:fixed;left:12px;bottom:12px;z-index:2147483000;width:340px;max-height:46vh;overflow:auto;padding:10px 12px;border-radius:8px;background:rgba(18,20,26,.88);color:#e8eaf0;font:11px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;box-shadow:0 8px 30px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)",f.innerHTML='<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><b style="flex:1">Glass debug v'+i+'</b><button data-a="copy" style="font:inherit;padding:3px 8px;border:0;border-radius:4px;background:#fff;color:#111;cursor:pointer">Copy report</button><button data-a="hide" style="font:inherit;padding:3px 8px;border:0;border-radius:4px;background:#3a3f4b;color:#fff;cursor:pointer">Hide</button></div><div data-live></div><div data-log style="margin-top:6px;opacity:.85"></div>';let P=f.querySelector("[data-live]"),T=f.querySelector("[data-log]"),A=0;function O(){let _=window.__heroGlass;P.textContent=`fps ${d}  sp ${_?_.sp.toFixed(3):"-"}${_&&_.spTarget!==_.sp?" \u2192 "+_.spTarget.toFixed(3):""}  booted ${_?_.booted:"-"}  slow frames ${M}`}function w(){A||!f.isConnected||(A=requestAnimationFrame(()=>{A=0,T.innerHTML=n.slice(-10).reverse().map(_=>{let{t:C,type:G,sp:X,scrollY:j,...E}=_;return`<div style="color:${/jump|slow|long|lost|moved|shift/.test(G)?"#ffb4a8":"#cfd3dc"}">${(C/1e3).toFixed(2)}s ${G} ${Object.keys(E).length?JSON.stringify(E).replace(/[<>&]/g,""):""}</div>`}).join("")}))}let N=()=>{let _=l();return`Lunar glass debug report
${new Date().toISOString()}
`+Object.entries(_).map(([G,X])=>`${G}: ${X}`).join(`
`)+`
counts: ${JSON.stringify(s)}

events (t ms since navigation, sp = scroll progress 0-1):
`+n.map(G=>JSON.stringify(G)).join(`
`)};f.addEventListener("click",_=>{let C=_.target.closest("button")&&_.target.closest("button").dataset.a;if(!C)return;if(C==="hide"){f.remove();return}let G=N(),X=_.target.closest("button"),j=E=>{X.textContent=E?"Copied":"Select + copy",setTimeout(()=>X.textContent="Copy report",1600)};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(G).then(()=>j(!0),()=>W(G,j)):W(G,j)});function W(_,C){let G=document.createElement("textarea");G.value=_,G.style.cssText="position:fixed;inset:10%;z-index:2147483001;font:11px monospace",document.body.appendChild(G),G.select();let X=!1;try{X=document.execCommand("copy")}catch{}X?G.remove():G.addEventListener("blur",()=>G.remove()),C(X)}let L=()=>{document.body.appendChild(f),O(),w()};document.body?L():document.addEventListener("DOMContentLoaded",L),window.__glassDebug.report=N,o("debug-on",{since:Math.round(e)})}var Va="181";var ih=0,kl=1,sh=2;var zl=1,rh=2,qn=3,ai=0,sn=1,vn=2,Yn=0,Hi=1,Vl=2,Gl=3,Hl=4,ah=5,Ai=100,oh=101,lh=102,ch=103,hh=104,dh=200,uh=201,fh=202,ph=203,ca=204,ha=205,mh=206,xh=207,gh=208,_h=209,vh=210,bh=211,yh=212,Mh=213,Sh=214,Ga=0,Ha=1,Wa=2,Wi=3,Xa=4,$a=5,qa=6,Ya=7,Za=0,wh=1,Lh=2,pi=0,Th=1,Eh=2,Ah=3,Ch=4,Rh=5,Ih=6,Ph=7;var Wl=300,Zi=301,Ji=302,As=303,Ja=304,Er=306,da=1e3,Hn=1001,ua=1002,_n=1003,Dh=1004;var Ar=1005;var cn=1006,Ka=1007;var Zn=1008;var kn=1009,Xl=1010,$l=1011,Cs=1012,ja=1013,Di=1014,zn=1015,mi=1016,Qa=1017,eo=1018,Rs=1020,ql=35902,Yl=35899,Zl=1021,Jl=1022,Pn=1023,bs=1026,Is=1027,to=1028,no=1029,io=1030,so=1031;var ro=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,xo=37810,go=37811,_o=37812,vo=37813,bo=37814,yo=37815,Mo=37816,So=37817,wo=37818,Lo=37819,To=37820,Eo=37821,Ao=36492,Co=36494,Ro=36495,Io=36283,Po=36284,Do=36285,Fo=36286;var tr=2300,fa=2301,la=2302,El=2400,Al=2401,Cl=2402;var Fh=3200,Uh=3201;var Uo=0,Nh=1,xi="",Xt="srgb",oi="srgb-linear",nr="linear",It="srgb";var Vi=7680;var Rl=519,Oh=512,Bh=513,kh=514,Kl=515,zh=516,Vh=517,Gh=518,Hh=519,Il=35044;var jl="300 es",On=2e3,ir=2001;function Ql(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=sr("canvas");return i.style.display="block",i}var Ic={},ys=null;function ec(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function tt(...i){let e="THREE."+i.shift();ys?ys("warn",e,...i):console.warn(e,...i)}function pt(...i){let e="THREE."+i.shift();ys?ys("error",e,...i):console.error(e,...i)}function Ms(...i){let e=i.join(" ");e in Ic||(Ic[e]=!0,tt(...i))}function Xh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,pa=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function el(i,e,t){return(1-t)*i+t*e}function Ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=M;return}if(u!==M||l!==d||c!==p||h!==g){let m=l*d+c*p+h*g+u*M;m<0&&(d=-d,p=-p,g=-g,M=-M,m=-m);let f=1-o;if(m<.9995){let P=Math.acos(m),T=Math.sin(P);f=Math.sin(f*P)/T,o=Math.sin(o*P)/T,l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+M*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+M*o;let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new z,Pc=new ci,at=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],M=s[0],m=s[3],f=s[6],P=s[1],T=s[4],A=s[7],O=s[2],w=s[5],N=s[8];return r[0]=a*M+o*P+l*O,r[3]=a*m+o*T+l*w,r[6]=a*f+o*A+l*N,r[1]=c*M+h*P+u*O,r[4]=c*m+h*T+u*w,r[7]=c*f+h*A+u*N,r[2]=d*M+p*P+g*O,r[5]=d*m+p*T+g*w,r[8]=d*f+p*A+g*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new at,Dc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let i={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oi]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Dc,fromXYZ:Fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var wt=Bd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=sr("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,Ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var zd=0,sl=new z,hn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=cn,a=Zn,o=Pn,l=kn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ps(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Wl;hn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],M=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,A=(p+1)/2,O=(f+1)/2,w=(h+d)/4,N=(u+M)/4,W=(g+m)/4;return T>A&&T>O?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=N/n):A>O?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=W/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=N/r,s=W/r),this.set(n,s,r,t),this}let P=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(P)<.001&&(P=1),this.x=(m-g)/P,this.y=(u-M)/P,this.z=(d-h)/P,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new hn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Vr.subVectors(this.max,Xs),os.subVectors(e.a,Xs),ls.subVectors(e.b,Xs),cs.subVectors(e.c,Xs),yi.subVectors(ls,os),Mi.subVectors(cs,ls),Oi.subVectors(os,cs);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!rl(t,os,ls,cs,Vr)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,os,ls,cs,Vr))?!1:(Gr.crossVectors(yi,Mi),t=[Gr.x,Gr.y,Gr.z],rl(t,os,ls,cs,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,zr=new Wn,os=new z,ls=new z,cs=new z,yi=new z,Mi=new z,Oi=new z,Xs=new z,Vr=new z,Gr=new z,Bi=new z;function rl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vd=new Wn,$s=new z,al=new z,Ci=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(al)),this.expandByPoint($s.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new z,ol=new z,Hr=new z,Si=new z,ll=new z,Wr=new z,cl=new z,_a=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ol.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Si.dot(this.direction),l=-Si.dot(Hr),c=Si.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Hr,d),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){ll.subVectors(t,e),Wr.subVectors(n,e),cl.crossVectors(ll,Wr);let a=this.direction.dot(cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let l=o*this.direction.dot(Wr.crossVectors(Si,Wr));if(l<0)return null;let c=o*this.direction.dot(ll.cross(Si));if(c<0||l+c>a)return null;let h=-o*Si.dot(cl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,M,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,M=c*u;t[0]=d+M*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Hd)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),wi.crossVectors(n,Mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),wi.crossVectors(n,Mn)),wi.normalize(),Xr.crossVectors(Mn,wi),s[0]=wi.x,s[4]=Xr.x,s[8]=Mn.x,s[1]=wi.y,s[5]=Xr.y,s[9]=Mn.y,s[2]=wi.z,s[6]=Xr.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],M=n[6],m=n[10],f=n[14],P=n[3],T=n[7],A=n[11],O=n[15],w=s[0],N=s[4],W=s[8],L=s[12],_=s[1],C=s[5],G=s[9],X=s[13],j=s[2],E=s[6],U=s[10],de=s[14],Q=s[3],fe=s[7],Me=s[11],Oe=s[15];return r[0]=a*w+o*_+l*j+c*Q,r[4]=a*N+o*C+l*E+c*fe,r[8]=a*W+o*G+l*U+c*Me,r[12]=a*L+o*X+l*de+c*Oe,r[1]=h*w+u*_+d*j+p*Q,r[5]=h*N+u*C+d*E+p*fe,r[9]=h*W+u*G+d*U+p*Me,r[13]=h*L+u*X+d*de+p*Oe,r[2]=g*w+M*_+m*j+f*Q,r[6]=g*N+M*C+m*E+f*fe,r[10]=g*W+M*G+m*U+f*Me,r[14]=g*L+M*X+m*de+f*Oe,r[3]=P*w+T*_+A*j+O*Q,r[7]=P*N+T*C+A*E+O*fe,r[11]=P*W+T*G+A*U+O*Me,r[15]=P*L+T*X+A*de+O*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],M=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+M*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],M=e[13],m=e[14],f=e[15],P=u*m*c-M*d*c+M*l*p-o*m*p-u*l*f+o*d*f,T=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,A=h*M*c-g*u*c+g*o*p-a*M*p-h*o*f+a*u*f,O=g*u*l-h*M*l-g*o*d+a*M*d+h*o*m-a*u*m,w=t*P+n*T+s*A+r*O;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/w;return e[0]=P*N,e[1]=(M*d*r-u*m*r-M*s*p+n*m*p+u*s*f-n*d*f)*N,e[2]=(o*m*r-M*l*r+M*s*c-n*m*c-o*s*f+n*l*f)*N,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*N,e[4]=T*N,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*N,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*N,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*N,e[8]=A*N,e[9]=(g*u*r-h*M*r-g*n*p+t*M*p+h*n*f-t*u*f)*N,e[10]=(a*M*r-g*o*r+g*n*c-t*M*c-a*n*f+t*o*f)*N,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*N,e[12]=O*N,e[13]=(h*M*s-g*u*s+g*n*d-t*M*d-h*n*m+t*u*m)*N,e[14]=(g*o*s-a*M*s-g*n*l+t*M*l+a*n*m-t*o*m)*N,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,M=a*h,m=a*u,f=o*u,P=l*c,T=l*h,A=l*u,O=n.x,w=n.y,N=n.z;return s[0]=(1-(M+f))*O,s[1]=(p+A)*O,s[2]=(g-T)*O,s[3]=0,s[4]=(p-A)*w,s[5]=(1-(d+f))*w,s[6]=(m+P)*w,s[7]=0,s[8]=(g+T)*N,s[9]=(m-P)*N,s[10]=(1-(d+M))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),o=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let c=1/r,h=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ir)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===On)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===ir)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new z,Un=new Tt,Gd=new z(0,0,0),Hd=new z(1,1,1),wi=new z,Xr=new z,Mn=new z,Uc=new Tt,Nc=new ci,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,Oc=new z,ds=new ci,ti=new Tt,$r=new z,qs=new z,Xd=new z,$d=new ci,Bc=new z(1,0,0),kc=new z(0,1,0),zc=new z(0,0,1),Vc={type:"added"},qd={type:"removed"},us={type:"childadded",child:null},hl={type:"childremoved",child:null},dn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Cn,n=new ci,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new at}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(qs,$r,this.up):ti.lookAt($r,qs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ti),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),us.child=e,this.dispatchEvent(us),us.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new z(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new z,ni=new z,dl=new z,ii=new z,fs=new z,ps=new z,Gc=new z,ul=new z,fl=new z,pl=new z,ml=new Rt,xl=new Rt,gl=new Rt,Ei=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),ni.subVectors(n,t),dl.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ni),l=Nn.dot(dl),c=ni.dot(ni),h=ni.dot(dl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ml.setScalar(0),xl.setScalar(0),gl.setScalar(0),ml.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),ni.subVectors(e,t),Nn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),ul.subVectors(e,n);let l=fs.dot(ul),c=ps.dot(ul);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,s);let h=fs.dot(fl),u=ps.dot(fl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(fs,a);pl.subVectors(e,r);let p=fs.dot(pl),g=ps.dot(pl);if(g>=0&&p<=g)return t.copy(r);let M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ps,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Gc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Gc,o);let f=1/(m+M+d);return a=M*f,o=d*f,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},qr={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Od(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_l(a,r,e+1/3),this.g=_l(a,r,e),this.b=_l(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return wt.workingToColorSpace(an.copy(this),e),Math.round(mt(an.r*255,0,255))*65536+Math.round(mt(an.g*255,0,255))*256+Math.round(mt(an.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Xt){wt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(qr);let n=el(Li.h,qr.h,t),s=el(Li.s,qr.s,t),r=el(Li.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new it;it.NAMES=$h;var Yd=0,hi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Hi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bn=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new z,Yr=new Ae,Zd=0,gn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}};var or=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var An=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=0,En=new Tt,vl=new dn,ms=new z,Sn=new Wn,Ys=new Wn,Qt=new z,Rn=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ql(e)?lr:or)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Sn.min,Ys.min),Sn.expandByPoint(Qt),Qt.addVectors(Sn.max,Ys.max),Sn.expandByPoint(Qt)):(Sn.expandByPoint(Ys.min),Sn.expandByPoint(Ys.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(e,c),Qt.add(ms)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let W=0;W<n.count;W++)o[W]=new z,l[W]=new z;let c=new z,h=new z,u=new z,d=new Ae,p=new Ae,g=new Ae,M=new z,m=new z;function f(W,L,_){c.fromBufferAttribute(n,W),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,W),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[W].add(M),o[L].add(M),o[_].add(M),l[W].add(m),l[L].add(m),l[_].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let W=0,L=P.length;W<L;++W){let _=P[W],C=_.start,G=_.count;for(let X=C,j=C+G;X<j;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let T=new z,A=new z,O=new z,w=new z;function N(W){O.fromBufferAttribute(s,W),w.copy(O);let L=o[W];T.copy(L),T.sub(O.multiplyScalar(O.dot(L))).normalize(),A.crossVectors(w,L);let C=A.dot(l[W])<0?-1:1;a.setXYZW(W,T.x,T.y,T.z,C)}for(let W=0,L=P.length;W<L;++W){let _=P[W],C=_.start,G=_.count;for(let X=C,j=C+G;X<j;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new gn(d,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new Tt,ki=new _a,Zr=new Ci,Wc=new z,Jr=new z,Kr=new z,jr=new z,bl=new z,Qr=new z,Xc=new z,ea=new z,Pt=class extends dn{constructor(e=new Rn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bl.fromBufferAttribute(u,e),a?Qr.addScaledVector(bl,h):Qr.addScaledVector(bl.sub(t),h))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Zr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Zr,Wc)===null||ki.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Hc.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],f=a[m.materialIndex],P=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let A=P,O=T;A<O;A+=3){let w=o.getX(A),N=o.getX(A+1),W=o.getX(A+2);s=ta(this,f,e,n,c,h,u,w,N,W),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let P=o.getX(m),T=o.getX(m+1),A=o.getX(m+2);s=ta(this,a,e,n,c,h,u,P,T,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],f=a[m.materialIndex],P=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=P,O=T;A<O;A+=3){let w=A,N=A+1,W=A+2;s=ta(this,f,e,n,c,h,u,w,N,W),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let P=m,T=m+1,A=m+2;s=ta(this,a,e,n,c,h,u,P,T,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kd(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ai,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,jr);let h=Kd(i,e,t,n,Jr,Kr,jr,Xc);if(h){let u=new z;Ei.getBarycoord(Xc,Jr,Kr,jr,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,l,c,u,new Ae)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,u,new Ae)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Ei.getNormal(Jr,Kr,jr,d.normal),h.face=d,h.barycoord=u}return h}var Xn=class i extends Rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(h,3)),this.setAttribute("uv",new An(u,2));function g(M,m,f,P,T,A,O,w,N,W,L){let _=A/N,C=O/W,G=A/2,X=O/2,j=w/2,E=N+1,U=W+1,de=0,Q=0,fe=new z;for(let Me=0;Me<U;Me++){let Oe=Me*C-X;for(let Ye=0;Ye<E;Ye++){let Ke=Ye*_-G;fe[M]=Ke*P,fe[m]=Oe*T,fe[f]=j,c.push(fe.x,fe.y,fe.z),fe[M]=0,fe[m]=0,fe[f]=w>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(Ye/N),u.push(1-Me/W),de+=1}}for(let Me=0;Me<W;Me++)for(let Oe=0;Oe<N;Oe++){let Ye=d+Oe+E*Me,Ke=d+Oe+E*(Me+1),ct=d+(Oe+1)+E*(Me+1),st=d+(Oe+1)+E*Me;l.push(Ye,Ke,st),l.push(Ke,ct,st),Q+=6}o.addGroup(p,Q,L),p+=Q,d+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var qh={clone:Ki,merge:on},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new z,$c=new Ae,qc=new Ae,Zt=class extends cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,$c,qc),t.subVectors(qc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=-90,gs=1,va=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(xs,gs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(xs,gs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(xs,gs,e,t);a.layers=this.layers,this.add(a);let o=new Zt(xs,gs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(xs,gs,e,t);l.layers=this.layers,this.add(l);let c=new Zt(xs,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hr=class extends hn{constructor(e=[],t=Zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Yn});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=cn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},si=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tu={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var di=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var dr=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=_n,h=_n,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new Tt,Yc=new Tt,na=[],Zc=new Wn,nu=new Tt,Zs=new Pt,Js=new Ci,fr=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Zc.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Js.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Yc.multiplyMatrices(n,_s),Zs.matrixWorld=Yc,Zs.raycast(e,na);for(let a=0,o=na.length;a<o;a++){let l=na[a];l.instanceId=r,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,to,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yl=new z,iu=new z,su=new at,Gn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yl.subVectors(n,t).cross(iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||su.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Ci,ru=new Ae(.5,.5),ia=new z,Ls=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],M=r[9],m=r[10],f=r[11],P=r[12],T=r[13],A=r[14],O=r[15];if(s[0].setComponents(c-a,p-h,f-g,O-P).normalize(),s[1].setComponents(c+a,p+h,f+g,O+P).normalize(),s[2].setComponents(c+o,p+u,f+M,O+T).normalize(),s[3].setComponents(c-o,p-u,f-M,O-T).normalize(),n)s[4].setComponents(l,d,m,A).normalize(),s[5].setComponents(c-l,p-d,f-m,O-A).normalize();else if(s[4].setComponents(c-l,p-d,f-m,O-A).normalize(),t===On)s[5].setComponents(c+l,p+d,f+m,O+A).normalize();else if(t===ir)s[5].setComponents(l,d,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=ru.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ui=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pr=class extends hn{constructor(e,t,n=Di,s,r,a,o=_n,l=_n,c,h=bs,u=1){if(h!==bs&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Tt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ts=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends Ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sa=new z,Ml=new nc,Sl=new nc,wl=new nc,Ma=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),M=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Ml.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,m),Sl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,m),wl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ml.calc(l),Sl.calc(l),wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function au(i,e){let t=1-i;return t*t*e}function ou(i,e){return 2*(1-i)*i*e}function lu(i,e){return i*i*e}function Qs(i,e,t,n){return au(i,e)+ou(i,t)+lu(i,n)}function cu(i,e){let t=1-i;return t*t*t*e}function hu(i,e){let t=1-i;return 3*t*t*i*e}function du(i,e){return 3*(1-i)*i*i*e}function uu(i,e){return i*i*i*e}function er(i,e,t,n,s){return cu(i,e)+hu(i,t)+du(i,n)+uu(i,s)}var xr=class extends Ln{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends Ln{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gr=class extends Ln{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Ln{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends Ln{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Ln{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y),Qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jc(o,l.x,c.x,h.x,u.x),Jc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:Ma,CubicBezierCurve:xr,CubicBezierCurve3:Sa,EllipseCurve:Ts,LineCurve:gr,LineCurve3:wa,QuadraticBezierCurve:_r,QuadraticBezierCurve3:La,SplineCurve:vr}),Ta=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}},br=class extends Ta{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gr(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _r(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ts(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends br{constructor(e){super(e),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new br().fromJSON(s))}return this}};function fu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_u(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return yr(r,a,t,o,l,c,0),a}function Yh(i,e,t,n,s){let r;if(s===Cu(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kc(a/n|0,i[a],i[a+1],r);return r&&Es(r,r.next)&&(Sr(r),r=r.next),r}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Su(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mu(i,n,s,r):pu(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xu(Xi(i),e),yr(i,e,t,n,s,r,2)):a===2&&gu(i,e,t,n,s,r):yr(Xi(i),e,t,n,s,r,1);break}}}function pu(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&js(s,o,r,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),M=Math.max(o,l,c),m=Math.max(h,u,d),f=Dl(p,g,e,t,n),P=Dl(M,m,e,t,n),T=i.prevZ,A=i.nextZ;for(;T&&T.z>=f&&A&&A.z<=P;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&js(o,h,l,u,c,d,T.x,T.y)&&Gt(T.prev,T,T.next)>=0||(T=T.prevZ,A.x>=p&&A.x<=M&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&js(o,h,l,u,c,d,A.x,A.y)&&Gt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&js(o,h,l,u,c,d,T.x,T.y)&&Gt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;A&&A.z<=P;){if(A.x>=p&&A.x<=M&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&js(o,h,l,u,c,d,A.x,A.y)&&Gt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function xu(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Es(n,s)&&Jh(n,t,t.next,s)&&Mr(n,s)&&Mr(s,n)&&(e.push(n.i,t.i,s.i),Sr(t),Sr(t.next),t=i=s),t=t.next}while(t!==i);return Xi(t)}function gu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tu(a,o)){let l=Kh(a,o);a=Xi(a,a.next),l=Xi(l,l.next),yr(a,e,t,n,s,r,0),yr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _u(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Yh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lu(c))}s.sort(vu);for(let r=0;r<s.length;r++)t=bu(s[r],t);return t}function vu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bu(i,e){let t=yu(i,e);if(!t)return e;let n=Kh(t,i);return Xi(n,n.next),Xi(t,t.next)}function yu(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Es(i,t))return t;do{if(Es(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Mr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Mu(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Mu(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Su(i,e,t,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wu(s)}function wu(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Zh(i,e,t,n,s,r,a,o)}function Tu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Eu(i,e)&&(Mr(i,e)&&Mr(e,i)&&Au(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Es(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Es(i,e){return i.x===e.x&&i.y===e.y}function Jh(i,e,t,n){let s=aa(Gt(i,e,t)),r=aa(Gt(i,e,n)),a=aa(Gt(t,n,i)),o=aa(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||a===0&&ra(t,i,n)||o===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function Eu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Au(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kh(i,e){let t=Fl(i.i,i.x,i.y),n=Fl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kc(i,e,t,n){let s=Fl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cu(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ul=class{static triangulate(e,t,n=2){return fu(e,t,n)}},Gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jc(e),Qc(n,e);let a=e.length;t.forEach(jc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Qc(n,t[l]);let o=Ul.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $i=class i extends Rn{constructor(e=new Ri([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new An(s,3)),this.setAttribute("uv",new An(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,P=t.UVGenerator!==void 0?t.UVGenerator:Ru,T,A=!1,O,w,N,W;f&&(T=f.getSpacedPoints(h),A=!0,d=!1,O=f.computeFrenetFrames(h,!1),w=new z,N=new z,W=new z),d||(m=0,p=0,g=0,M=0);let L=o.extractPoints(c),_=L.shape,C=L.holes;if(!Gi.isClockWise(_)){_=_.reverse();for(let le=0,v=C.length;le<v;le++){let q=C[le];Gi.isClockWise(q)&&(C[le]=q.reverse())}}function X(le){let q=10000000000000001e-36,Y=le[0];for(let ce=1;ce<=le.length;ce++){let ee=ce%le.length,Te=le[ee],$=Te.x-Y.x,D=Te.y-Y.y,b=$*$+D*D,x=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(Y.x),Math.abs(Y.y)),R=q*x*x;if(b<=R){le.splice(ee,1),ce--;continue}Y=Te}}X(_),C.forEach(X);let j=C.length,E=_;for(let le=0;le<j;le++){let v=C[le];_=_.concat(v)}function U(le,v,q){return v||pt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(v,q)}let de=_.length;function Q(le,v,q){let Y,ce,ee,Te=le.x-v.x,$=le.y-v.y,D=q.x-le.x,b=q.y-le.y,x=Te*Te+$*$,R=Te*b-$*D;if(Math.abs(R)>Number.EPSILON){let B=Math.sqrt(x),J=Math.sqrt(D*D+b*b),H=v.x-$/B,we=v.y+Te/B,he=q.x-b/J,Se=q.y+D/J,Ee=((he-H)*b-(Se-we)*D)/(Te*b-$*D);Y=H+Te*Ee-le.x,ce=we+$*Ee-le.y;let ie=Y*Y+ce*ce;if(ie<=2)return new Ae(Y,ce);ee=Math.sqrt(ie/2)}else{let B=!1;Te>Number.EPSILON?D>Number.EPSILON&&(B=!0):Te<-Number.EPSILON?D<-Number.EPSILON&&(B=!0):Math.sign($)===Math.sign(b)&&(B=!0),B?(Y=-$,ce=Te,ee=Math.sqrt(x)):(Y=Te,ce=$,ee=Math.sqrt(x/2))}return new Ae(Y/ee,ce/ee)}let fe=[];for(let le=0,v=E.length,q=v-1,Y=le+1;le<v;le++,q++,Y++)q===v&&(q=0),Y===v&&(Y=0),fe[le]=Q(E[le],E[q],E[Y]);let Me=[],Oe,Ye=fe.concat();for(let le=0,v=j;le<v;le++){let q=C[le];Oe=[];for(let Y=0,ce=q.length,ee=ce-1,Te=Y+1;Y<ce;Y++,ee++,Te++)ee===ce&&(ee=0),Te===ce&&(Te=0),Oe[Y]=Q(q[Y],q[ee],q[Te]);Me.push(Oe),Ye=Ye.concat(Oe)}let Ke;if(m===0)Ke=Gi.triangulateShape(E,C);else{let le=[],v=[];for(let q=0;q<m;q++){let Y=q/m,ce=p*Math.cos(Y*Math.PI/2),ee=g*Math.sin(Y*Math.PI/2)+M;for(let Te=0,$=E.length;Te<$;Te++){let D=U(E[Te],fe[Te],ee);He(D.x,D.y,-ce),Y===0&&le.push(D)}for(let Te=0,$=j;Te<$;Te++){let D=C[Te];Oe=Me[Te];let b=[];for(let x=0,R=D.length;x<R;x++){let B=U(D[x],Oe[x],ee);He(B.x,B.y,-ce),Y===0&&b.push(B)}Y===0&&v.push(b)}}Ke=Gi.triangulateShape(le,v)}let ct=Ke.length,st=g+M;for(let le=0;le<de;le++){let v=d?U(_[le],Ye[le],st):_[le];A?(N.copy(O.normals[0]).multiplyScalar(v.x),w.copy(O.binormals[0]).multiplyScalar(v.y),W.copy(T[0]).add(N).add(w),He(W.x,W.y,W.z)):He(v.x,v.y,0)}for(let le=1;le<=h;le++)for(let v=0;v<de;v++){let q=d?U(_[v],Ye[v],st):_[v];A?(N.copy(O.normals[le]).multiplyScalar(q.x),w.copy(O.binormals[le]).multiplyScalar(q.y),W.copy(T[le]).add(N).add(w),He(W.x,W.y,W.z)):He(q.x,q.y,u/h*le)}for(let le=m-1;le>=0;le--){let v=le/m,q=p*Math.cos(v*Math.PI/2),Y=g*Math.sin(v*Math.PI/2)+M;for(let ce=0,ee=E.length;ce<ee;ce++){let Te=U(E[ce],fe[ce],Y);He(Te.x,Te.y,u+q)}for(let ce=0,ee=C.length;ce<ee;ce++){let Te=C[ce];Oe=Me[ce];for(let $=0,D=Te.length;$<D;$++){let b=U(Te[$],Oe[$],Y);A?He(b.x,b.y+T[h-1].y,T[h-1].x+q):He(b.x,b.y,u+q)}}}ne(),oe();function ne(){let le=s.length/3;if(d){let v=0,q=de*v;for(let Y=0;Y<ct;Y++){let ce=Ke[Y];De(ce[2]+q,ce[1]+q,ce[0]+q)}v=h+m*2,q=de*v;for(let Y=0;Y<ct;Y++){let ce=Ke[Y];De(ce[0]+q,ce[1]+q,ce[2]+q)}}else{for(let v=0;v<ct;v++){let q=Ke[v];De(q[2],q[1],q[0])}for(let v=0;v<ct;v++){let q=Ke[v];De(q[0]+de*h,q[1]+de*h,q[2]+de*h)}}n.addGroup(le,s.length/3-le,0)}function oe(){let le=s.length/3,v=0;Ce(E,v),v+=E.length;for(let q=0,Y=C.length;q<Y;q++){let ce=C[q];Ce(ce,v),v+=ce.length}n.addGroup(le,s.length/3-le,1)}function Ce(le,v){let q=le.length;for(;--q>=0;){let Y=q,ce=q-1;ce<0&&(ce=le.length-1);for(let ee=0,Te=h+m*2;ee<Te;ee++){let $=de*ee,D=de*(ee+1),b=v+Y+$,x=v+ce+$,R=v+ce+D,B=v+Y+D;et(b,x,R,B)}}}function He(le,v,q){l.push(le),l.push(v),l.push(q)}function De(le,v,q){dt(le),dt(v),dt(q);let Y=s.length/3,ce=P.generateTopUV(n,s,Y-3,Y-2,Y-1);$e(ce[0]),$e(ce[1]),$e(ce[2])}function et(le,v,q,Y){dt(le),dt(v),dt(Y),dt(v),dt(q),dt(Y);let ce=s.length/3,ee=P.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);$e(ee[0]),$e(ee[1]),$e(ee[3]),$e(ee[1]),$e(ee[2]),$e(ee[3])}function dt(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function $e(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,e.options)}},Ru={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],M=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-u),new Ae(d,1-g),new Ae(M,1-f)]:[new Ae(o,1-l),new Ae(h,1-u),new Ae(p,1-g),new Ae(m,1-f)]}};function Iu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $n=class i extends Rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],M=[],m=[];for(let f=0;f<h;f++){let P=f*d-a;for(let T=0;T<c;T++){let A=T*u-r;g.push(A,-P,0),M.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let P=0;P<o;P++){let T=P+c*f,A=P+c*(f+1),O=P+1+c*(f+1),w=P+1+c*f;p.push(T,A,w),p.push(A,O,w)}this.setIndex(p),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(M,3)),this.setAttribute("uv",new An(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qi=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wr=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-n;break;case Cl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,l=2*n-t;break;case Cl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,f=-d*m+2*d*M-d*g,P=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*M+.5*g,A=p*m-p*M;for(let O=0;O!==o;++O)r[O]=f*a[h+O]+P*a[c+O]+T*a[l+O]+A*a[u+O];return r}},Ra=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ia=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=fa;var Ii=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=tr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var Da=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Fa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=tr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Na=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jh=new Na,Oa=class{constructor(e){this.manager=e!==void 0?e:jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ll=new Tt,eh=new z,th=new z,Nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nh=new Tt,Ks=new z,Tl=new z,Ol=class extends Nl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ks),Tl.copy(n.position),Tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tl),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,n.coordinateSystem,n.reversedDepth)}},Tr=class extends Ba{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ka=class extends cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var za=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ic="\\[\\]\\.:\\/",Du=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Fu="[^"+ic.replace("\\.","")+"]",Uu=/((?:WC+[\/:])*)/.source.replace("WC",sc),Nu=/(WCOD+)?/.source.replace("WCOD",Fu),Ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),Bu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),ku=new RegExp("^"+Uu+Nu+Ou+Bu+"$"),zu=["material","materials","bones","map"],Bl=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Du,"")}static parseTrackName(e){let t=ku.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Bl;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);function rc(i,e,t,n){let s=Vu(n);switch(t){case Zl:return i*e;case to:return i*e/s.components*s.byteLength;case no:return i*e/s.components*s.byteLength;case io:return i*e*2/s.components*s.byteLength;case so:return i*e*2/s.components*s.byteLength;case Jl:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ro:return i*e*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(e,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ao:case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Io:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Do:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vu(i){switch(i){case kn:case Xl:return{byteLength:1,components:1};case Cs:case $l:case mi:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case Di:case ja:case zn:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);function yd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gu(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],M=u[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let M=u[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Gf=`uniform sampler2D dfgLUT;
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
}`,Hf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,x0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Hu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:$u,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Zu,aomap_pars_fragment:Ju,batching_pars_vertex:Ku,batching_vertex:ju,begin_vertex:Qu,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:df,color_vertex:uf,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:xf,displacementmap_vertex:gf,emissivemap_fragment:_f,emissivemap_pars_fragment:vf,colorspace_fragment:bf,colorspace_pars_fragment:yf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:wf,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Nf,envmap_vertex:Tf,fog_vertex:Ef,fog_pars_vertex:Af,fog_fragment:Cf,fog_pars_fragment:Rf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Pf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Ff,lights_pars_begin:Uf,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Hf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Zf,map_fragment:Jf,map_pars_fragment:Kf,map_particle_fragment:jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:dp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:xp,opaque_fragment:gp,packing:_p,premultiplied_alpha_fragment:vp,project_vertex:bp,dithering_fragment:yp,dithering_pars_fragment:Mp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Ap,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Ip,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Fp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:kp,uv_pars_vertex:zp,uv_vertex:Vp,worldpos_vertex:Gp,background_vert:Hp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:$p,cube_vert:qp,cube_frag:Yp,depth_vert:Zp,depth_frag:Jp,distanceRGBA_vert:Kp,distanceRGBA_frag:jp,equirect_vert:Qp,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:d0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:x0,points_vert:g0,points_frag:_0,shadow_vert:v0,shadow_frag:b0,sprite_vert:y0,sprite_frag:M0},Pe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Jn={basic:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:on([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:on([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new it(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:on([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:on([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:on([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:on([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:on([Pe.common,Pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:on([Pe.lights,Pe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Jn.physical={uniforms:on([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var No={r:0,b:0,g:0},ji=new Cn,S0=new Tt;function w0(i,e,t,n,s,r,a){let o=new it(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?t:e).get(A)),A}function M(T){let A=!1,O=g(T);O===null?f(o,l):O&&O.isColor&&(f(O,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,A){let O=g(A);O&&(O.isCubeTexture||O.mapping===Er)?(h===void 0&&(h=new Pt(new Xn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ki(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(A.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=O,h.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(ji)),h.material.toneMapped=wt.getTransfer(O.colorSpace)!==It,(u!==O||d!==O.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=O,d=O.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):O&&O.isTexture&&(c===void 0&&(c=new Pt(new $n(2,2),new In({name:"BackgroundMaterial",uniforms:Ki(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=O,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=wt.getTransfer(O.colorSpace)!==It,O.matrixAutoUpdate===!0&&O.updateMatrix(),c.material.uniforms.uvTransform.value.copy(O.matrix),(u!==O||d!==O.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=O,d=O.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,A){T.getRGB(No,tc(i)),n.buffers.color.setClear(No.r,No.g,No.b,A,a)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,A=1){o.set(T),l=A,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:M,addToRenderList:m,dispose:P}}function L0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,C,G,X,j){let E=!1,U=u(X,G,C);r!==U&&(r=U,c(r.object)),E=p(_,X,G,j),E&&g(_,X,G,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,A(_,C,G,X),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,G){let X=G.wireframe===!0,j=n[_.id];j===void 0&&(j={},n[_.id]=j);let E=j[C.id];E===void 0&&(E={},j[C.id]=E);let U=E[X];return U===void 0&&(U=d(l()),E[X]=U),U}function d(_){let C=[],G=[],X=[];for(let j=0;j<t;j++)C[j]=0,G[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:X,object:_,attributes:{},index:null}}function p(_,C,G,X){let j=r.attributes,E=C.attributes,U=0,de=G.getAttributes();for(let Q in de)if(de[Q].location>=0){let Me=j[Q],Oe=E[Q];if(Oe===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(Oe=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(Oe=_.instanceColor)),Me===void 0||Me.attribute!==Oe||Oe&&Me.data!==Oe.data)return!0;U++}return r.attributesNum!==U||r.index!==X}function g(_,C,G,X){let j={},E=C.attributes,U=0,de=G.getAttributes();for(let Q in de)if(de[Q].location>=0){let Me=E[Q];Me===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor));let Oe={};Oe.attribute=Me,Me&&Me.data&&(Oe.data=Me.data),j[Q]=Oe,U++}r.attributes=j,r.attributesNum=U,r.index=X}function M(){let _=r.newAttributes;for(let C=0,G=_.length;C<G;C++)_[C]=0}function m(_){f(_,0)}function f(_,C){let G=r.newAttributes,X=r.enabledAttributes,j=r.attributeDivisors;G[_]=1,X[_]===0&&(i.enableVertexAttribArray(_),X[_]=1),j[_]!==C&&(i.vertexAttribDivisor(_,C),j[_]=C)}function P(){let _=r.newAttributes,C=r.enabledAttributes;for(let G=0,X=C.length;G<X;G++)C[G]!==_[G]&&(i.disableVertexAttribArray(G),C[G]=0)}function T(_,C,G,X,j,E,U){U===!0?i.vertexAttribIPointer(_,C,G,j,E):i.vertexAttribPointer(_,C,G,X,j,E)}function A(_,C,G,X){M();let j=X.attributes,E=G.getAttributes(),U=C.defaultAttributeValues;for(let de in E){let Q=E[de];if(Q.location>=0){let fe=j[de];if(fe===void 0&&(de==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),de==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor)),fe!==void 0){let Me=fe.normalized,Oe=fe.itemSize,Ye=e.get(fe);if(Ye===void 0)continue;let Ke=Ye.buffer,ct=Ye.type,st=Ye.bytesPerElement,ne=ct===i.INT||ct===i.UNSIGNED_INT||fe.gpuType===ja;if(fe.isInterleavedBufferAttribute){let oe=fe.data,Ce=oe.stride,He=fe.offset;if(oe.isInstancedInterleavedBuffer){for(let De=0;De<Q.locationSize;De++)f(Q.location+De,oe.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<Q.locationSize;De++)m(Q.location+De);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let De=0;De<Q.locationSize;De++)T(Q.location+De,Oe/Q.locationSize,ct,Me,Ce*st,(He+Oe/Q.locationSize*De)*st,ne)}else{if(fe.isInstancedBufferAttribute){for(let oe=0;oe<Q.locationSize;oe++)f(Q.location+oe,fe.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let oe=0;oe<Q.locationSize;oe++)m(Q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let oe=0;oe<Q.locationSize;oe++)T(Q.location+oe,Oe/Q.locationSize,ct,Me,Oe*st,Oe/Q.locationSize*oe*st,ne)}}else if(U!==void 0){let Me=U[de];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(Q.location,Me);break;case 3:i.vertexAttrib3fv(Q.location,Me);break;case 4:i.vertexAttrib4fv(Q.location,Me);break;default:i.vertexAttrib1fv(Q.location,Me)}}}}P()}function O(){W();for(let _ in n){let C=n[_];for(let G in C){let X=C[G];for(let j in X)h(X[j].object),delete X[j];delete C[G]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let G in C){let X=C[G];for(let j in X)h(X[j].object),delete X[j];delete C[G]}delete n[_.id]}function N(_){for(let C in n){let G=n[C];if(G[_.id]===void 0)continue;let X=G[_.id];for(let j in X)h(X[j].object),delete X[j];delete G[_.id]}}function W(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:L,dispose:O,releaseStatesOfGeometry:w,releaseStatesOfProgram:N,initAttributes:M,enableAttribute:m,disableUnusedAttributes:P}}function T0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*d[M];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function E0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Pn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let W=N===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==kn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==zn&&!W)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:P,maxVaryings:T,maxFragmentUniforms:A,vertexTextures:O,maxSamples:w}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let P=r?0:n,T=P*4,A=f.clippingState||null;l.value=A,A=h(g,d,T,p);for(let O=0;O!==T;++O)A[O]=t[O];f.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=P}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let f=p+M*4,P=d.matrixWorldInverse;o.getNormalMatrix(P),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,A=p;T!==M;++T,A+=4)a.copy(u[T]).applyMatrix4(P,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function C0(i){let e=new WeakMap;function t(a,o){return o===As?a.mapping=Zi:o===Ja&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===As||o===Ja)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ba(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fi=4,Qh=[.125,.215,.35,.446,.526,.582],es=20,R0=512,Dr=new ka,ed=new it,ac=null,oc=0,lc=0,cc=!1,I0=new z,Ui=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I0}=r;ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,oc,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:mi,format:Pn,colorSpace:oi,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P0(r)),this._blurMaterial=F0(r,e,t)}return s}_compileMaterial(e){let t=new Pt(new Rn,e);this._renderer.compile(t,Dr)}_sceneToCubeUV(e,t,n,s,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ed),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pt(new Xn,new Bn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,f=!1,P=e.background;P?P.isColor&&(m.color.copy(P),e.background=null,f=!0):(m.color.copy(ed),f=!0);for(let T=0;T<6;T++){let A=T%3;A===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):A===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let O=this._cubeSize;Ds(s,A*O,T>2?O:0,O,O),u.setRenderTarget(s),f&&u.render(M,l),u.render(e,l)}u.toneMapping=p,u.autoClear=d,e.background=P}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zi||e.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ds(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Dr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let P=3*Math.max(this._cubeSize,16),T=4*this._cubeSize;this._ggxMaterial=D0(this._lodMax,P,T)}let a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,p=u*d,{_lodMax:g}=this,M=this._sizeLods[n],m=3*M*(n>g-Fi?n-g+Fi:0),f=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Ds(r,m,f,3*M,2*M),s.setRenderTarget(r),s.render(o,Dr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Ds(e,m,f,3*M,2*M),s.setRenderTarget(e),s.render(o,Dr)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&pt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*es-1),M=r/g,m=isFinite(r)?1+Math.floor(h*M):es;m>es&&tt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let f=[],P=0;for(let N=0;N<es;++N){let W=N/M,L=Math.exp(-W*W/2);f.push(L),N===0?P+=L:N<m&&(P+=2*L)}for(let N=0;N<f.length;N++)f[N]=f[N]/P;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let A=this._sizeLods[s],O=3*A*(s>T-Fi?s-T+Fi:0),w=4*(this._cubeSize-A);Ds(t,O,w,3*A,2*A),l.setRenderTarget(t),l.render(u,Dr)}};function P0(i){let e=[],t=[],n=[],s=i,r=i-Fi+1+Qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Fi?l=Qh[a-i+Fi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,M=3,m=2,f=1,P=new Float32Array(M*g*p),T=new Float32Array(m*g*p),A=new Float32Array(f*g*p);for(let w=0;w<p;w++){let N=w%3*2/3-1,W=w>2?0:-1,L=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];P.set(L,M*g*w),T.set(d,m*g*w);let _=[w,w,w,w,w,w];A.set(_,f*g*w)}let O=new Rn;O.setAttribute("position",new gn(P,M)),O.setAttribute("uv",new gn(T,m)),O.setAttribute("faceIndex",new gn(A,f)),n.push(new Pt(O,null)),s>Fi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function td(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function D0(i,e,t){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function F0(i,e,t){let n=new Float32Array(es),s=new z(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function nd(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function id(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function U0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===As||l===Ja,h=l===Zi||l===Ji;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ui(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ui(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function N0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,M=0;if(p!==null){let P=p.array;M=p.version;for(let T=0,A=P.length;T<A;T+=3){let O=P[T+0],w=P[T+1],N=P[T+2];d.push(O,w,w,N,N,O)}}else if(g!==void 0){let P=g.array;M=g.version;for(let T=0,A=P.length/3-1;T<A;T+=3){let O=T+0,w=T+1,N=T+2;d.push(O,w,w,N,N,O)}}else return;let m=new(Ql(d)?lr:or)(d,1);m.version=M;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function B0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,M){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],M[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,M,0,g);let f=0;for(let P=0;P<g;P++)f+=p[P]*M[P];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let A=o.attributes.position.count*T,O=1;A>e.maxTextureSize&&(O=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let w=new Float32Array(A*O*4*u),N=new rr(w,A,O,u);N.type=zn,N.needsUpdate=!0;let W=T*4;for(let _=0;_<u;_++){let C=m[_],G=f[_],X=P[_],j=A*O*4*_;for(let E=0;E<C.count;E++){let U=E*W;p===!0&&(s.fromBufferAttribute(C,E),w[j+U+0]=s.x,w[j+U+1]=s.y,w[j+U+2]=s.z,w[j+U+3]=0),g===!0&&(s.fromBufferAttribute(G,E),w[j+U+4]=s.x,w[j+U+5]=s.y,w[j+U+6]=s.z,w[j+U+7]=0),M===!0&&(s.fromBufferAttribute(X,E),w[j+U+8]=s.x,w[j+U+9]=s.y,w[j+U+10]=s.z,w[j+U+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Ae(A,O)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Md=new hn,sd=new pr(1,1),Sd=new rr,wd=new ga,Ld=new hr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Kt(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Kt(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),Kt(t,n)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=Kl,r=sd):r=Md,t.setTexture2D(e||r,s)}function sm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ld,s)}function am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sd,s)}function om(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return $0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,e){i.uniform1fv(this.addr,e)}function cm(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function hm(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function dm(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function um(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fm(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pm(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mm(i,e){i.uniform1iv(this.addr,e)}function xm(i,e){i.uniform2iv(this.addr,e)}function gm(i,e){i.uniform3iv(this.addr,e)}function _m(i,e){i.uniform4iv(this.addr,e)}function vm(i,e){i.uniform1uiv(this.addr,e)}function bm(i,e){i.uniform2uiv(this.addr,e)}function ym(i,e){i.uniform3uiv(this.addr,e)}function Mm(i,e){i.uniform4uiv(this.addr,e)}function Sm(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Md,r[a])}function wm(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wd,r[a])}function Lm(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ld,r[a])}function Tm(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sd,r[a])}function Em(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return dm;case 35674:return um;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return xm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return bm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Tm}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=om(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Em(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function hd(i,e){i.seq.push(e),i.map[e.id]=e}function Am(i,e,t){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hd(t,c===void 0?new dc(o,i,e):new uc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new fc(o),hd(t,u)),t=u}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Am(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cm=37297,Rm=0;function Im(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ud=new at;function Pm(i){wt._getMatrix(ud,wt.workingColorSpace,i);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Im(i.getShaderSource(e),o)}else return r}function Dm(i,e){let t=Pm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,e){let t;switch(e){case Th:t="Linear";break;case Eh:t="Reinhard";break;case Ah:t="Cineon";break;case Ch:t="ACESFilmic";break;case Ih:t="AgX";break;case Ph:t="Neutral";break;case Rh:t="Custom";break;default:tt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oo=new z;function Um(){wt.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Om(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fr(i){return i!==""}function pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var km=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(km,Vm)}var zm=new Map;function Vm(i,e){let t=ot[e];if(t===void 0){let n=zm.get(e);if(n!==void 0)t=ot[n],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}var Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Gm,Hm)}function Hm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $m(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function qm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Za:e="ENVMAP_BLENDING_MULTIPLY";break;case wh:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function Ym(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Zm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wm(t),c=Xm(t),h=$m(t),u=qm(t),d=Ym(t),p=Nm(t),g=Om(r),M=s.createProgram(),m,f,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),f.length>0&&(f+=`
`)):(m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),f=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?ot.tonemapping_pars_fragment:"",t.toneMapping!==pi?Fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Dm("linearToOutputTexel",t.outputColorSpace),Um(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=pc(a),a=pd(a,t),a=md(a,t),o=pc(o),o=pd(o,t),o=md(o,t),a=xd(a),o=xd(o),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=P+m+a,A=P+f+o,O=dd(s,s.VERTEX_SHADER,T),w=dd(s,s.FRAGMENT_SHADER,A);s.attachShader(M,O),s.attachShader(M,w),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function N(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(M)||"",X=s.getShaderInfoLog(O)||"",j=s.getShaderInfoLog(w)||"",E=G.trim(),U=X.trim(),de=j.trim(),Q=!0,fe=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,O,w);else{let Me=fd(s,O,"vertex"),Oe=fd(s,w,"fragment");pt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+Me+`
`+Oe)}else E!==""?tt("WebGLProgram: Program Info Log:",E):(U===""||de==="")&&(fe=!1);fe&&(C.diagnostics={runnable:Q,programLog:E,vertexShader:{log:U,prefix:m},fragmentShader:{log:de,prefix:f}})}s.deleteShader(O),s.deleteShader(w),W=new Fs(s,M),L=Bm(s,M)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let L;this.getAttributes=function(){return L===void 0&&N(this),L};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(M,Cm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rm++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=w,this}var Jm=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=Jm++,this.code=e,this.usedTimes=0}};function Km(i,e,t,n,s,r,a){let o=new ar,l=new mc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(L){return c.add(L),L===0?"uv":`uv${L}`}function m(L,_,C,G,X){let j=G.fog,E=X.geometry,U=L.isMeshStandardMaterial?G.environment:null,de=(L.isMeshStandardMaterial?t:e).get(L.envMap||U),Q=de&&de.mapping===Er?de.image.height:null,fe=g[L.type];L.precision!==null&&(p=s.getMaxPrecision(L.precision),p!==L.precision&&tt("WebGLProgram.getParameters:",L.precision,"not supported, using",p,"instead."));let Me=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,Oe=Me!==void 0?Me.length:0,Ye=0;E.morphAttributes.position!==void 0&&(Ye=1),E.morphAttributes.normal!==void 0&&(Ye=2),E.morphAttributes.color!==void 0&&(Ye=3);let Ke,ct,st,ne;if(fe){let yt=Jn[fe];Ke=yt.vertexShader,ct=yt.fragmentShader}else Ke=L.vertexShader,ct=L.fragmentShader,l.update(L),st=l.getVertexShaderID(L),ne=l.getFragmentShaderID(L);let oe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),He=X.isInstancedMesh===!0,De=X.isBatchedMesh===!0,et=!!L.map,dt=!!L.matcap,$e=!!de,le=!!L.aoMap,v=!!L.lightMap,q=!!L.bumpMap,Y=!!L.normalMap,ce=!!L.displacementMap,ee=!!L.emissiveMap,Te=!!L.metalnessMap,$=!!L.roughnessMap,D=L.anisotropy>0,b=L.clearcoat>0,x=L.dispersion>0,R=L.iridescence>0,B=L.sheen>0,J=L.transmission>0,H=D&&!!L.anisotropyMap,we=b&&!!L.clearcoatMap,he=b&&!!L.clearcoatNormalMap,Se=b&&!!L.clearcoatRoughnessMap,Ee=R&&!!L.iridescenceMap,ie=R&&!!L.iridescenceThicknessMap,ve=B&&!!L.sheenColorMap,We=B&&!!L.sheenRoughnessMap,Re=!!L.specularMap,Ie=!!L.specularColorMap,Ze=!!L.specularIntensityMap,F=J&&!!L.transmissionMap,se=J&&!!L.thicknessMap,ue=!!L.gradientMap,pe=!!L.alphaMap,xe=L.alphaTest>0,re=!!L.alphaHash,ke=!!L.extensions,qe=pi;L.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Et={shaderID:fe,shaderType:L.type,shaderName:L.name,vertexShader:Ke,fragmentShader:ct,defines:L.defines,customVertexShaderID:st,customFragmentShaderID:ne,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:p,batching:De,batchingColor:De&&X._colorsTexture!==null,instancing:He,instancingColor:He&&X.instanceColor!==null,instancingMorph:He&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:oi,alphaToCoverage:!!L.alphaToCoverage,map:et,matcap:dt,envMap:$e,envMapMode:$e&&de.mapping,envMapCubeUVHeight:Q,aoMap:le,lightMap:v,bumpMap:q,normalMap:Y,displacementMap:d&&ce,emissiveMap:ee,normalMapObjectSpace:Y&&L.normalMapType===Nh,normalMapTangentSpace:Y&&L.normalMapType===Uo,metalnessMap:Te,roughnessMap:$,anisotropy:D,anisotropyMap:H,clearcoat:b,clearcoatMap:we,clearcoatNormalMap:he,clearcoatRoughnessMap:Se,dispersion:x,iridescence:R,iridescenceMap:Ee,iridescenceThicknessMap:ie,sheen:B,sheenColorMap:ve,sheenRoughnessMap:We,specularMap:Re,specularColorMap:Ie,specularIntensityMap:Ze,transmission:J,transmissionMap:F,thicknessMap:se,gradientMap:ue,opaque:L.transparent===!1&&L.blending===Hi&&L.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:re,combine:L.combine,mapUv:et&&M(L.map.channel),aoMapUv:le&&M(L.aoMap.channel),lightMapUv:v&&M(L.lightMap.channel),bumpMapUv:q&&M(L.bumpMap.channel),normalMapUv:Y&&M(L.normalMap.channel),displacementMapUv:ce&&M(L.displacementMap.channel),emissiveMapUv:ee&&M(L.emissiveMap.channel),metalnessMapUv:Te&&M(L.metalnessMap.channel),roughnessMapUv:$&&M(L.roughnessMap.channel),anisotropyMapUv:H&&M(L.anisotropyMap.channel),clearcoatMapUv:we&&M(L.clearcoatMap.channel),clearcoatNormalMapUv:he&&M(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&M(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&M(L.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&M(L.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&M(L.sheenColorMap.channel),sheenRoughnessMapUv:We&&M(L.sheenRoughnessMap.channel),specularMapUv:Re&&M(L.specularMap.channel),specularColorMapUv:Ie&&M(L.specularColorMap.channel),specularIntensityMapUv:Ze&&M(L.specularIntensityMap.channel),transmissionMapUv:F&&M(L.transmissionMap.channel),thicknessMapUv:se&&M(L.thicknessMap.channel),alphaMapUv:pe&&M(L.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Y||D),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!E.attributes.uv&&(et||pe),fog:!!j,useFog:L.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:L.flatShading===!0&&L.wireframe===!1,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:X.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:L.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:et&&L.map.isVideoTexture===!0&&wt.getTransfer(L.map.colorSpace)===It,decodeVideoTextureEmissive:ee&&L.emissiveMap.isVideoTexture===!0&&wt.getTransfer(L.emissiveMap.colorSpace)===It,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===vn,flipSided:L.side===sn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ke&&L.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&L.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(L){let _=[];if(L.shaderID?_.push(L.shaderID):(_.push(L.customVertexShaderID),_.push(L.customFragmentShaderID)),L.defines!==void 0)for(let C in L.defines)_.push(C),_.push(L.defines[C]);return L.isRawShaderMaterial===!1&&(P(_,L),T(_,L),_.push(i.outputColorSpace)),_.push(L.customProgramCacheKey),_.join()}function P(L,_){L.push(_.precision),L.push(_.outputColorSpace),L.push(_.envMapMode),L.push(_.envMapCubeUVHeight),L.push(_.mapUv),L.push(_.alphaMapUv),L.push(_.lightMapUv),L.push(_.aoMapUv),L.push(_.bumpMapUv),L.push(_.normalMapUv),L.push(_.displacementMapUv),L.push(_.emissiveMapUv),L.push(_.metalnessMapUv),L.push(_.roughnessMapUv),L.push(_.anisotropyMapUv),L.push(_.clearcoatMapUv),L.push(_.clearcoatNormalMapUv),L.push(_.clearcoatRoughnessMapUv),L.push(_.iridescenceMapUv),L.push(_.iridescenceThicknessMapUv),L.push(_.sheenColorMapUv),L.push(_.sheenRoughnessMapUv),L.push(_.specularMapUv),L.push(_.specularColorMapUv),L.push(_.specularIntensityMapUv),L.push(_.transmissionMapUv),L.push(_.thicknessMapUv),L.push(_.combine),L.push(_.fogExp2),L.push(_.sizeAttenuation),L.push(_.morphTargetsCount),L.push(_.morphAttributeCount),L.push(_.numDirLights),L.push(_.numPointLights),L.push(_.numSpotLights),L.push(_.numSpotLightMaps),L.push(_.numHemiLights),L.push(_.numRectAreaLights),L.push(_.numDirLightShadows),L.push(_.numPointLightShadows),L.push(_.numSpotLightShadows),L.push(_.numSpotLightShadowsWithMaps),L.push(_.numLightProbes),L.push(_.shadowMapType),L.push(_.toneMapping),L.push(_.numClippingPlanes),L.push(_.numClipIntersection),L.push(_.depthPacking)}function T(L,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),L.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),L.push(o.mask)}function A(L){let _=g[L.type],C;if(_){let G=Jn[_];C=qh.clone(G.uniforms)}else C=L.uniforms;return C}function O(L,_){let C;for(let G=0,X=h.length;G<X;G++){let j=h[G];if(j.cacheKey===_){C=j,++C.usedTimes;break}}return C===void 0&&(C=new Zm(i,_,L,r),h.push(C)),C}function w(L){if(--L.usedTimes===0){let _=h.indexOf(L);h[_]=h[h.length-1],h.pop(),L.destroy()}}function N(L){l.remove(L)}function W(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:A,acquireProgram:O,releaseProgram:w,releaseShaderCache:N,programs:h,dispose:W}}function jm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,M,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=M,f.group=m),e++,f}function o(u,d,p,g,M,m){let f=a(u,d,p,g,M,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,M,m){let f=a(u,d,p,g,M,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Qm),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ex(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vd,i.set(n,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new it};break;case"SpotLight":t={position:new z,direction:new z,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ix=0;function sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rx(i){let e=new tx,t=nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Tt,a=new Tt;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,M=0,m=0,f=0,P=0,T=0,A=0,O=0,w=0,N=0;c.sort(sx);for(let L=0,_=c.length;L<_;L++){let C=c[L],G=C.color,X=C.intensity,j=C.distance,E=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=G.r*X,u+=G.g*X,d+=G.b*X;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],X);N++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let de=C.shadow,Q=t.get(C);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=E,n.directionalShadowMatrix[p]=C.shadow.matrix,P++}n.directional[p]=U,p++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(G).multiplyScalar(X),U.distance=j,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[M]=U;let de=C.shadow;if(C.map&&(n.spotLightMap[O]=C.map,O++,de.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[M]=de.matrix,C.castShadow){let Q=t.get(C);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=E,A++}M++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(G).multiplyScalar(X),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let de=C.shadow,Q=t.get(C);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,Q.shadowCameraNear=de.camera.near,Q.shadowCameraFar=de.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(X),U.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[f]=U,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let W=n.hash;(W.directionalLength!==p||W.pointLength!==g||W.spotLength!==M||W.rectAreaLength!==m||W.hemiLength!==f||W.numDirectionalShadows!==P||W.numPointShadows!==T||W.numSpotShadows!==A||W.numSpotMaps!==O||W.numLightProbes!==N)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=A+O-w,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=N,W.directionalLength=p,W.pointLength=g,W.spotLength=M,W.rectAreaLength=m,W.hemiLength=f,W.numDirectionalShadows=P,W.numPointShadows=T,W.numSpotShadows=A,W.numSpotMaps=O,W.numLightProbes=N,n.version=ix++)}function l(c,h){let u=0,d=0,p=0,g=0,M=0,m=h.matrixWorldInverse;for(let f=0,P=c.length;f<P;f++){let T=c[f];if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(T.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let A=n.hemi[M];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:n}}function bd(i){let e=new rx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ax(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bd(i),e.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function cx(i,e,t){let n=new Ls,s=new Ae,r=new Ae,a=new Rt,o=new Ea({depthPacking:Uh}),l=new Aa,c={},h=t.maxTextureSize,u={[ai]:sn,[sn]:ai,[vn]:vn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let f=this.type;this.render=function(w,N,W){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let L=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Yn),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=f!==qn&&this.type===qn,j=f===qn&&this.type!==qn;for(let E=0,U=w.length;E<U;E++){let de=w[E],Q=de.shadow;if(Q===void 0){tt("WebGLShadowMap:",de,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let fe=Q.getFrameExtents();if(s.multiply(fe),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,Q.mapSize.y=r.y)),Q.map===null||X===!0||j===!0){let Oe=this.type!==qn?{minFilter:_n,magFilter:_n}:{};Q.map!==null&&Q.map.dispose(),Q.map=new wn(s.x,s.y,Oe),Q.map.texture.name=de.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let Me=Q.getViewportCount();for(let Oe=0;Oe<Me;Oe++){let Ye=Q.getViewport(Oe);a.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),G.viewport(a),Q.updateMatrices(de,Oe),n=Q.getFrustum(),A(N,W,Q.camera,de,this.type)}Q.isPointLightShadow!==!0&&this.type===qn&&P(Q,W),Q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(L,_,C)};function P(w,N){let W=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(N,null,W,d,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(N,null,W,p,M,null)}function T(w,N,W,L){let _=null,C=W.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)_=C;else if(_=W.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let G=_.uuid,X=N.uuid,j=c[G];j===void 0&&(j={},c[G]=j);let E=j[X];E===void 0&&(E=_.clone(),j[X]=E,N.addEventListener("dispose",O)),_=E}if(_.visible=N.visible,_.wireframe=N.wireframe,L===qn?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:u[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,W.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let G=i.properties.get(_);G.light=W}return _}function A(w,N,W,L,_){if(w.visible===!1)return;if(w.layers.test(N.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld);let X=e.update(w),j=w.material;if(Array.isArray(j)){let E=X.groups;for(let U=0,de=E.length;U<de;U++){let Q=E[U],fe=j[Q.materialIndex];if(fe&&fe.visible){let Me=T(w,fe,L,_);w.onBeforeShadow(i,w,N,W,X,Me,Q),i.renderBufferDirect(W,null,X,Me,w,Q),w.onAfterShadow(i,w,N,W,X,Me,Q)}}}else if(j.visible){let E=T(w,j,L,_);w.onBeforeShadow(i,w,N,W,X,E,null),i.renderBufferDirect(W,null,X,E,w,null),w.onAfterShadow(i,w,N,W,X,E,null)}}let G=w.children;for(let X=0,j=G.length;X<j;X++)A(G[X],N,W,L,_)}function O(w){w.target.removeEventListener("dispose",O);for(let W in c){let L=c[W],_=w.target.uuid;_ in L&&(L[_].dispose(),delete L[_])}}}var hx={[Ga]:Ha,[Wa]:qa,[Xa]:Ya,[Wi]:$a,[Ha]:Ga,[qa]:Wa,[Ya]:Xa,[$a]:Wi};function dx(i,e){function t(){let F=!1,se=new Rt,ue=null,pe=new Rt(0,0,0,0);return{setMask:function(xe){ue!==xe&&!F&&(i.colorMask(xe,xe,xe,xe),ue=xe)},setLocked:function(xe){F=xe},setClear:function(xe,re,ke,qe,Et){Et===!0&&(xe*=qe,re*=qe,ke*=qe),se.set(xe,re,ke,qe),pe.equals(se)===!1&&(i.clearColor(xe,re,ke,qe),pe.copy(se))},reset:function(){F=!1,ue=null,pe.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,ue=null,pe=null,xe=null;return{setReversed:function(re){if(se!==re){let ke=e.get("EXT_clip_control");re?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),se=re;let qe=xe;xe=null,this.setClear(qe)}},getReversed:function(){return se},setTest:function(re){re?oe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(re){ue!==re&&!F&&(i.depthMask(re),ue=re)},setFunc:function(re){if(se&&(re=hx[re]),pe!==re){switch(re){case Ga:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=re}},setLocked:function(re){F=re},setClear:function(re){xe!==re&&(se&&(re=1-re),i.clearDepth(re),xe=re)},reset:function(){F=!1,ue=null,pe=null,xe=null,se=!1}}}function s(){let F=!1,se=null,ue=null,pe=null,xe=null,re=null,ke=null,qe=null,Et=null;return{setTest:function(yt){F||(yt?oe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(yt){se!==yt&&!F&&(i.stencilMask(yt),se=yt)},setFunc:function(yt,Ht,un){(ue!==yt||pe!==Ht||xe!==un)&&(i.stencilFunc(yt,Ht,un),ue=yt,pe=Ht,xe=un)},setOp:function(yt,Ht,un){(re!==yt||ke!==Ht||qe!==un)&&(i.stencilOp(yt,Ht,un),re=yt,ke=Ht,qe=un)},setLocked:function(yt){F=yt},setClear:function(yt){Et!==yt&&(i.clearStencil(yt),Et=yt)},reset:function(){F=!1,se=null,ue=null,pe=null,xe=null,re=null,ke=null,qe=null,Et=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,P=null,T=null,A=null,O=null,w=null,N=new it(0,0,0),W=0,L=!1,_=null,C=null,G=null,X=null,j=null,E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,de=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Q)[1]),U=de>=1):Q.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),U=de>=2);let fe=null,Me={},Oe=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),Ke=new Rt().fromArray(Oe),ct=new Rt().fromArray(Ye);function st(F,se,ue,pe){let xe=new Uint8Array(4),re=i.createTexture();i.bindTexture(F,re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ue;ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return re}let ne={};ne[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Wi),q(!1),Y(kl),oe(i.CULL_FACE),le(Yn);function oe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ce(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function He(F,se){return u[F]!==se?(i.bindFramebuffer(F,se),u[F]=se,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function De(F,se){let ue=p,pe=!1;if(F){ue=d.get(se),ue===void 0&&(ue=[],d.set(se,ue));let xe=F.textures;if(ue.length!==xe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ke=xe.length;re<ke;re++)ue[re]=i.COLOR_ATTACHMENT0+re;ue.length=xe.length,pe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ue)}function et(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let dt={[Ai]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};dt[ch]=i.MIN,dt[hh]=i.MAX;let $e={[dh]:i.ZERO,[uh]:i.ONE,[fh]:i.SRC_COLOR,[ca]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[Mh]:i.CONSTANT_ALPHA,[Sh]:i.ONE_MINUS_CONSTANT_ALPHA};function le(F,se,ue,pe,xe,re,ke,qe,Et,yt){if(F===Yn){M===!0&&(Ce(i.BLEND),M=!1);return}if(M===!1&&(oe(i.BLEND),M=!0),F!==ah){if(F!==m||yt!==L){if((f!==Ai||A!==Ai)&&(i.blendEquation(i.FUNC_ADD),f=Ai,A=Ai),yt)switch(F){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",F);break}else switch(F){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",F);break}P=null,T=null,O=null,w=null,N.set(0,0,0),W=0,m=F,L=yt}return}xe=xe||se,re=re||ue,ke=ke||pe,(se!==f||xe!==A)&&(i.blendEquationSeparate(dt[se],dt[xe]),f=se,A=xe),(ue!==P||pe!==T||re!==O||ke!==w)&&(i.blendFuncSeparate($e[ue],$e[pe],$e[re],$e[ke]),P=ue,T=pe,O=re,w=ke),(qe.equals(N)===!1||Et!==W)&&(i.blendColor(qe.r,qe.g,qe.b,Et),N.copy(qe),W=Et),m=F,L=!1}function v(F,se){F.side===vn?Ce(i.CULL_FACE):oe(i.CULL_FACE);let ue=F.side===sn;se&&(ue=!ue),q(ue),F.blending===Hi&&F.transparent===!1?le(Yn):le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pe=F.stencilWrite;o.setTest(pe),pe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function Y(F){F!==ih?(oe(i.CULL_FACE),F!==C&&(F===kl?i.cullFace(i.BACK):F===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),C=F}function ce(F){F!==G&&(U&&i.lineWidth(F),G=F)}function ee(F,se,ue){F?(oe(i.POLYGON_OFFSET_FILL),(X!==se||j!==ue)&&(i.polygonOffset(se,ue),X=se,j=ue)):Ce(i.POLYGON_OFFSET_FILL)}function Te(F){F?oe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function $(F){F===void 0&&(F=i.TEXTURE0+E-1),fe!==F&&(i.activeTexture(F),fe=F)}function D(F,se,ue){ue===void 0&&(fe===null?ue=i.TEXTURE0+E-1:ue=fe);let pe=Me[ue];pe===void 0&&(pe={type:void 0,texture:void 0},Me[ue]=pe),(pe.type!==F||pe.texture!==se)&&(fe!==ue&&(i.activeTexture(ue),fe=ue),i.bindTexture(F,se||ne[F]),pe.type=F,pe.texture=se)}function b(){let F=Me[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function B(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function J(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function he(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Se(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ee(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ve(F){Ke.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ke.copy(F))}function We(F){ct.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ct.copy(F))}function Re(F,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let pe=ue.get(F);pe===void 0&&(pe=i.getUniformBlockIndex(se,F.name),ue.set(F,pe))}function Ie(F,se){let pe=c.get(se).get(F);l.get(se)!==pe&&(i.uniformBlockBinding(se,pe,F.__bindingPointIndex),l.set(se,pe))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,Me={},u={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,P=null,T=null,A=null,O=null,w=null,N=new it(0,0,0),W=0,L=!1,_=null,C=null,G=null,X=null,j=null,Ke.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ce,bindFramebuffer:He,drawBuffers:De,useProgram:et,setBlending:le,setMaterial:v,setFlipSided:q,setCullFace:Y,setLineWidth:ce,setPolygonOffset:ee,setScissorTest:Te,activeTexture:$,bindTexture:D,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:R,texImage2D:Ee,texImage3D:ie,updateUBOMapping:Re,uniformBlockBinding:Ie,texStorage2D:he,texStorage3D:Se,texSubImage2D:B,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:we,scissor:ve,viewport:We,reset:Ze}}function ux(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return p?new OffscreenCanvas(b,x):sr("canvas")}function M(b,x,R){let B=1,J=D(b);if((J.width>R||J.height>R)&&(B=R/Math.max(J.width,J.height)),B<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let H=Math.floor(B*J.width),we=Math.floor(B*J.height);u===void 0&&(u=g(H,we));let he=x?g(H,we):u;return he.width=H,he.height=we,he.getContext("2d").drawImage(b,0,0,H,we),tt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+we+")."),he}else return"data"in b&&tt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function P(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,x,R,B,J=!1){if(b!==null){if(i[b]!==void 0)return i[b];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let H=x;if(x===i.RED&&(R===i.FLOAT&&(H=i.R32F),R===i.HALF_FLOAT&&(H=i.R16F),R===i.UNSIGNED_BYTE&&(H=i.R8)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.R8UI),R===i.UNSIGNED_SHORT&&(H=i.R16UI),R===i.UNSIGNED_INT&&(H=i.R32UI),R===i.BYTE&&(H=i.R8I),R===i.SHORT&&(H=i.R16I),R===i.INT&&(H=i.R32I)),x===i.RG&&(R===i.FLOAT&&(H=i.RG32F),R===i.HALF_FLOAT&&(H=i.RG16F),R===i.UNSIGNED_BYTE&&(H=i.RG8)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RG8UI),R===i.UNSIGNED_SHORT&&(H=i.RG16UI),R===i.UNSIGNED_INT&&(H=i.RG32UI),R===i.BYTE&&(H=i.RG8I),R===i.SHORT&&(H=i.RG16I),R===i.INT&&(H=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RGB8UI),R===i.UNSIGNED_SHORT&&(H=i.RGB16UI),R===i.UNSIGNED_INT&&(H=i.RGB32UI),R===i.BYTE&&(H=i.RGB8I),R===i.SHORT&&(H=i.RGB16I),R===i.INT&&(H=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),R===i.UNSIGNED_INT&&(H=i.RGBA32UI),R===i.BYTE&&(H=i.RGBA8I),R===i.SHORT&&(H=i.RGBA16I),R===i.INT&&(H=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),x===i.RGBA){let we=J?nr:wt.getTransfer(B);R===i.FLOAT&&(H=i.RGBA32F),R===i.HALF_FLOAT&&(H=i.RGBA16F),R===i.UNSIGNED_BYTE&&(H=we===It?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function A(b,x){let R;return b?x===null||x===Di||x===Rs?R=i.DEPTH24_STENCIL8:x===zn?R=i.DEPTH32F_STENCIL8:x===Cs&&(R=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Di||x===Rs?R=i.DEPTH_COMPONENT24:x===zn?R=i.DEPTH_COMPONENT32F:x===Cs&&(R=i.DEPTH_COMPONENT16),R}function O(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==_n&&b.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){let x=b.target;x.removeEventListener("dispose",w),W(x),x.isVideoTexture&&h.delete(x)}function N(b){let x=b.target;x.removeEventListener("dispose",N),_(x)}function W(b){let x=n.get(b);if(x.__webglInit===void 0)return;let R=b.source,B=d.get(R);if(B){let J=B[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&L(b),Object.keys(B).length===0&&d.delete(R)}n.remove(b)}function L(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let R=b.source,B=d.get(R);delete B[x.__cacheKey],a.memory.textures--}function _(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(x.__webglFramebuffer[B]))for(let J=0;J<x.__webglFramebuffer[B].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[B][J]);else i.deleteFramebuffer(x.__webglFramebuffer[B]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[B])}else{if(Array.isArray(x.__webglFramebuffer))for(let B=0;B<x.__webglFramebuffer.length;B++)i.deleteFramebuffer(x.__webglFramebuffer[B]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let B=0;B<x.__webglColorRenderbuffer.length;B++)x.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[B]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let R=b.textures;for(let B=0,J=R.length;B<J;B++){let H=n.get(R[B]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(R[B])}n.remove(b)}let C=0;function G(){C=0}function X(){let b=C;return b>=s.maxTextures&&tt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),C+=1,b}function j(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function E(b,x){let R=n.get(b);if(b.isVideoTexture&&Te(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&R.__version!==b.version){let B=b.image;if(B===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(R,b,x);return}}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function U(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){ne(R,b,x);return}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function de(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){ne(R,b,x);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function Q(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){oe(R,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let fe={[da]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},Me={[_n]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Oe={[Oh]:i.NEVER,[Hh]:i.ALWAYS,[Bh]:i.LESS,[Kl]:i.LEQUAL,[kh]:i.EQUAL,[Gh]:i.GEQUAL,[zh]:i.GREATER,[Vh]:i.NOTEQUAL};function Ye(b,x){if(x.type===zn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===cn||x.magFilter===Ka||x.magFilter===Ar||x.magFilter===Zn||x.minFilter===cn||x.minFilter===Ka||x.minFilter===Ar||x.minFilter===Zn)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,fe[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,fe[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,fe[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Me[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Me[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_n||x.minFilter!==Ar&&x.minFilter!==Zn||x.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(b,x){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",w));let B=x.source,J=d.get(B);J===void 0&&(J={},d.set(B,J));let H=j(x);if(H!==b.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),J[H].usedTimes++;let we=J[b.__cacheKey];we!==void 0&&(J[b.__cacheKey].usedTimes--,we.usedTimes===0&&L(x)),b.__cacheKey=H,b.__webglTexture=J[H].texture}return R}function ct(b,x,R){return Math.floor(Math.floor(b/R)/x)}function st(b,x,R,B){let H=b.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,B,x.data);else{H.sort((ie,ve)=>ie.start-ve.start);let we=0;for(let ie=1;ie<H.length;ie++){let ve=H[we],We=H[ie],Re=ve.start+ve.count,Ie=ct(We.start,x.width,4),Ze=ct(ve.start,x.width,4);We.start<=Re+1&&Ie===Ze&&ct(We.start+We.count-1,x.width,4)===Ie?ve.count=Math.max(ve.count,We.start+We.count-ve.start):(++we,H[we]=We)}H.length=we+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ie=0,ve=H.length;ie<ve;ie++){let We=H[ie],Re=Math.floor(We.start/4),Ie=Math.ceil(We.count/4),Ze=Re%x.width,F=Math.floor(Re/x.width),se=Ie,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ze,F,se,ue,R,B,x.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ne(b,x,R){let B=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(B=i.TEXTURE_3D);let J=Ke(b,x),H=x.source;t.bindTexture(B,b.__webglTexture,i.TEXTURE0+R);let we=n.get(H);if(H.version!==we.__version||J===!0){t.activeTexture(i.TEXTURE0+R);let he=wt.getPrimaries(wt.workingColorSpace),Se=x.colorSpace===xi?null:wt.getPrimaries(x.colorSpace),Ee=x.colorSpace===xi||he===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=M(x.image,!1,s.maxTextureSize);ie=$(x,ie);let ve=r.convert(x.format,x.colorSpace),We=r.convert(x.type),Re=T(x.internalFormat,ve,We,x.colorSpace,x.isVideoTexture);Ye(B,x);let Ie,Ze=x.mipmaps,F=x.isVideoTexture!==!0,se=we.__version===void 0||J===!0,ue=H.dataReady,pe=O(x,ie);if(x.isDepthTexture)Re=A(x.format===Is,x.type),se&&(F?t.texStorage2D(i.TEXTURE_2D,1,Re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,ve,We,null));else if(x.isDataTexture)if(Ze.length>0){F&&se&&t.texStorage2D(i.TEXTURE_2D,pe,Re,Ze[0].width,Ze[0].height);for(let xe=0,re=Ze.length;xe<re;xe++)Ie=Ze[xe],F?ue&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ve,We,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Re,Ie.width,Ie.height,0,ve,We,Ie.data);x.generateMipmaps=!1}else F?(se&&t.texStorage2D(i.TEXTURE_2D,pe,Re,ie.width,ie.height),ue&&st(x,ie,ve,We)):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,ve,We,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){F&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Re,Ze[0].width,Ze[0].height,ie.depth);for(let xe=0,re=Ze.length;xe<re;xe++)if(Ie=Ze[xe],x.format!==Pn)if(ve!==null)if(F){if(ue)if(x.layerUpdates.size>0){let ke=rc(Ie.width,Ie.height,x.format,x.type);for(let qe of x.layerUpdates){let Et=Ie.data.subarray(qe*ke/Ie.data.BYTES_PER_ELEMENT,(qe+1)*ke/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,qe,Ie.width,Ie.height,1,ve,Et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,ie.depth,ve,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Re,Ie.width,Ie.height,ie.depth,0,Ie.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ie.width,Ie.height,ie.depth,ve,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Re,Ie.width,Ie.height,ie.depth,0,ve,We,Ie.data)}else{F&&se&&t.texStorage2D(i.TEXTURE_2D,pe,Re,Ze[0].width,Ze[0].height);for(let xe=0,re=Ze.length;xe<re;xe++)Ie=Ze[xe],x.format!==Pn?ve!==null?F?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ve,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Re,Ie.width,Ie.height,0,Ie.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ue&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ie.width,Ie.height,ve,We,Ie.data):t.texImage2D(i.TEXTURE_2D,xe,Re,Ie.width,Ie.height,0,ve,We,Ie.data)}else if(x.isDataArrayTexture)if(F){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Re,ie.width,ie.height,ie.depth),ue)if(x.layerUpdates.size>0){let xe=rc(ie.width,ie.height,x.format,x.type);for(let re of x.layerUpdates){let ke=ie.data.subarray(re*xe/ie.data.BYTES_PER_ELEMENT,(re+1)*xe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ie.width,ie.height,1,ve,We,ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,We,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ie.width,ie.height,ie.depth,0,ve,We,ie.data);else if(x.isData3DTexture)F?(se&&t.texStorage3D(i.TEXTURE_3D,pe,Re,ie.width,ie.height,ie.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,We,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ie.width,ie.height,ie.depth,0,ve,We,ie.data);else if(x.isFramebufferTexture){if(se)if(F)t.texStorage2D(i.TEXTURE_2D,pe,Re,ie.width,ie.height);else{let xe=ie.width,re=ie.height;for(let ke=0;ke<pe;ke++)t.texImage2D(i.TEXTURE_2D,ke,Re,xe,re,0,ve,We,null),xe>>=1,re>>=1}}else if(Ze.length>0){if(F&&se){let xe=D(Ze[0]);t.texStorage2D(i.TEXTURE_2D,pe,Re,xe.width,xe.height)}for(let xe=0,re=Ze.length;xe<re;xe++)Ie=Ze[xe],F?ue&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ve,We,Ie):t.texImage2D(i.TEXTURE_2D,xe,Re,ve,We,Ie);x.generateMipmaps=!1}else if(F){if(se){let xe=D(ie);t.texStorage2D(i.TEXTURE_2D,pe,Re,xe.width,xe.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,We,ie)}else t.texImage2D(i.TEXTURE_2D,0,Re,ve,We,ie);m(x)&&f(B),we.__version=H.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function oe(b,x,R){if(x.image.length!==6)return;let B=Ke(b,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let H=n.get(J);if(J.version!==H.__version||B===!0){t.activeTexture(i.TEXTURE0+R);let we=wt.getPrimaries(wt.workingColorSpace),he=x.colorSpace===xi?null:wt.getPrimaries(x.colorSpace),Se=x.colorSpace===xi||we===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,ie=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let re=0;re<6;re++)!Ee&&!ie?ve[re]=M(x.image[re],!0,s.maxCubemapSize):ve[re]=ie?x.image[re].image:x.image[re],ve[re]=$(x,ve[re]);let We=ve[0],Re=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),Ze=T(x.internalFormat,Re,Ie,x.colorSpace),F=x.isVideoTexture!==!0,se=H.__version===void 0||B===!0,ue=J.dataReady,pe=O(x,We);Ye(i.TEXTURE_CUBE_MAP,x);let xe;if(Ee){F&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ze,We.width,We.height);for(let re=0;re<6;re++){xe=ve[re].mipmaps;for(let ke=0;ke<xe.length;ke++){let qe=xe[ke];x.format!==Pn?Re!==null?F?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,0,0,qe.width,qe.height,Re,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,Ze,qe.width,qe.height,0,qe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,0,0,qe.width,qe.height,Re,Ie,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke,Ze,qe.width,qe.height,0,Re,Ie,qe.data)}}}else{if(xe=x.mipmaps,F&&se){xe.length>0&&pe++;let re=D(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(ie){F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve[re].width,ve[re].height,Re,Ie,ve[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,ve[re].width,ve[re].height,0,Re,Ie,ve[re].data);for(let ke=0;ke<xe.length;ke++){let Et=xe[ke].image[re].image;F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,0,0,Et.width,Et.height,Re,Ie,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,Ze,Et.width,Et.height,0,Re,Ie,Et.data)}}else{F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re,Ie,ve[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Re,Ie,ve[re]);for(let ke=0;ke<xe.length;ke++){let qe=xe[ke];F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,0,0,Re,Ie,qe.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ke+1,Ze,Re,Ie,qe.image[re])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),H.__version=J.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ce(b,x,R,B,J,H){let we=r.convert(R.format,R.colorSpace),he=r.convert(R.type),Se=T(R.internalFormat,we,he,R.colorSpace),Ee=n.get(x),ie=n.get(R);if(ie.__renderTarget=x,!Ee.__hasExternalTextures){let ve=Math.max(1,x.width>>H),We=Math.max(1,x.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,H,Se,ve,We,x.depth,0,we,he,null):t.texImage2D(J,H,Se,ve,We,0,we,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,J,ie.__webglTexture,0,ce(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,J,ie.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(b,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let B=x.depthTexture,J=B&&B.isDepthTexture?B.type:null,H=A(x.stencilBuffer,J),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=ce(x);ee(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,H,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,b)}else{let B=x.textures;for(let J=0;J<B.length;J++){let H=B[J],we=r.convert(H.format,H.colorSpace),he=r.convert(H.type),Se=T(H.internalFormat,we,he,H.colorSpace),Ee=ce(x);R&&ee(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Se,x.width,x.height):ee(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Se,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(x.depthTexture);B.__renderTarget=x,(!B.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),E(x.depthTexture,0);let J=B.__webglTexture,H=ce(x);if(x.depthTexture.format===bs)ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===Is)ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function et(b){let x=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let B=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),B){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,B.removeEventListener("dispose",J)};B.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=B}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let B=b.texture.mipmaps;B&&B.length>0?De(x.__webglFramebuffer[0],b):De(x.__webglFramebuffer,b)}else if(R){x.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[B]),x.__webglDepthbuffer[B]===void 0)x.__webglDepthbuffer[B]=i.createRenderbuffer(),He(x.__webglDepthbuffer[B],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else{let B=b.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),He(x.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(b,x,R){let B=n.get(b);x!==void 0&&Ce(B.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&et(b)}function $e(b){let x=b.texture,R=n.get(b),B=n.get(x);b.addEventListener("dispose",N);let J=b.textures,H=b.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=x.version,a.memory.textures++),H){R.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer[he]=[];for(let Se=0;Se<x.mipmaps.length;Se++)R.__webglFramebuffer[he][Se]=i.createFramebuffer()}else R.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){R.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)R.__webglFramebuffer[he]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(we)for(let he=0,Se=J.length;he<Se;he++){let Ee=n.get(J[he]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ee(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let he=0;he<J.length;he++){let Se=J[he];R.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[he]);let Ee=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),ve=T(Se.internalFormat,Ee,ie,Se.colorSpace,b.isXRRenderTarget===!0),We=ce(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,R.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),He(R.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)Ce(R.__webglFramebuffer[he][Se],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Se);else Ce(R.__webglFramebuffer[he],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let he=0,Se=J.length;he<Se;he++){let Ee=J[he],ie=n.get(Ee),ve=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ve=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ie.__webglTexture),Ye(ve,Ee),Ce(R.__webglFramebuffer,b,Ee,i.COLOR_ATTACHMENT0+he,ve,0),m(Ee)&&f(ve)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(he=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),Ye(he,x),x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)Ce(R.__webglFramebuffer[Se],b,x,i.COLOR_ATTACHMENT0,he,Se);else Ce(R.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,he,0);m(x)&&f(he),t.unbindTexture()}b.depthBuffer&&et(b)}function le(b){let x=b.textures;for(let R=0,B=x.length;R<B;R++){let J=x[R];if(m(J)){let H=P(b),we=n.get(J).__webglTexture;t.bindTexture(H,we),f(H),t.unbindTexture()}}}let v=[],q=[];function Y(b){if(b.samples>0){if(ee(b)===!1){let x=b.textures,R=b.width,B=b.height,J=i.COLOR_BUFFER_BIT,H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(b),he=x.length>1;if(he)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Se=b.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let ie=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,R,B,0,0,R,B,J,i.NEAREST),l===!0&&(v.length=0,q.length=0,v.push(i.COLOR_ATTACHMENT0+Ee),b.depthBuffer&&b.resolveDepthBuffer===!1&&(v.push(H),q.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,v))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let ie=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ce(b){return Math.min(s.maxSamples,b.samples)}function ee(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function $(b,x){let R=b.colorSpace,B=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==oi&&R!==xi&&(wt.getTransfer(R)===It?(B!==Pn||J!==kn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",R)),x}function D(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.setTexture2D=E,this.setTexture2DArray=U,this.setTexture3D=de,this.setTextureCube=Q,this.rebindTextures=dt,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ee}function fx(i,e){function t(n,s=xi){let r,a=wt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===Pn)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===to)return i.RED;if(n===no)return i.RED_INTEGER;if(n===io)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Cr||n===Rr||n===Ir||n===Pr)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===xo||n===go||n===_o||n===vo||n===bo||n===yo||n===Mo||n===So||n===wo||n===Lo||n===To||n===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Co||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Po||n===Do||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,M=typeof XRWebGLBinding<"u",m=new gc,f={},P=t.getContextAttributes(),T=null,A=null,O=[],w=[],N=new Ae,W=null,L=new Zt;L.viewport=new Rt;let _=new Zt;_.viewport=new Rt;let C=[L,_],G=new za,X=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=O[ne];return oe===void 0&&(oe=new ws,O[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=O[ne];return oe===void 0&&(oe=new ws,O[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=O[ne];return oe===void 0&&(oe=new ws,O[ne]=oe),oe.getHandSpace()};function E(ne){let oe=w.indexOf(ne.inputSource);if(oe===-1)return;let Ce=O[oe];Ce!==void 0&&(Ce.update(ne.inputSource,ne.frame,c||a),Ce.dispatchEvent({type:ne.type,data:ne.inputSource}))}function U(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",de);for(let ne=0;ne<O.length;ne++){let oe=w[ne];oe!==null&&(w[ne]=null,O[ne].disconnect(oe))}X=null,j=null,m.reset();for(let ne in f)delete f[ne];e.setRenderTarget(T),p=null,d=null,u=null,s=null,A=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",U),s.addEventListener("inputsourceschange",de),P.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(N),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,De=null;P.depth&&(De=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=P.stencil?Is:bs,He=P.stencil?Rs:Di);let et={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new wn(d.textureWidth,d.textureHeight,{format:Pn,type:kn,depthTexture:new pr(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new wn(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(ne){for(let oe=0;oe<ne.removed.length;oe++){let Ce=ne.removed[oe],He=w.indexOf(Ce);He>=0&&(w[He]=null,O[He].disconnect(Ce))}for(let oe=0;oe<ne.added.length;oe++){let Ce=ne.added[oe],He=w.indexOf(Ce);if(He===-1){for(let et=0;et<O.length;et++)if(et>=w.length){w.push(Ce),He=et;break}else if(w[et]===null){w[et]=Ce,He=et;break}if(He===-1)break}let De=O[He];De&&De.connect(Ce)}}let Q=new z,fe=new z;function Me(ne,oe,Ce){Q.setFromMatrixPosition(oe.matrixWorld),fe.setFromMatrixPosition(Ce.matrixWorld);let He=Q.distanceTo(fe),De=oe.projectionMatrix.elements,et=Ce.projectionMatrix.elements,dt=De[14]/(De[10]-1),$e=De[14]/(De[10]+1),le=(De[9]+1)/De[5],v=(De[9]-1)/De[5],q=(De[8]-1)/De[0],Y=(et[8]+1)/et[0],ce=dt*q,ee=dt*Y,Te=He/(-q+Y),$=Te*-q;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX($),ne.translateZ(Te),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),De[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let D=dt+Te,b=$e+Te,x=ce-$,R=ee+(He-$),B=le*$e/b*D,J=v*$e/b*D;ne.projectionMatrix.makePerspective(x,R,B,J,D,b),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Oe(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let oe=ne.near,Ce=ne.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),G.near=_.near=L.near=oe,G.far=_.far=L.far=Ce,(X!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),X=G.near,j=G.far),G.layers.mask=ne.layers.mask|6,L.layers.mask=G.layers.mask&3,_.layers.mask=G.layers.mask&5;let He=ne.parent,De=G.cameras;Oe(G,He);for(let et=0;et<De.length;et++)Oe(De[et],He);De.length===2?Me(G,L,_):G.projectionMatrix.copy(L.projectionMatrix),Ye(ne,G,He)};function Ye(ne,oe,Ce){Ce===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(Ce.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=pa*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ne){return f[ne]};let Ke=null;function ct(ne,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let He=!1;Ce.length!==G.cameras.length&&(G.cameras.length=0,He=!0);for(let $e=0;$e<Ce.length;$e++){let le=Ce[$e],v=null;if(p!==null)v=p.getViewport(le);else{let Y=u.getViewSubImage(d,le);v=Y.viewport,$e===0&&(e.setRenderTargetTextures(A,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(A))}let q=C[$e];q===void 0&&(q=new Zt,q.layers.enable($e),q.viewport=new Rt,C[$e]=q),q.matrix.fromArray(le.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(le.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(v.x,v.y,v.width,v.height),$e===0&&(G.matrix.copy(q.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),He===!0&&G.cameras.push(q)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let $e=u.getDepthInformation(Ce[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(De&&De.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<Ce.length;$e++){let le=Ce[$e].camera;if(le){let v=f[le];v||(v=new mr,f[le]=v);let q=u.getCameraImage(le);v.sourceTexture=q}}}}for(let Ce=0;Ce<O.length;Ce++){let He=w[Ce],De=O[Ce];He!==null&&De!==void 0&&De.update(He,oe,c||a)}Ke&&Ke(ne,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let st=new yd;st.setAnimationLoop(ct),this.setAnimationLoop=function(ne){Ke=ne},this.dispose=function(){}}},Qi=new Cn,xx=new Tt;function gx(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,tc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,P,T,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,A)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),M(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,P,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let P=e.get(f),T=P.envMap,A=P.envMapRotation;T&&(m.envMap.value=T,Qi.copy(A),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Qi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,P,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*P,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,P){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=P.texture,m.transmissionSamplerSize.value.set(P.width,P.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){let P=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(P.matrixWorld),m.nearDistance.value=P.shadow.camera.near,m.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,T){let A=T.program;n.uniformBlockBinding(P,A)}function c(P,T){let A=s[P.id];A===void 0&&(g(P),A=h(P),s[P.id]=A,P.addEventListener("dispose",m));let O=T.program;n.updateUBOMapping(P,O);let w=e.render.frame;r[P.id]!==w&&(d(P),r[P.id]=w)}function h(P){let T=u();P.__bindingPointIndex=T;let A=i.createBuffer(),O=P.__size,w=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,O,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,A),A}function u(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(P){let T=s[P.id],A=P.uniforms,O=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,N=A.length;w<N;w++){let W=Array.isArray(A[w])?A[w]:[A[w]];for(let L=0,_=W.length;L<_;L++){let C=W[L];if(p(C,w,L,O)===!0){let G=C.__offset,X=Array.isArray(C.value)?C.value:[C.value],j=0;for(let E=0;E<X.length;E++){let U=X[E],de=M(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,G+j,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,j),j+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(P,T,A,O){let w=P.value,N=T+"_"+A;if(O[N]===void 0)return typeof w=="number"||typeof w=="boolean"?O[N]=w:O[N]=w.clone(),!0;{let W=O[N];if(typeof w=="number"||typeof w=="boolean"){if(W!==w)return O[N]=w,!0}else if(W.equals(w)===!1)return W.copy(w),!0}return!1}function g(P){let T=P.uniforms,A=0,O=16;for(let N=0,W=T.length;N<W;N++){let L=Array.isArray(T[N])?T[N]:[T[N]];for(let _=0,C=L.length;_<C;_++){let G=L[_],X=Array.isArray(G.value)?G.value:[G.value];for(let j=0,E=X.length;j<E;j++){let U=X[j],de=M(U),Q=A%O,fe=Q%de.boundary,Me=Q+fe;A+=fe,Me!==0&&O-Me<de.storage&&(A+=O-Me),G.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=A,A+=de.storage}}}let w=A%O;return w>0&&(A+=O-w),P.__size=A,P.__cache={},this}function M(P){let T={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(T.boundary=4,T.storage=4):P.isVector2?(T.boundary=8,T.storage=8):P.isVector3||P.isColor?(T.boundary=16,T.storage=12):P.isVector4?(T.boundary=16,T.storage=16):P.isMatrix3?(T.boundary=48,T.storage=48):P.isMatrix4?(T.boundary=64,T.storage=64):P.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):tt("WebGLRenderer: Unsupported uniform value type.",P),T}function m(P){let T=P.target;T.removeEventListener("dispose",m);let A=a.indexOf(T.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let P in s)i.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var vx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),gi=null;function bx(){return gi===null&&(gi=new dr(vx,32,32,io,mi),gi.minFilter=cn,gi.magFilter=cn,gi.wrapS=Hn,gi.wrapT=Hn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Us=class{constructor(e={}){let{canvas:t=Wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Set([ro,so,no]),M=new Set([kn,Di,Cs,Rs,Qa,eo]),m=new Uint32Array(4),f=new Int32Array(4),P=null,T=null,A=[],O=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1;this._outputColorSpace=Xt;let W=0,L=0,_=null,C=-1,G=null,X=new Rt,j=new Rt,E=null,U=new it(0),de=0,Q=t.width,fe=t.height,Me=1,Oe=null,Ye=null,Ke=new Rt(0,0,Q,fe),ct=new Rt(0,0,Q,fe),st=!1,ne=new Ls,oe=!1,Ce=!1,He=new Tt,De=new z,et=new Rt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function le(){return _===null?Me:1}let v=n;function q(y,k){return t.getContext(y,k)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",ke,!1),v===null){let k="webgl2";if(v=q(k,y),v===null)throw q(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw y("WebGLRenderer: "+y.message),y}let Y,ce,ee,Te,$,D,b,x,R,B,J,H,we,he,Se,Ee,ie,ve,We,Re,Ie,Ze,F,se;function ue(){Y=new N0(v),Y.init(),Ze=new fx(v,Y),ce=new E0(v,Y,e,Ze),ee=new dx(v,Y),ce.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),Te=new k0(v),$=new jm,D=new ux(v,Y,ee,$,ce,Ze,Te),b=new C0(w),x=new U0(w),R=new Gu(v),F=new L0(v,R),B=new O0(v,R,Te,F),J=new V0(v,B,R,Te),We=new z0(v,ce,D),Ee=new A0($),H=new Km(w,b,x,Y,ce,F,Ee),we=new gx(w,$),he=new ex,Se=new ax(Y),ve=new w0(w,b,x,ee,J,p,l),ie=new cx(w,J,ce),se=new _x(v,Te,ce,ee),Re=new T0(v,Y,Te),Ie=new B0(v,Y,Te),Te.programs=H.programs,w.capabilities=ce,w.extensions=Y,w.properties=$,w.renderLists=he,w.shadowMap=ie,w.state=ee,w.info=Te}ue();let pe=new _c(w,v);this.xr=pe,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let y=Y.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Y.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(y){y!==void 0&&(Me=y,this.setSize(Q,fe,!1))},this.getSize=function(y){return y.set(Q,fe)},this.setSize=function(y,k,Z=!0){if(pe.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=y,fe=k,t.width=Math.floor(y*Me),t.height=Math.floor(k*Me),Z===!0&&(t.style.width=y+"px",t.style.height=k+"px"),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(Q*Me,fe*Me).floor()},this.setDrawingBufferSize=function(y,k,Z){Q=y,fe=k,Me=Z,t.width=Math.floor(y*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,y,k)},this.getCurrentViewport=function(y){return y.copy(X)},this.getViewport=function(y){return y.copy(Ke)},this.setViewport=function(y,k,Z,K){y.isVector4?Ke.set(y.x,y.y,y.z,y.w):Ke.set(y,k,Z,K),ee.viewport(X.copy(Ke).multiplyScalar(Me).round())},this.getScissor=function(y){return y.copy(ct)},this.setScissor=function(y,k,Z,K){y.isVector4?ct.set(y.x,y.y,y.z,y.w):ct.set(y,k,Z,K),ee.scissor(j.copy(ct).multiplyScalar(Me).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(y){ee.setScissorTest(st=y)},this.setOpaqueSort=function(y){Oe=y},this.setTransparentSort=function(y){Ye=y},this.getClearColor=function(y){return y.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,Z=!0){let K=0;if(y){let V=!1;if(_!==null){let Le=_.texture.format;V=g.has(Le)}if(V){let Le=_.texture.type,Ue=M.has(Le),Ge=ve.getClearColor(),ze=ve.getClearAlpha(),Qe=Ge.r,Ne=Ge.g,Xe=Ge.b;Ue?(m[0]=Qe,m[1]=Ne,m[2]=Xe,m[3]=ze,v.clearBufferuiv(v.COLOR,0,m)):(f[0]=Qe,f[1]=Ne,f[2]=Xe,f[3]=ze,v.clearBufferiv(v.COLOR,0,f))}else K|=v.COLOR_BUFFER_BIT}k&&(K|=v.DEPTH_BUFFER_BIT),Z&&(K|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ve.dispose(),he.dispose(),Se.dispose(),$.dispose(),b.dispose(),x.dispose(),J.dispose(),F.dispose(),se.dispose(),H.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ni),pe.removeEventListener("sessionend",ks),Vn.stop()};function xe(y){y.preventDefault(),ec("WebGLRenderer: Context Lost."),N=!0}function re(){ec("WebGLRenderer: Context Restored."),N=!1;let y=Te.autoReset,k=ie.enabled,Z=ie.autoUpdate,K=ie.needsUpdate,V=ie.type;ue(),Te.autoReset=y,ie.enabled=k,ie.autoUpdate=Z,ie.needsUpdate=K,ie.type=V}function ke(y){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qe(y){let k=y.target;k.removeEventListener("dispose",qe),Et(k)}function Et(y){yt(y),$.remove(y)}function yt(y){let k=$.get(y).programs;k!==void 0&&(k.forEach(function(Z){H.releaseProgram(Z)}),y.isShaderMaterial&&H.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,Z,K,V,Le){k===null&&(k=dt);let Ue=V.isMesh&&V.matrixWorld.determinant()<0,Ge=Ho(y,k,Z,K,V);ee.setMaterial(K,Ue);let ze=Z.index,Qe=1;if(K.wireframe===!0){if(ze=B.getWireframeAttribute(Z),ze===void 0)return;Qe=2}let Ne=Z.drawRange,Xe=Z.attributes.position,lt=Ne.start*Qe,vt=(Ne.start+Ne.count)*Qe;Le!==null&&(lt=Math.max(lt,Le.start*Qe),vt=Math.min(vt,(Le.start+Le.count)*Qe)),ze!==null?(lt=Math.max(lt,0),vt=Math.min(vt,ze.count)):Xe!=null&&(lt=Math.max(lt,0),vt=Math.min(vt,Xe.count));let Ut=vt-lt;if(Ut<0||Ut===1/0)return;F.setup(V,K,Ge,Z,ze);let Dt,xt=Re;if(ze!==null&&(Dt=R.get(ze),xt=Ie,xt.setIndex(Dt)),V.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*le()),xt.setMode(v.LINES)):xt.setMode(v.TRIANGLES);else if(V.isLine){let Je=K.linewidth;Je===void 0&&(Je=1),ee.setLineWidth(Je*le()),V.isLineSegments?xt.setMode(v.LINES):V.isLineLoop?xt.setMode(v.LINE_LOOP):xt.setMode(v.LINE_STRIP)}else V.isPoints?xt.setMode(v.POINTS):V.isSprite&&xt.setMode(v.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ms("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Je=V._multiDrawStarts,Ft=V._multiDrawCounts,Mt=V._multiDrawCount,ln=ze?R.get(ze).bytesPerElement:1,vi=$.get(K).currentProgram.getUniforms();for(let qt=0;qt<Mt;qt++)vi.setValue(v,"_gl_DrawID",qt),xt.render(Je[qt]/ln,Ft[qt])}else if(V.isInstancedMesh)xt.renderInstances(lt,Ut,V.count);else if(Z.isInstancedBufferGeometry){let Je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,Je);xt.renderInstances(lt,Ut,Ft)}else xt.render(lt,Ut)};function Ht(y,k,Z){y.transparent===!0&&y.side===vn&&y.forceSinglePass===!1?(y.side=sn,y.needsUpdate=!0,_i(y,k,Z),y.side=ai,y.needsUpdate=!0,_i(y,k,Z),y.side=vn):_i(y,k,Z)}this.compile=function(y,k,Z=null){Z===null&&(Z=y),T=Se.get(Z),T.init(k),O.push(T),Z.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),y!==Z&&y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights();let K=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Le=V.material;if(Le)if(Array.isArray(Le))for(let Ue=0;Ue<Le.length;Ue++){let Ge=Le[Ue];Ht(Ge,Z,V),K.add(Ge)}else Ht(Le,Z,V),K.add(Le)}),T=O.pop(),K},this.compileAsync=function(y,k,Z=null){let K=this.compile(y,k,Z);return new Promise(V=>{function Le(){if(K.forEach(function(Ue){$.get(Ue).currentProgram.isReady()&&K.delete(Ue)}),K.size===0){V(y);return}setTimeout(Le,10)}Y.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let un=null;function Bs(y){un&&un(y)}function Ni(){Vn.stop()}function ks(){Vn.start()}let Vn=new yd;Vn.setAnimationLoop(Bs),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(y){un=y,pe.setAnimationLoop(y),y===null?Vn.stop():Vn.start()},pe.addEventListener("sessionstart",Ni),pe.addEventListener("sessionend",ks),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,k,_),T=Se.get(y,O.length),T.init(k),O.push(T),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ne.setFromProjectionMatrix(He,On,k.reversedDepth),Ce=this.localClippingEnabled,oe=Ee.init(this.clippingPlanes,Ce),P=he.get(y,A.length),P.init(),A.push(P),pe.enabled===!0&&pe.isPresenting===!0){let Le=w.xr.getDepthSensingMesh();Le!==null&&ns(Le,k,-1/0,w.sortObjects)}ns(y,k,0,w.sortObjects),P.finish(),w.sortObjects===!0&&P.sort(Oe,Ye),$e=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,$e&&ve.addToRenderList(P,y),this.info.render.frame++,oe===!0&&Ee.beginShadows();let Z=T.state.shadowsArray;ie.render(Z,y,k),oe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=P.opaque,V=P.transmissive;if(T.setupLights(),k.isArrayCamera){let Le=k.cameras;if(V.length>0)for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++){let ze=Le[Ue];zs(K,V,y,ze)}$e&&ve.render(y);for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++){let ze=Le[Ue];$t(P,y,ze,ze.viewport)}}else V.length>0&&zs(K,V,y,k),$e&&ve.render(y),$t(P,y,k);_!==null&&L===0&&(D.updateMultisampleRenderTarget(_),D.updateRenderTargetMipmap(_)),y.isScene===!0&&y.onAfterRender(w,y,k),F.resetDefaultState(),C=-1,G=null,O.pop(),O.length>0?(T=O[O.length-1],oe===!0&&Ee.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?P=A[A.length-1]:P=null};function ns(y,k,Z,K){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ne.intersectsSprite(y)){K&&et.setFromMatrixPosition(y.matrixWorld).applyMatrix4(He);let Ue=J.update(y),Ge=y.material;Ge.visible&&P.push(y,Ue,Ge,Z,et.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ne.intersectsObject(y))){let Ue=J.update(y),Ge=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),et.copy(y.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),et.copy(Ue.boundingSphere.center)),et.applyMatrix4(y.matrixWorld).applyMatrix4(He)),Array.isArray(Ge)){let ze=Ue.groups;for(let Qe=0,Ne=ze.length;Qe<Ne;Qe++){let Xe=ze[Qe],lt=Ge[Xe.materialIndex];lt&&lt.visible&&P.push(y,Ue,lt,Z,et.z,Xe)}}else Ge.visible&&P.push(y,Ue,Ge,Z,et.z,null)}}let Le=y.children;for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++)ns(Le[Ue],k,Z,K)}function $t(y,k,Z,K){let{opaque:V,transmissive:Le,transparent:Ue}=y;T.setupLightsView(Z),oe===!0&&Ee.setGlobalState(w.clippingPlanes,Z),K&&ee.viewport(X.copy(K)),V.length>0&&Kn(V,k,Z),Le.length>0&&Kn(Le,k,Z),Ue.length>0&&Kn(Ue,k,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function zs(y,k,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;T.state.transmissionRenderTarget[K.id]===void 0&&(T.state.transmissionRenderTarget[K.id]=new wn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?mi:kn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let Le=T.state.transmissionRenderTarget[K.id],Ue=K.viewport||X;Le.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let Ge=w.getRenderTarget(),ze=w.getActiveCubeFace(),Qe=w.getActiveMipmapLevel();w.setRenderTarget(Le),w.getClearColor(U),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),$e&&ve.render(Z);let Ne=w.toneMapping;w.toneMapping=pi;let Xe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),oe===!0&&Ee.setGlobalState(w.clippingPlanes,K),Kn(y,Z,K),D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le),Y.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let vt=0,Ut=k.length;vt<Ut;vt++){let Dt=k[vt],{object:xt,geometry:Je,material:Ft,group:Mt}=Dt;if(Ft.side===vn&&xt.layers.test(K.layers)){let ln=Ft.side;Ft.side=sn,Ft.needsUpdate=!0,Nr(xt,Z,K,Je,Ft,Mt),Ft.side=ln,Ft.needsUpdate=!0,lt=!0}}lt===!0&&(D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le))}w.setRenderTarget(Ge,ze,Qe),w.setClearColor(U,de),Xe!==void 0&&(K.viewport=Xe),w.toneMapping=Ne}function Kn(y,k,Z){let K=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Le=y.length;V<Le;V++){let Ue=y[V],{object:Ge,geometry:ze,group:Qe}=Ue,Ne=Ue.material;Ne.allowOverride===!0&&K!==null&&(Ne=K),Ge.layers.test(Z.layers)&&Nr(Ge,k,Z,ze,Ne,Qe)}}function Nr(y,k,Z,K,V,Le){y.onBeforeRender(w,k,Z,K,V,Le),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(w,k,Z,K,y,Le),V.transparent===!0&&V.side===vn&&V.forceSinglePass===!1?(V.side=sn,V.needsUpdate=!0,w.renderBufferDirect(Z,k,K,V,y,Le),V.side=ai,V.needsUpdate=!0,w.renderBufferDirect(Z,k,K,V,y,Le),V.side=vn):w.renderBufferDirect(Z,k,K,V,y,Le),y.onAfterRender(w,k,Z,K,V,Le)}function _i(y,k,Z){k.isScene!==!0&&(k=dt);let K=$.get(y),V=T.state.lights,Le=T.state.shadowsArray,Ue=V.state.version,Ge=H.getParameters(y,V.state,Le,k,Z),ze=H.getProgramCacheKey(Ge),Qe=K.programs;K.environment=y.isMeshStandardMaterial?k.environment:null,K.fog=k.fog,K.envMap=(y.isMeshStandardMaterial?x:b).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Qe===void 0&&(y.addEventListener("dispose",qe),Qe=new Map,K.programs=Qe);let Ne=Qe.get(ze);if(Ne!==void 0){if(K.currentProgram===Ne&&K.lightsStateVersion===Ue)return Or(y,Ge),Ne}else Ge.uniforms=H.getUniforms(y),y.onBeforeCompile(Ge,w),Ne=H.acquireProgram(Ge,ze),Qe.set(ze,Ne),K.uniforms=Ge.uniforms;let Xe=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),Or(y,Ge),K.needsLights=Wo(y),K.lightsStateVersion=Ue,K.needsLights&&(Xe.ambientLightColor.value=V.state.ambient,Xe.lightProbe.value=V.state.probe,Xe.directionalLights.value=V.state.directional,Xe.directionalLightShadows.value=V.state.directionalShadow,Xe.spotLights.value=V.state.spot,Xe.spotLightShadows.value=V.state.spotShadow,Xe.rectAreaLights.value=V.state.rectArea,Xe.ltc_1.value=V.state.rectAreaLTC1,Xe.ltc_2.value=V.state.rectAreaLTC2,Xe.pointLights.value=V.state.point,Xe.pointLightShadows.value=V.state.pointShadow,Xe.hemisphereLights.value=V.state.hemi,Xe.directionalShadowMap.value=V.state.directionalShadowMap,Xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xe.spotShadowMap.value=V.state.spotShadowMap,Xe.spotLightMatrix.value=V.state.spotLightMatrix,Xe.spotLightMap.value=V.state.spotLightMap,Xe.pointShadowMap.value=V.state.pointShadowMap,Xe.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Ne,K.uniformsList=null,Ne}function is(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=Fs.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Or(y,k){let Z=$.get(y);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Ho(y,k,Z,K,V){k.isScene!==!0&&(k=dt),D.resetTextureUnits();let Le=k.fog,Ue=K.isMeshStandardMaterial?k.environment:null,Ge=_===null?w.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:oi,ze=(K.isMeshStandardMaterial?x:b).get(K.envMap||Ue),Qe=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ne=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xe=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,Ut=pi;K.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(Ut=w.toneMapping);let Dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=Dt!==void 0?Dt.length:0,Je=$.get(K),Ft=T.state.lights;if(oe===!0&&(Ce===!0||y!==G)){let Bt=y===G&&K.id===C;Ee.setState(K,y,Bt)}let Mt=!1;K.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ft.state.version||Je.outputColorSpace!==Ge||V.isBatchedMesh&&Je.batching===!1||!V.isBatchedMesh&&Je.batching===!0||V.isBatchedMesh&&Je.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Je.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Je.instancing===!1||!V.isInstancedMesh&&Je.instancing===!0||V.isSkinnedMesh&&Je.skinning===!1||!V.isSkinnedMesh&&Je.skinning===!0||V.isInstancedMesh&&Je.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Je.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Je.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Je.instancingMorph===!1&&V.morphTexture!==null||Je.envMap!==ze||K.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ee.numPlanes||Je.numIntersection!==Ee.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==Ne||Je.morphTargets!==Xe||Je.morphNormals!==lt||Je.morphColors!==vt||Je.toneMapping!==Ut||Je.morphTargetsCount!==xt)&&(Mt=!0):(Mt=!0,Je.__version=K.version);let ln=Je.currentProgram;Mt===!0&&(ln=_i(K,k,V));let vi=!1,qt=!1,Dn=!1,Nt=ln.getUniforms(),en=Je.uniforms;if(ee.useProgram(ln.program)&&(vi=!0,qt=!0,Dn=!0),K.id!==C&&(C=K.id,qt=!0),vi||G!==y){ee.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Nt.setValue(v,"projectionMatrix",y.projectionMatrix),Nt.setValue(v,"viewMatrix",y.matrixWorldInverse);let jt=Nt.map.cameraPosition;jt!==void 0&&jt.setValue(v,De.setFromMatrixPosition(y.matrixWorld)),ce.logarithmicDepthBuffer&&Nt.setValue(v,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Nt.setValue(v,"isOrthographic",y.isOrthographicCamera===!0),G!==y&&(G=y,qt=!0,Dn=!0)}if(V.isSkinnedMesh){Nt.setOptional(v,V,"bindMatrix"),Nt.setOptional(v,V,"bindMatrixInverse");let Bt=V.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Nt.setValue(v,"boneTexture",Bt.boneTexture,D))}V.isBatchedMesh&&(Nt.setOptional(v,V,"batchingTexture"),Nt.setValue(v,"batchingTexture",V._matricesTexture,D),Nt.setOptional(v,V,"batchingIdTexture"),Nt.setValue(v,"batchingIdTexture",V._indirectTexture,D),Nt.setOptional(v,V,"batchingColorTexture"),V._colorsTexture!==null&&Nt.setValue(v,"batchingColorTexture",V._colorsTexture,D));let tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&We.update(V,Z,ln),(qt||Je.receiveShadow!==V.receiveShadow)&&(Je.receiveShadow=V.receiveShadow,Nt.setValue(v,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(en.envMap.value=ze,en.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=bx()),qt&&(Nt.setValue(v,"toneMappingExposure",w.toneMappingExposure),Je.needsLights&&Vs(en,Dn),Le&&K.fog===!0&&we.refreshFogUniforms(en,Le),we.refreshMaterialUniforms(en,K,Me,fe,T.state.transmissionRenderTarget[y.id]),Fs.upload(v,is(Je),en,D)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fs.upload(v,is(Je),en,D),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Nt.setValue(v,"center",V.center),Nt.setValue(v,"modelViewMatrix",V.modelViewMatrix),Nt.setValue(v,"normalMatrix",V.normalMatrix),Nt.setValue(v,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Bt=K.uniformsGroups;for(let jt=0,rs=Bt.length;jt<rs;jt++){let nn=Bt[jt];se.update(nn,ln),se.bind(nn,ln)}}return ln}function Vs(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function Wo(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(y,k,Z){let K=$.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),$.get(y.texture).__webglTexture=k,$.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let Z=$.get(y);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};let Xo=v.createFramebuffer();this.setRenderTarget=function(y,k=0,Z=0){_=y,W=k,L=Z;let K=!0,V=null,Le=!1,Ue=!1;if(y){let ze=$.get(y);if(ze.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(v.FRAMEBUFFER,null),K=!1;else if(ze.__webglFramebuffer===void 0)D.setupRenderTarget(y);else if(ze.__hasExternalTextures)D.rebindTextures(y,$.get(y.texture).__webglTexture,$.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(ze.__boundDepthTexture!==Xe){if(Xe!==null&&$.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(y)}}let Qe=y.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);let Ne=$.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?V=Ne[k][Z]:V=Ne[k],Le=!0):y.samples>0&&D.useMultisampledRTT(y)===!1?V=$.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?V=Ne[Z]:V=Ne,X.copy(y.viewport),j.copy(y.scissor),E=y.scissorTest}else X.copy(Ke).multiplyScalar(Me).floor(),j.copy(ct).multiplyScalar(Me).floor(),E=st;if(Z!==0&&(V=Xo),ee.bindFramebuffer(v.FRAMEBUFFER,V)&&K&&ee.drawBuffers(y,V),ee.viewport(X),ee.scissor(j),ee.setScissorTest(E),Le){let ze=$.get(y.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+k,ze.__webglTexture,Z)}else if(Ue){let ze=k;for(let Qe=0;Qe<y.textures.length;Qe++){let Ne=$.get(y.textures[Qe]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Qe,Ne.__webglTexture,Z,ze)}}else if(y!==null&&Z!==0){let ze=$.get(y.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ze.__webglTexture,Z)}C=-1},this.readRenderTargetPixels=function(y,k,Z,K,V,Le,Ue,Ge=0){if(!(y&&y.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){ee.bindFramebuffer(v.FRAMEBUFFER,ze);try{let Qe=y.textures[Ge],Ne=Qe.format,Xe=Qe.type;if(!ce.textureFormatReadable(Ne)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Xe)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-K&&Z>=0&&Z<=y.height-V&&(y.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ge),v.readPixels(k,Z,K,V,Ze.convert(Ne),Ze.convert(Xe),Le))}finally{let Qe=_!==null?$.get(_).__webglFramebuffer:null;ee.bindFramebuffer(v.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(y,k,Z,K,V,Le,Ue,Ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if(k>=0&&k<=y.width-K&&Z>=0&&Z<=y.height-V){ee.bindFramebuffer(v.FRAMEBUFFER,ze);let Qe=y.textures[Ge],Ne=Qe.format,Xe=Qe.type;if(!ce.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,lt),v.bufferData(v.PIXEL_PACK_BUFFER,Le.byteLength,v.STREAM_READ),y.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ge),v.readPixels(k,Z,K,V,Ze.convert(Ne),Ze.convert(Xe),0);let vt=_!==null?$.get(_).__webglFramebuffer:null;ee.bindFramebuffer(v.FRAMEBUFFER,vt);let Ut=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Xh(v,Ut,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,lt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Le),v.deleteBuffer(lt),v.deleteSync(Ut),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,Z=0){let K=Math.pow(2,-Z),V=Math.floor(y.image.width*K),Le=Math.floor(y.image.height*K),Ue=k!==null?k.x:0,Ge=k!==null?k.y:0;D.setTexture2D(y,0),v.copyTexSubImage2D(v.TEXTURE_2D,Z,0,0,Ue,Ge,V,Le),ee.unbindTexture()};let ss=v.createFramebuffer(),Gs=v.createFramebuffer();this.copyTextureToTexture=function(y,k,Z=null,K=null,V=0,Le=null){Le===null&&(V!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=V,V=0):Le=0);let Ue,Ge,ze,Qe,Ne,Xe,lt,vt,Ut,Dt=y.isCompressedTexture?y.mipmaps[Le]:y.image;if(Z!==null)Ue=Z.max.x-Z.min.x,Ge=Z.max.y-Z.min.y,ze=Z.isBox3?Z.max.z-Z.min.z:1,Qe=Z.min.x,Ne=Z.min.y,Xe=Z.isBox3?Z.min.z:0;else{let tn=Math.pow(2,-V);Ue=Math.floor(Dt.width*tn),Ge=Math.floor(Dt.height*tn),y.isDataArrayTexture?ze=Dt.depth:y.isData3DTexture?ze=Math.floor(Dt.depth*tn):ze=1,Qe=0,Ne=0,Xe=0}K!==null?(lt=K.x,vt=K.y,Ut=K.z):(lt=0,vt=0,Ut=0);let xt=Ze.convert(k.format),Je=Ze.convert(k.type),Ft;k.isData3DTexture?(D.setTexture3D(k,0),Ft=v.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(D.setTexture2DArray(k,0),Ft=v.TEXTURE_2D_ARRAY):(D.setTexture2D(k,0),Ft=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,k.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,k.unpackAlignment);let Mt=v.getParameter(v.UNPACK_ROW_LENGTH),ln=v.getParameter(v.UNPACK_IMAGE_HEIGHT),vi=v.getParameter(v.UNPACK_SKIP_PIXELS),qt=v.getParameter(v.UNPACK_SKIP_ROWS),Dn=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Dt.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Dt.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Qe),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ne),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Xe);let Nt=y.isDataArrayTexture||y.isData3DTexture,en=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let tn=$.get(y),Bt=$.get(k),jt=$.get(tn.__renderTarget),rs=$.get(Bt.__renderTarget);ee.bindFramebuffer(v.READ_FRAMEBUFFER,jt.__webglFramebuffer),ee.bindFramebuffer(v.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let nn=0;nn<ze;nn++)Nt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$.get(y).__webglTexture,V,Xe+nn),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$.get(k).__webglTexture,Le,Ut+nn)),v.blitFramebuffer(Qe,Ne,Ue,Ge,lt,vt,Ue,Ge,v.DEPTH_BUFFER_BIT,v.NEAREST);ee.bindFramebuffer(v.READ_FRAMEBUFFER,null),ee.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||$.has(y)){let tn=$.get(y),Bt=$.get(k);ee.bindFramebuffer(v.READ_FRAMEBUFFER,ss),ee.bindFramebuffer(v.DRAW_FRAMEBUFFER,Gs);for(let jt=0;jt<ze;jt++)Nt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,tn.__webglTexture,V,Xe+jt):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,tn.__webglTexture,V),en?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Bt.__webglTexture,Le,Ut+jt):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Bt.__webglTexture,Le),V!==0?v.blitFramebuffer(Qe,Ne,Ue,Ge,lt,vt,Ue,Ge,v.COLOR_BUFFER_BIT,v.NEAREST):en?v.copyTexSubImage3D(Ft,Le,lt,vt,Ut+jt,Qe,Ne,Ue,Ge):v.copyTexSubImage2D(Ft,Le,lt,vt,Qe,Ne,Ue,Ge);ee.bindFramebuffer(v.READ_FRAMEBUFFER,null),ee.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else en?y.isDataTexture||y.isData3DTexture?v.texSubImage3D(Ft,Le,lt,vt,Ut,Ue,Ge,ze,xt,Je,Dt.data):k.isCompressedArrayTexture?v.compressedTexSubImage3D(Ft,Le,lt,vt,Ut,Ue,Ge,ze,xt,Dt.data):v.texSubImage3D(Ft,Le,lt,vt,Ut,Ue,Ge,ze,xt,Je,Dt):y.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Le,lt,vt,Ue,Ge,xt,Je,Dt.data):y.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Le,lt,vt,Dt.width,Dt.height,xt,Dt.data):v.texSubImage2D(v.TEXTURE_2D,Le,lt,vt,Ue,Ge,xt,Je,Dt);v.pixelStorei(v.UNPACK_ROW_LENGTH,Mt),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ln),v.pixelStorei(v.UNPACK_SKIP_PIXELS,vi),v.pixelStorei(v.UNPACK_SKIP_ROWS,qt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Dn),Le===0&&k.generateMipmaps&&v.generateMipmap(Ft),ee.unbindTexture()},this.initRenderTarget=function(y){$.get(y).__webglFramebuffer===void 0&&D.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?D.setTextureCube(y,0):y.isData3DTexture?D.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?D.setTexture2DArray(y,0):D.setTexture2D(y,0),ee.unbindTexture()},this.resetState=function(){W=0,L=0,_=null,ee.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var ts=i=>document.getElementById(i),yx=+(window.__LOFF??410),Ed=+(window.__KEYX||256),Ad=+(window.__ENVY??3.14),Mx=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),vc=(i,e,t)=>Mx((i-e)/(t-e)),Ur=(i,e)=>{let t=window.__glassDebug;t&&t.log(i,e)},Cd=!1;function Rd(){let i=ts("stage"),e=ts("cam"),t=ts("world"),n=ts("gx");if(!i||!e||!window.__heroGlass)return!1;if(matchMedia("(prefers-reduced-motion: reduce)").matches||Cd)return!0;if(!window.__heroGlass.booted)return!1;if(!n.classList.contains("run"))return n.__s3wait||(n.__s3wait=new MutationObserver(()=>{n.classList.contains("run")&&(n.__s3wait.disconnect(),Rd())}),n.__s3wait.observe(n,{attributes:!0,attributeFilter:["class"]}),Ur("webgl-skipped",{reason:"narrow screen"})),!0;Cd=!0;let s=matchMedia("(pointer: coarse)").matches,r;try{r=new Us({antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{return!0}let a=1,o=1920,l=1080,c=540/Math.tan(13.5*Math.PI/180),h=960,u=486;r.outputColorSpace=Xt,r.transmissionResolutionScale=.6,r.setClearColor(16447990,1);let d=r.domElement;Object.assign(d.style,{position:"absolute",left:0,top:0,width:o+"px",height:l+"px",opacity:0,visibility:"hidden",pointerEvents:"none"}),i.insertBefore(d,ts("cursor"));let p=!1;d.addEventListener("webglcontextlost",$=>{$.preventDefault(),p=!0,$e=!1,d.style.visibility="hidden",d.style.opacity=0,t.style.visibility="",Ur("webgl-lost",{})}),d.addEventListener("webglcontextrestored",()=>{p=!1,le="",a=1,Ur("webgl-restored",{})});let g=new di,M=new Ui(r);{let $=document.createElement("canvas");$.width=1024,$.height=512;let D=$.getContext("2d"),b=D.createLinearGradient(0,0,0,512);b.addColorStop(0,"#e9ecf0"),b.addColorStop(.3,"#c3c8cf"),b.addColorStop(.45,"#8d939c"),b.addColorStop(.55,"#7b818b"),b.addColorStop(.65,"#d5d8dc"),b.addColorStop(1,"#efede9"),D.fillStyle=b,D.fillRect(0,0,1024,512),D.filter="blur(26px)",D.fillStyle="#ffffff",D.fillRect(Ed-170,90,340,200),D.filter="blur(16px)",[["#FFDCB1",-150],["#FB94C7",0],["#C09EFE",150]].forEach(([R,B])=>{D.fillStyle=R,D.fillRect((Ed+yx+B+2048)%1024-80,200,160,125)});let x=new ui($);x.mapping=As,x.colorSpace=Xt,g.environment=M.fromEquirectangular(x).texture}g.environmentRotation.set(.35,Ad,0),g.environmentIntensity=1.05;let m=new Zt(27,o/l,1,2e4);m.position.set(h,-u,c),m.lookAt(h,-u,0),m.updateMatrixWorld(),(()=>{m.projectionMatrix.makePerspective(-h*1/c,(o-h)*1/c,u*1/c,-(l-u)*1/c,1,2e4),m.projectionMatrixInverse.copy(m.projectionMatrix).invert()})();let P={color:16777215,transmission:1,roughness:.03,thickness:60,ior:1.5,dispersion:.75,iridescence:.55,iridescenceIOR:1.3,iridescenceThicknessRange:[120,480],clearcoat:.55,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:1.8,side:vn,attenuationColor:new it("#ffffff"),attenuationDistance:1e6},T=$=>($.userData.see={value:null},$.onBeforeCompile=D=>{D.uniforms.uSeeMap=$.userData.see,D.fragmentShader=D.fragmentShader.replace("#include <transmission_pars_fragment>",ot.transmission_pars_fragment.replace("uniform sampler2D transmissionSamplerMap;",`uniform sampler2D transmissionSamplerMap;
uniform sampler2D uSeeMap;`).replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureBicubic( uSeeMap, fragCoord.xy, lod );"))},$.customProgramCacheKey=()=>"seeglass",$),A=new fi(P),O=T(new fi(P)),w=T(new fi(P)),N={type:mi,generateMipmaps:!0,minFilter:Zn,magFilter:cn,samples:2,colorSpace:oi},W=new wn(4,4,N),L=new wn(4,4,N);O.userData.see.value=W.texture,w.userData.see.value=L.texture;let _=1200,C=1050,G=42,X=30,j=12,E=20,U=new Ri;{let $=E,D=E,b=_-E,x=C-E,R=G-E;U.moveTo($+R,D),U.lineTo(b-R,D),U.absarc(b-R,D+R,R,-Math.PI/2,0),U.lineTo(b,x-R),U.absarc(b-R,x-R,R,0,Math.PI/2),U.lineTo($+R,x),U.absarc($+R,x-R,R,Math.PI/2,Math.PI),U.lineTo($,D+R),U.absarc($+R,D+R,R,Math.PI,Math.PI*1.5)}let de=new $i(U,{depth:X-2*j,bevelEnabled:!0,bevelThickness:j,bevelSize:E,bevelSegments:8,curveSegments:18});de.translate(0,0,j);let Q=($,D)=>{let b=new Pt(de,$);return b.matrixAutoUpdate=!1,b.renderOrder=D,g.add(b),b},fe=[Q(w,3),Q(O,2),Q(A,1)],Me=($,D)=>{let b=document.createElement("canvas");b.width=_*2,b.height=C*2;let x=b.getContext("2d");x.scale(2,2);let R=new ui(b);R.colorSpace=Xt,R.flipY=!1,R.anisotropy=8;let B=new $n(_,C);B.translate(_/2,C/2,0);let J=new Pt(B,new Bn({map:R,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,side:vn}));return J.matrixAutoUpdate=!1,J.renderOrder=10,J.userData.z=D,g.add(J),$(x,()=>{R.needsUpdate=!0,a=1}),J},Ye=($=>Me((D,b)=>{let x=window.__lunarGlyphs||{},R=["care","lab","pharmacy","revenue","operations","insight","it-suite","sentinel","myrecord"],B={care:"#29b7cd",revenue:"#8a5cf0",insight:"#12b1ce",sentinel:"#fc109b",operations:"#ffaa00","it-suite":"#44c061",lab:"#ff7e74",pharmacy:"#4f7cf7",myrecord:"#7a6cf0"};R.forEach((J,H)=>{let we=H%5,he=H/5|0,Se=102+we*210,Ee=250+he*300,ie=J==="myrecord",ve=B[J],We=(se,ue)=>{D.beginPath(),ie?D.arc(Se+78,Ee+78,78-se,0,Math.PI*2):D.roundRect(Se+se,Ee+se,156-2*se,156-2*se,ue)};if($==="glow"){let se={care:["#8db6f6","#8ed9ea"],lab:["#ffb1a9","#ffd3b2"],pharmacy:["#9cb2fb","#b6c6ff"],revenue:["#b8a1f7","#d6bdfb"],operations:["#ffcf86","#ffe2b4"],insight:["#8edee2","#a9e9c9"],"it-suite":["#a3e29d","#c6edb1"],sentinel:["#f9b0d3","#d5c1fb"],myrecord:["#bab1f7","#d8cafb"]}[J];[[se[0],-11,-10],[se[1],11,11]].forEach(([ue,pe,xe])=>{let re=Se+78+pe,ke=Ee+78+xe,qe=D.createRadialGradient(re,ke,0,re,ke,74);qe.addColorStop(0,ue+"4a"),qe.addColorStop(.45,ue+"22"),qe.addColorStop(.8,ue+"08"),qe.addColorStop(1,ue+"00"),D.fillStyle=qe,D.fillRect(re-74,ke-74,148,148)})}else if($==="tiles"){We(0,40),D.save(),D.shadowColor="rgba(30,40,60,.16)",D.shadowBlur=16,D.shadowOffsetX=2,D.shadowOffsetY=7,D.fillStyle="rgba(255,255,255,.14)",D.fill(),D.restore(),D.save(),We(0,40),D.clip(),We(0,40),D.save(),D.translate(-2,-2.5),D.lineWidth=5,D.strokeStyle="rgba(255,255,255,.9)",D.stroke(),D.restore(),We(0,40),D.save(),D.translate(2,2.5),D.lineWidth=5,D.strokeStyle="rgba(40,50,72,.16)",D.stroke(),D.restore();let se=15;D.beginPath(),ie?(D.arc(Se+78,Ee+78,78,0,Math.PI*2),D.moveTo(Se+78+78-se,Ee+78),D.arc(Se+78,Ee+78,78-se,0,Math.PI*2)):(D.roundRect(Se,Ee,156,156,40),D.roundRect(Se+se,Ee+se,156-2*se,156-2*se,26));let ue=D.createLinearGradient(Se,Ee,Se,Ee+156);ue.addColorStop(0,"rgba(255,255,255,.5)"),ue.addColorStop(.55,"rgba(244,247,252,.3)"),ue.addColorStop(1,"rgba(255,255,255,.42)"),D.fillStyle=ue,D.fill("evenodd"),D.restore(),We(se,26),D.lineWidth=1.2,D.strokeStyle="rgba(70,80,96,.3)",D.stroke(),D.save(),D.translate(0,1.2),We(se,26),D.lineWidth=1,D.strokeStyle="rgba(255,255,255,.75)",D.stroke(),D.restore();let pe=D.createLinearGradient(Se,Ee,Se+156,Ee+156);pe.addColorStop(0,"rgba(255,255,255,.7)"),pe.addColorStop(.3,ve+"30"),pe.addColorStop(1,ve+"99"),We(1,39.5),D.lineWidth=2,D.strokeStyle=pe,D.stroke()}if(!x[J])return;let Re=new Path2D(x[J]),Ie=88/24.7,Ze=ie?"nonzero":"evenodd",F=(se,ue,pe)=>{D.save(),D.translate(Se+34+se,Ee+34+ue),D.scale(Ie,Ie),pe(),D.restore()};if($==="glow"){D.save(),D.filter="blur(1.4px)",F(1.4,2.4,()=>{D.fillStyle="rgba(20,24,36,.28)",D.fill(Re,Ze)}),D.restore();return}if($==="glyphs")for(let se=3;se>=1;se--)F(se*.5,se*.75,()=>{D.fillStyle=se===3?"#050506":"#0a0b0d",D.fill(Re,Ze)});F(0,0,()=>{let se=D.createLinearGradient(0,0,0,24.7);se.addColorStop(0,"#26272b"),se.addColorStop(1,"#0e0f11"),D.fillStyle=se,D.fill(Re,Ze),D.save(),D.clip(Re,Ze);let ue=D.createRadialGradient(6,4,0,6,4,16);ue.addColorStop(0,"rgba(255,255,255,.34)"),ue.addColorStop(.45,"rgba(255,255,255,.1)"),ue.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=ue,D.fillRect(0,0,24.7,24.7);let pe=D.createLinearGradient(0,0,24.7,24.7);pe.addColorStop(.3,"rgba(255,255,255,0)"),pe.addColorStop(.36,"rgba(255,255,255,.12)"),pe.addColorStop(.42,"rgba(255,255,255,0)"),D.fillStyle=pe,D.fillRect(0,0,24.7,24.7),$==="glyphs"&&(D.lineJoin="round",D.save(),D.translate(.22,.26),D.lineWidth=.5,D.strokeStyle="rgba(0,0,0,.7)",D.stroke(Re),D.restore(),D.save(),D.translate(-.18,-.2),D.lineWidth=.4,D.strokeStyle="rgba(255,255,255,.38)",D.stroke(Re),D.restore()),D.restore()})}),b()},X+.8))("tiles"),Ke="tiles",ct=Me(($,D)=>{let b=window.__HPLAN;if(!b)return;let x=b.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1050" ').replace(">","><style>*{fill:none;stroke:rgba(58,66,84,.42);stroke-linecap:round}</style>"),R=new Image;R.onload=()=>{$.drawImage(R,0,0,_,C),D()},R.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(x)},X+.8);{let $=document.createElement("canvas");$.width=$.height=1024;let D=$.getContext("2d");D.fillStyle="#faf9f6",D.fillRect(0,0,1024,1024);let b=D.createRadialGradient(512,512,0,512,512,210);b.addColorStop(0,"rgba(255,206,176,.3)"),b.addColorStop(.5,"rgba(206,180,250,.13)"),b.addColorStop(.8,"rgba(206,180,250,.03)"),b.addColorStop(1,"rgba(250,249,246,0)"),D.fillStyle=b,D.fillRect(0,0,1024,1024);let x=D.createRadialGradient(512,512,0,512,512,150);x.addColorStop(0,"rgba(70,84,110,.22)"),x.addColorStop(1,"rgba(70,84,110,0)"),D.fillStyle=x,D.fillRect(0,0,1024,1024);let R=new ui($);R.colorSpace=Xt;let B=new $n(9e3,9e3);B.translate(_/2,C/2,0);var st=new Pt(B,new Bn({map:R,toneMapped:!1,side:vn}));st.matrixAutoUpdate=!1,g.add(st)}let ne=new Tt().makeScale(1,-1,1),oe=new Tt,Ce=new Tt,He=($,D)=>{Ce.makeTranslation(0,0,D),$.matrix.copy(ne).multiply(oe).multiply(Ce),$.matrixWorldNeedsUpdate=!0},De="",et=-1,dt=0,$e=!1,le="",v=!0,q=$=>{if(p)return;let D=performance.now(),b=window.__heroGlass,x=b?b.sp:0,R=vc(x,.3,.55);if(!($||R>0&&n.style.visibility!=="hidden"&&!document.hidden)){$e&&($e=!1,d.style.visibility="hidden",d.style.opacity=0,t.style.visibility="");return}$||($e||($e=!0,d.style.visibility=""),d.style.opacity=R.toFixed(3),t.style.visibility=R>=1?"hidden":"");let J=i.getBoundingClientRect().width/o,H=Math.min(s?1:1.25,Math.max(.5,J*(window.devicePixelRatio||1)));Math.abs(H-dt)>.02&&(dt=H,r.setPixelRatio(H),r.setSize(o,l,!1));let we=e.style.transform,he=(()=>{let Re=/translateZ\((-?[\d.]+)px\)/.exec((ts("gh1")||{}).style?ts("gh1").style.transform:"");return Re?-parseFloat(Re[1]):212})();(we!==De||he!==et)&&(De=we,et=he,oe.fromArray(new DOMMatrix(we).toFloat64Array()),fe.forEach((Re,Ie)=>He(Re,-he*Ie)),He(Ye,Ye.userData.z),He(ct,-he*2+ct.userData.z),He(st,-he*2-700));{let Re=document.documentElement.dataset.theme==="dark";Re!==st.userData.dk&&(st.userData.dk=Re,r.setClearColor(Re?14212068:16447990,1),st.material.color.setRGB(Re?.718:1,Re?.748:1,Re?.842:1))}{let Re=vc(x,.3,.7);Ye.material.opacity=Re}ct.material.opacity=vc(x,.35,.9),g.environmentRotation.y=Ad-(x-1)*.6;let Se=we+"|"+he+"|"+x.toFixed(4)+"|"+Ke+"|"+st.userData.dk+"|"+dt;if(Se===le&&!a)return;le=Se,a=0;let Ee=r.getDrawingBufferSize(new Ae),ie=Math.max(4,Ee.x*.5|0),ve=Math.max(4,Ee.y*.5|0);(L.width!==ie||L.height!==ve)&&(W.setSize(ie,ve),L.setSize(ie,ve));let We=r.toneMapping;fe[0].visible=fe[1].visible=!1,Ye.visible=!1,r.setRenderTarget(W),r.render(g,m),fe[1].visible=!0,r.setRenderTarget(L),r.render(g,m),fe[0].visible=!0,Ye.visible=!0,r.setRenderTarget(null),r.render(g,m),$?le="":v&&(v=!1,Ur("webgl-first-frame",{ms:Math.round(performance.now()-D),warmed:Y,sp:+x.toFixed(3)}))},Y=!1,ce=async()=>{if(Y)return;let $=performance.now();try{r.compileAsync&&await r.compileAsync(g,m)}catch{}let D=performance.now();try{q(!0)}catch{}Y=!0,Ur("webgl-warm",{compileMs:Math.round(D-$),drawMs:Math.round(performance.now()-D)})},ee=!1,Te=()=>{requestAnimationFrame(Te);let $=window.__heroGlass;!Y&&$&&$.booted&&!ee&&(ee=!0,setTimeout(()=>(window.requestIdleCallback||(D=>setTimeout(D,50)))(ce,{timeout:2e3}),700)),!Y&&$&&$.sp>.2&&ce(),q()};return requestAnimationFrame(Te),window.__stack3d={renderer:r,scene:g},!0}(function i(e){!Rd()&&e<400&&setTimeout(()=>i(e+1),e<200?100:1e3)})(0);var zo=class extends di{constructor(){super();let e=new Xn;e.deleteAttribute("uv");let t=new qi({side:sn}),n=new qi,s=new Tr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new fr(e,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Pt(e,Os(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pt(e,Os(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Pt(e,Os(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Pt(e,Os(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Pt(e,Os(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Pt(e,Os(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Os(i){return new wr({color:0,emissive:16777215,emissiveIntensity:i})}var Vo=document.getElementById("fglass3d"),Go=matchMedia("(pointer: coarse)").matches||innerWidth<768;if(Vo)if(Go&&"IntersectionObserver"in window){let i=new IntersectionObserver(e=>{e[0].isIntersecting&&(i.disconnect(),Id(Vo))},{rootMargin:"100% 0px"});i.observe(Vo)}else Id(Vo);function Id(i){let e=i.parentElement,t=matchMedia("(prefers-reduced-motion: reduce)").matches,n;try{n=new Us({antialias:!Go,alpha:!1,powerPreference:"high-performance"})}catch{i.remove();return}n.setPixelRatio(Go?1:Math.min(window.devicePixelRatio||1,1.75)),n.outputColorSpace=Xt,n.transmissionResolutionScale=Go?.5:.75,i.appendChild(n.domElement),n.domElement.addEventListener("webglcontextlost",v=>{v.preventDefault(),n.setAnimationLoop(null),i.remove()});let s=new di,r=new Ui(n),a=new zo;{let q=[[13.5,0,1,0],[-14.5,0,-1,0],[0,13,0,1],[0,-12,0,-1]],[Y,ce,ee,Te]=q[2];[["#FFDCB1",-5.5],["#FB94C7",0],["#C09EFE",5.5]].forEach(([$,D])=>{let b=new Pt(new Xn(1,1,1),new Bn({color:new it($).multiplyScalar(60)}));b.position.set(Y+(Te?D:0),15,ce+(ee?D:0)),b.scale.set(ee?.1:4.6,9,Te?.1:4.6),a.add(b)})}s.environment=r.fromScene(a,.04).texture,s.environmentRotation.set(.5,1.75,0),s.environmentIntensity=.34;let o=document.createElement("canvas"),l=o.getContext("2d"),c=new ui(o);c.colorSpace=Xt;let h=(v,q)=>{o.width=Math.max(2,Math.round(v)),o.height=Math.max(2,Math.round(q));let Y=l.createLinearGradient(0,0,v*.34,q*.94);Y.addColorStop(0,"#3f3429"),Y.addColorStop(.45,"#7a7a72"),Y.addColorStop(.75,"#6a6a64"),Y.addColorStop(1,"#6b5f52"),l.fillStyle=Y,l.fillRect(0,0,v,q);let ce=(ee,Te,$,D,b)=>{l.save(),l.translate(ee,Te),l.scale($,D);let x=l.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,b),x.addColorStop(.7,b.replace(/[\d.]+\)$/,"0)")),x.addColorStop(1,b.replace(/[\d.]+\)$/,"0)")),l.fillStyle=x,l.fillRect(-1,-1,2,2),l.restore()};ce(v*.3,0,v*.45,q*.6,"rgba(176,130,90,1)"),ce(v*.85,q*.35,v*.4,q*.6,"rgba(154,162,156,1)"),c.needsUpdate=!0},u=new fi({color:15988735,transmission:1,roughness:.03,thickness:60,ior:1.5,dispersion:.75,iridescence:.55,iridescenceIOR:1.3,iridescenceThicknessRange:[120,480],clearcoat:.55,clearcoatRoughness:0,specularIntensity:1,envMapIntensity:1.8,attenuationColor:new it("#eef1f4"),attenuationDistance:900}),d=new si;d.rotation.y=-Math.PI/4,s.add(d);let p=u.clone();p.transparent=!0,p.opacity=.8;let g=34,M=[0,1,2].map(v=>{let q=new Pt(new Rn,v?u:p);return q.position.y=-g*v,d.add(q),q}),m=420,f=26,P=56,T=[[-m,-m+300,-m,m],[-m+300+f,m,-m,-f/2],[-m+300+f,m,f/2,m]],A=[[-m,m,-m,m],[-m,m,-m,m],[-m,m,-m,m]],O=(v,q,Y)=>{let ce=(Y[0]+Y[1])/2,ee=(Y[2]+Y[3])/2,Te=(Y[1]-Y[0])/2,$=(Y[3]-Y[2])/2,D=Math.min(P,Te,$),b=Math.abs(v-ce)-Te+D,x=Math.abs(q-ee)-$+D;return Math.hypot(Math.max(b,0),Math.max(x,0))+Math.min(Math.max(b,x),0)-D},w=(v,q,Y)=>{let ce=Math.max(Y-Math.abs(v-q),0)/Y;return Math.min(v,q)-ce*ce*Y*.25},N=150,W=-m-40,L=(2*m+80)/N,_=new Float32Array((N+1)*(N+1)),C=(v,q)=>{for(let R=0;R<=N;R++)for(let B=0;B<=N;B++){let J=W+B*L,H=W+R*L,we=O(J,H,v[0]);for(let he=1;he<v.length;he++)we=w(we,O(J,H,v[he]),q);_[R*(N+1)+B]=we}let Y=(R,B)=>_[B*(N+1)+R],ce=new Map,ee=new Map,Te=(R,B,J)=>(B*(N+2)+R)*2+J+1,$=(R,B,J)=>{let H=Te(R,B,J);if(!ce.has(H)){let we=Y(R,B),he=J?Y(R,B+1):Y(R+1,B),Se=we/(we-he);ce.set(H,J?[W+R*L,W+(B+Se)*L]:[W+(R+Se)*L,W+B*L])}return H},D=(R,B)=>{(ee.get(R)||ee.set(R,[]).get(R)).push(B),(ee.get(B)||ee.set(B,[]).get(B)).push(R)};for(let R=0;R<N;R++)for(let B=0;B<N;B++){let J=(Y(B,R)<0?1:0)|(Y(B+1,R)<0?2:0)|(Y(B+1,R+1)<0?4:0)|(Y(B,R+1)<0?8:0);if(J===0||J===15)continue;let H=()=>$(B,R,0),we=()=>$(B+1,R,1),he=()=>$(B,R+1,0),Se=()=>$(B,R,1);if(J===5||J===10){let Ee=(Y(B,R)+Y(B+1,R)+Y(B+1,R+1)+Y(B,R+1))/4<0;J===5===Ee?(D(Se(),H()),D(we(),he())):(D(Se(),he()),D(H(),we()));continue}({1:[[Se,H]],2:[[H,we]],3:[[Se,we]],4:[[we,he]],6:[[H,he]],7:[[Se,he]],8:[[he,Se]],9:[[he,H]],11:[[he,we]],12:[[we,Se]],13:[[we,H]],14:[[H,Se]]})[J].forEach(([Ee,ie])=>D(Ee(),ie()))}let b=[],x=new Set;for(let R of ee.keys()){if(x.has(R))continue;let B=[],J=null,H=R;for(;H&&!x.has(H);){x.add(H),B.push(ce.get(H));let we=ee.get(H),he=we[0]!==J?we[0]:we[1];J=H,H=he}B.length>8&&b.push(B)}return b},G=16,X=11,j=7,E=(v,q)=>{let Y=C(v,q);window.__fgxState={loops:Y},window.__fgx?.loops?.(Y);let ce=Y.map(Te=>new Ri(Te.map(([$,D])=>new Ae($,-D)))),ee=new $i(ce,{depth:G-2*j,bevelEnabled:!0,bevelThickness:j,bevelSize:X,bevelSegments:8,curveSegments:1});ee.rotateX(-Math.PI/2),ee.translate(0,-(G-2*j)-j,0),M.forEach(Te=>{if(Te.geometry!==ee){let $=Te.geometry;Te.geometry=ee,$&&!M.some(D=>D.geometry===$)&&$.dispose()}})},U=new Zt(24,1,10,8e3),de=6e3,Q=new Pt(new $n(1,1),new Bn({map:c,toneMapped:!1,depthWrite:!1}));Q.position.z=-de,Q.renderOrder=-1,U.add(Q),s.add(U);let fe=()=>{let v=2*de*Math.tan(U.fov*Math.PI/360);Q.scale.set(v*U.aspect,v,1)},Me=new z(250,-70,200),Oe=v=>{let q=.12+Math.sin(v*.05)*.05,Y=(27+Math.sin(v*.037)*1.5)*Math.PI/180,ce=870;U.position.set(Me.x+ce*Math.cos(Y)*Math.sin(q),Me.y+ce*Math.sin(Y),Me.z+ce*Math.cos(Y)*Math.cos(q)),U.lookAt(Me),d.position.set(110*Math.sin(v*.11),0,80*Math.sin(v*.083+1.3)),d.rotation.y=-Math.PI/4+.14*Math.sin(v*.067+.6)},Ye=6,Ke=4.5,ct=2*(Ye+Ke),st=v=>v<.5?16*v**5:1-(-2*v+2)**5/2,ne="",oe=v=>{let q=v%ct,Y;return q<Ye?Y=0:q<Ye+Ke?Y=st((q-Ye)/Ke):q<2*Ye+Ke?Y=1:Y=1-st((q-2*Ye-Ke)/Ke),Y},Ce=v=>{let q=T.map((ee,Te)=>ee.map(($,D)=>$+(A[Te][D]-$)*v)),Y=30+50*Math.sin(Math.PI*v),ce=q.flat().map(ee=>ee.toFixed(1)).join()+Y.toFixed(1);ce!==ne&&(ne=ce,E(q,Y))},He=()=>{let v=e.clientWidth,q=e.clientHeight;!v||!q||(n.setSize(v,q,!1),n.domElement.style.width=v+"px",n.domElement.style.height=q+"px",U.aspect=v/q,U.updateProjectionMatrix(),fe(),h(v,q))};new ResizeObserver(He).observe(e),He();let De=0,et=performance.now(),dt=!1,$e=v=>window.__fgx&&window.__fgx.morph?window.__fgx.morph(v,oe(v),dt):oe(v),le=()=>{window.__fgx?.pre?.(U,i),n.render(s,U),window.__fgx?.frame?.(U,d,M,i)};Ce(0),Oe(0),le(),!t&&(new IntersectionObserver(v=>{dt=v[0].isIntersecting,et=performance.now()}).observe(i),n.setAnimationLoop(v=>{if(!dt||document.hidden)return;let q=Math.min(.1,(v-et)/1e3);q<1/30||(et=v,De+=q,Ce($e(De)),Oe(De),le())}),i.classList.add("on"),window.__fg={get t(){return De},get on(){return dt},seek:v=>{De=v,Ce($e(De)),Oe(De),le()}})}var Dd="0.4.4";Rc(Dd);function Pd(i,e){document.getElementById(i)||document.head.appendChild(Object.assign(e(),{id:i}))}function bc(){Pd("lunar-glass-inter",()=>Object.assign(document.createElement("link"),{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"})),Pd("lunar-glass-css",()=>Object.assign(document.createElement("style"),{textContent:wc})),Cc();let i=document.querySelector('[data-lunar-glass="hero"]')||document.getElementById("glass-stage");!i||i.querySelector("#gx")||(i.setAttribute("data-lunar-glass","hero"),i.insertAdjacentHTML("afterbegin",Lc),Ec(),Tc(i,{handover:i.dataset.handover,feather:i.dataset.feather}))}window.LunarGlass={version:Dd,setTheme:kr,mount:bc};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bc):bc();})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
