'use strict'
const one=(s,root=document)=>root.querySelector(s)
const many=s=>Array.from(document.querySelectorAll(s))
const viewer=one('#viewer')
const gallery=[
  [
    "photos/story.jpg",
    "老式照相机 · 情境摄影",
    "Camera · Scene photograph",
    "双镜头老相机放在一本书上。",
    "A vintage twin-lens camera on a book."
  ],
  [
    "screens/story-menu.jpg",
    "游戏截图 · 故事前言",
    "Game screen · Prologue",
    "故事前言介绍雨夜渡口的六件旧物。",
    "The game prologue introduces the six objects at the ferry landing."
  ],
  [
    "screens/story-path.jpg",
    "游戏截图 · 回看与分支",
    "Game screen · Replay",
    "操作指南介绍回看、换一个决定和原作路线。",
    "The in-game guide to replaying a choice or returning to the original narrative."
  ]
]
const t = studioLanguage.text
function localise(){
 const code = 'assets/codes/home-' + studioLanguage.code + '.png'
 one('.codebox img').src = code
 one('.download').href = code
 one('.address').textContent = studioLanguage.home
 one('#copied').textContent = ''
 choose(current)
}
let current=0,swiped=false
function choose(index){
 current=(index+gallery.length)%gallery.length
 const [asset,zhTitle,enTitle,zhAlt,enAlt]=gallery[current]
 const title=t(zhTitle,enTitle),alt=t(zhAlt,enAlt)
 for(const el of many('.still img')){
  el.className=current?'capture':'main-shot'
  el.alt=alt
  el.src='assets/'+asset
 }
 one('#image-source').hidden=current!==0
 viewer.classList.toggle('capture-view',current!==0)
 many('.thumb').forEach((b,i)=>b.setAttribute('aria-pressed',i===current))
 many('[data-current]').forEach(el=>el.textContent=String(current+1).padStart(2,'0'))
 one('#stillCaption').textContent=one('#sceneLabel').textContent=title
 one('#enlarge').setAttribute('aria-label',t('放大查看','Enlarge ')+title)
}
many('.thumb').forEach(el=>el.addEventListener('click',()=>choose(Number(el.dataset.id))))
many('[data-nudge]').forEach(el=>el.addEventListener('click',()=>choose(current+Number(el.dataset.nudge))))
function openPanel(panel){
 if(panel.open)return
 panel.showModal()
 if(panel.id==='share')one('#copied').textContent=''
}
many('[data-open]').forEach(b=>b.addEventListener('click',()=>openPanel(document.getElementById(b.dataset.open))))
one('#enlarge').addEventListener('click',e=>{
 if(swiped&&e.detail){swiped=false;return}
 openPanel(viewer)
})
many('[data-dismiss]').forEach(el=>el.addEventListener('click',()=>el.closest('dialog').close()))
many('dialog').forEach(el=>{
 el.addEventListener('click',e=>{
  if(e.target!==el)return
  const box=el.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)el.close()
 })
})
addEventListener('keydown',e=>{
 const opened=one('dialog[open]')
 if(e.altKey||e.ctrlKey||e.metaKey||(opened&&opened!==viewer))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  choose(current+(e.key==='ArrowRight'?1:-1))
  if(!opened&&e.target.classList.contains('thumb'))one('.thumb[aria-pressed="true"]').focus()
 }
})
for(const el of many('.photo,.lightbox')){
 let start=null
 el.addEventListener('touchstart',e=>{
    swiped=false
    start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null
 },{passive:true})
 el.addEventListener('touchend',e=>{
   if(!start||e.touches.length)return
   const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1]
   start=null
   if(Math.abs(dx)<44||Math.abs(dx)<Math.abs(dy)*1.5)return
   swiped=true;choose(current+(dx>0?-1:1));setTimeout(()=>swiped=false,410)
 },{passive:true})
 el.addEventListener('touchcancel',()=>{start=null})
}
one('#copy').addEventListener('click',async()=>{
 const status=one('#copied')
 try{
   await navigator.clipboard.writeText(studioLanguage.home)
   status.textContent=t('工作室网址已复制','Studio link copied')
 }catch{
   one('.address').textContent=studioLanguage.home
   const range=document.createRange()
   range.selectNodeContents(one('.address'))
   const sel=getSelection()
   sel.removeAllRanges();sel.addRange(range)
   status.textContent=t('请复制上方选中的网址','Copy the selected link above.')
 }
})
document.addEventListener('studio:language', localise)
localise()
