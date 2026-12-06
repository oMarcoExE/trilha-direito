const { chromium } = require('playwright');
const G='<g fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7zM19 7l-3 7a3 3 0 0 0 6 0l-3-7z"/></g>';
const svg=(bg,scale)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%">${bg?'<rect width="24" height="24" fill="#3347E4"/>':''}<g transform="translate(12 12) scale(${scale}) translate(-12 -12)">${G}</g></svg>`;
(async()=>{
  const b=await chromium.launch();
  async function shot(file,size,html,transparent){
    const p=await b.newPage({viewport:{width:size,height:size},deviceScaleFactor:1});
    await p.setContent(`<style>html,body{margin:0;background:${transparent?'transparent':'#3347E4'}}svg{display:block}</style>${html}`);
    await p.screenshot({path:file,omitBackground:!!transparent});await p.close();
  }
  const full=svg(true,0.62);
  await shot('www/icons/icon-512.png',512,full);
  await shot('www/icons/icon-192.png',192,full);
  await shot('assets/icon-only.png',1024,full);
  await shot('assets/icon-foreground.png',1024,svg(false,0.5),true);
  await shot('assets/icon-background.png',1024,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%"><rect width="24" height="24" fill="#3347E4"/></svg>');
  await shot('assets/splash.png',2732,svg(true,0.22));
  await shot('assets/splash-dark.png',2732,svg(true,0.22));
  await b.close();
})();
