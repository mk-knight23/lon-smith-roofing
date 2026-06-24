/* Lon Smith Roofing - certifications/awards marquee. Real credentials only (dossier §7). No verify tags. */
(function(){
var t=document.getElementById('certTrack');if(!t)return;
var shield='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:16px;height:16px"><path d="M12 3l8 3v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg>';
var seal='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:16px;height:16px"><circle cx="12" cy="10" r="6"/><path d="M9 15l-1.5 6L12 19l4.5 2L15 15"/></svg>';
var star='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:16px;height:16px"><path d="M12 3l2.9 5.9 6.1.9-4.4 4.3 1 6.1-5.6-3-5.6 3 1-6.1L3 9.8l6.1-.9z"/></svg>';
var check='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:16px;height:16px"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-5"/></svg>';
var home='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="width:16px;height:16px"><path d="M3 11l9-7 9 7"/><path d="M5 10v9h14v-9"/></svg>';
var CERTS=[
 {t:'GAF Master Elite® · top 2% of roofers',i:seal,r:1},
 {t:'Owens Corning Preferred Contractor',i:check},
 {t:'CertainTeed SELECT ShingleMaster™',i:seal},
 {t:'A1 Certified Inspector Program',i:shield,r:1},
 {t:'BBB A+ Accredited · since 1990',i:shield},
 {t:'RCAT · Roofing Contractors Association of Texas',i:check},
 {t:'NTRCA Member',i:check},
 {t:'NRCA National Member',i:check},
 {t:'DaVinci Roofscapes Partner',i:home},
 {t:"America's Top 25 Roofing Contractors",i:star,r:1}
];
function chip(c){return '<span class="cert'+(c.r?' red':'')+'"><span class="seal-ic">'+c.i+'</span>'+c.t+'</span>'}
var html=CERTS.map(chip).join('');
t.innerHTML=html+html; // duplicate for seamless loop
})();
