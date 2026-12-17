'use strict'
const one=(s,root=document)=>root.querySelector(s)
const many=s=>Array.from(document.querySelectorAll(s))
const viewer=one('#viewer'),cinema=one('#cinema'),movie=one('video')
const gallery=[
 [
  "pier",
  "渡口的六件旧物",
  "黄昏渡口，窗外亮起街灯，桌上放着旧手表、照相机、八音盒、蓝蝶戒指、红桃 A 和孤挺花。",
  "main-shot"
 ],
 [
  "canal",
  "雨里的老街",
  "雨丝落进水巷，对岸的小店亮起了灯。",
  "first"
 ],
 [
  "market",
  "街市的午后",
  "橙子摊前，一位头裹花布的女人站在阳光里。",
  "first"
 ],
 [
  "garden",
  "蓝蝶与花园",
  "斜阳穿过花园，一只蓝蝴蝶落在白花间。",
  "first"
 ],
 [
  "ferry",
  "靠岸之前",
  "船尾的栏杆绕着灯光，夜色里，山城就在对岸。",
  "last"
 ]
]
const scenesEN = [
 ['Six keepsakes at the pier', 'A watch, camera, music box, butterfly ring, ace of hearts and amaryllis on a table at dusk.'],
 ['Old street in the rain', 'Rain falls on the canal as shop lights come on across the water.'],
 ['Afternoon at the market', 'A woman in a floral headscarf stands in the sun beside a stall of oranges.'],
 ['The blue butterfly', 'A blue butterfly settles among white flowers in the evening light.'],
 ['Approaching the shore', 'From the stern, the hillside city glows on the opposite bank.']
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
 const [asset,zhTitle,zhAlt,frame]=gallery[current]
 const title=t(zhTitle,scenesEN[current][0]),alt=t(zhAlt,scenesEN[current][1])
 for(const el of many('.still img')){
  el.className=frame
  el.alt=alt
  el.src='assets/'+asset+'.webp'
 }
 viewer.classList.toggle('wide',current!==0)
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
 if(panel===cinema){
   movie.currentTime=0
   movie.play().catch(()=>{})
 }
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
cinema.addEventListener('close',()=>movie.pause())
addEventListener('pagehide',()=>{movie.pause();if(cinema.open)cinema.close()})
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
