(function(){try{var h=document.documentElement,s=JSON.parse(localStorage.getItem('sca')||'{}')||{},k=['hc','rf','ul','sp','rg','la','still'],i;
if(s.still===undefined&&window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)s.still=1;
for(i=0;i<k.length;i++){if(s[k[i]]===1)h.classList.add('sca-'+k[i]);}if(s.sz===1||s.sz===2)h.classList.add('sca-sz'+s.sz);}catch(e){}})();
