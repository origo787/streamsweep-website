const root=document.documentElement
const preference=matchMedia('(prefers-color-scheme: dark)')
let override
try{override=localStorage.getItem('theme')}catch{}
function applyTheme(){
 const mode=override||(preference.matches?'dark':'light')
 root.style.colorScheme=mode
 root.classList.toggle('dark',mode==='dark')
 document.querySelector('#theme').setAttribute('aria-label',mode==='dark'?'Switch to light mode':'Switch to dark mode')
}
applyTheme()
preference.onchange=applyTheme
document.querySelector('#theme').onclick=()=>{
 override=root.classList.contains('dark')?'light':'dark'
 try{localStorage.setItem('theme',override)}catch{}
 applyTheme()
}
const cards=[...document.querySelectorAll('.poster')]
const selectAll=document.querySelector('#all')
if(selectAll){
 function update(){
  const total=cards.filter(c=>c.ariaPressed==='true').length
  document.querySelector('output').textContent=total+' of 3 selected'
  selectAll.textContent=total===3?'Deselect all':'Select all'
 }
 cards.forEach(card=>card.onclick=()=>{
  card.ariaPressed=String(card.ariaPressed!=='true')
  update()
 })
 selectAll.onclick=()=>{
  const state=String(!cards.every(c=>c.ariaPressed==='true'))
  cards.forEach(c=>c.ariaPressed=state)
  update()
 }
}
const preview=document.querySelector('#preview')
if(preview){
 const sections=document.querySelectorAll('.tour details')
 sections.forEach(section=>section.ontoggle=()=>{
  if(!section.open)return
  for(const other of sections)if(other!==section)other.open=false
  const shot=section.querySelector('img')
  preview.src=shot.src
  preview.alt=shot.alt
 })
}
