const nav=document.querySelector('nav'), menu=document.querySelector('#menu');
const links=[...nav.querySelectorAll('a')];
const sections=links.map(a=>document.querySelector(a.hash));
function updateNav(){
  const current=sections.filter(s=>s.getBoundingClientRect().top<=window.innerHeight*.26).pop() || sections[0];
  links.forEach(a=>{
    if(a.hash==='#'+current.id && window.innerHeight+window.scrollY<document.body.scrollHeight-4) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
document.addEventListener('click',e=>toggleMenu(menu.contains(e.target) && !nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',()=>{toggleMenu(false);updateNav()});
const switches=[...document.querySelectorAll('.lang button')], copy=document.querySelector('#copyEmail'), statusLine=document.querySelector('small');
const texts=[...document.querySelectorAll('[data-cs]')];
texts.forEach(el=>el.dataset.en=el.textContent);
function setLang(lang){
  document.documentElement.lang=lang;
  texts.forEach(el=>el.textContent=el.dataset[lang]);
  switches.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.lang===lang)));
  document.title='Adam Dalibor Jurčík — '+document.querySelector('.role').textContent;
  copy.setAttribute('aria-label',lang==='cs'?'Zkopírovat e-mail':'Copy email');
  statusLine.textContent='';
  updateNav();
}
switches.forEach(btn=>btn.addEventListener('click',()=>{
  setLang(btn.lang);
  try{localStorage.setItem('adam-lang',btn.lang)}catch{}
}));
let lang='en';
try{if(localStorage.getItem('adam-lang')==='cs')lang='cs'}catch{}
setLang(lang);
let timer;
copy.addEventListener('click',async()=>{
  const cs=document.documentElement.lang==='cs',email=copy.previousElementSibling;
  try{
    await navigator.clipboard.writeText(email.textContent);
    statusLine.textContent=cs?'E-mail zkopírován':'Email copied';
  }catch{
    const range=document.createRange();range.selectNodeContents(email);
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    statusLine.textContent=cs?'Zkopíruj označený e-mail':'Copy the selected email';
  }
  clearTimeout(timer);
  timer=setTimeout(()=>statusLine.textContent='',3500);
});
