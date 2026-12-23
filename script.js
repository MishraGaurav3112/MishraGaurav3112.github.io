const $=id=>document.getElementById(id), views=['home','works','experience','about-me','contacts'];
const show=first=>{
  const h=location.hash.slice(1), v=views.includes(h)?h:'home';
  for(const n of views)$('v-'+n).classList.toggle('on',n===v);
  for(const a of document.querySelectorAll('nav a'))a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  if(first!==true){scrollTo(0,0);$('main').focus({preventScroll:true})}
};
addEventListener('hashchange',show);show(true);
const qa=[['What do you do?',$('ans').textContent],
 ['Tech stack?','Mostly Java, Spring Boot, Spring Security and Hibernate, with MySQL behind them and React on the front.'],
 ['Best project?','My retail billing app: a Spring Boot and React point-of-sale system with Razorpay checkout, receipts and a sales dashboard.']];
$('qs').innerHTML=qa.map((q,i)=>`<button type="button" aria-pressed="${!i}">${q[0]}</button>`).join('');
let timer;
$('qs').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const all=[...$('qs').children], text=qa[all.indexOf(b)][1];
  all.forEach(x=>x.setAttribute('aria-pressed',x===b));clearInterval(timer);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return $('ans').textContent=text;
  let n=0;timer=setInterval(()=>{n+=2;$('ans').textContent=text.slice(0,n);if(n>=text.length)clearInterval(timer)},22);
});
$('small').innerHTML=[['BuyNest','JavaScript','Online shop with product pages and a cart','e-commerce-neon-nine-51','E-commerce'],
 ['Weather app','JavaScript','Weather reports for different cities','wheather-app-js','Wheather-App-js'],
 ['Password generator','React','Makes passwords, built with React hooks','password-generator-react-six-taupe','passwordGenerator-React'],
 ['Todo app','React','Context API, with tasks kept in local storage','todo-context-local-three','todo-context-local']]
 .map(([n,t,d,l,r])=>`<article class="card"><div class="t">${t}</div><div class="in"><h3>${n}</h3><p>${d}</p><div class="a"><a class="btn" href="https://${l}.vercel.app">Live</a><a class="btn g" href="https://github.com/MishraGaurav3112/${r}">Code</a></div></div></article>`).join('');
$('copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText('iamgaurav.2002@gmail.com');$('copy').textContent='Copied'}
  catch{$('copy').textContent='Select the address to copy'}
  setTimeout(()=>$('copy').textContent='Copy email',2500);
});
