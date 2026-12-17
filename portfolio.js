'use strict'

const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector))
const t = studioLanguage.text
const two = n => String(n).padStart(2, '0')
const stage = $('#stage')
const hero = $('.hero')
const cards = $$('.project')
const total = cards.length
const wrap = n => (n + total) % total
const ids = cards.map(card => card.dataset.id)
const types = ['', ...new Set(cards.map(card => card.dataset.kind))]
const codeFile = key => 'assets/codes/' + key + '.png'
const introFile = key => codeFile(key + '-' + studioLanguage.code)
const introURL = key => studioLanguage.home + '#project/' + key
const layoutKey = 'yoloscope.portfolio.view'
let featured = 0
let showing = 0
let filter = ''
let sample = 0
let projects

function element(tag, className, text) {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (text) el.textContent = text
  return el
}

function icon(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('aria-hidden', 'true')
  const use = document.createElementNS(svg.namespaceURI, 'use')
  use.setAttribute('href', '#' + id)
  svg.append(use)
  return svg
}

function readProjects() {
  return cards.map((card, index) => {
    const link = $('a.direct', card)
    // Preserve a useful no-script fallback but let normal link menus share a slide.
    const detail = new URL(location.href)
    detail.search = '?lang=' + studioLanguage.code
    detail.hash = 'project/' + card.dataset.id
    $$('[data-detail]', card).forEach(anchor => { anchor.href = detail.href })
    return {
      ...card.dataset, index,
      name: $('h4 a', card).textContent,
      type: $('.type span', card).textContent,
      tagline: $('.tagline', card).textContent,
      href: link?.href,
      launch: link?.textContent.trim(),
      template: $('template', card).content
    }
  })
}

function art(p) {
  const img = new Image()
  img.src = 'assets/' + p.art + '.webp'
  img.alt = p.alt
  img.draggable = false
  return img
}

function picture(container, p) {
  if (container.dataset.key !== p.id) {
    container.dataset.key = p.id
    container.replaceChildren(art(p))
  } else {
    $('img', container).alt = p.alt
  }
}

function preview(p, className = 'glass') {
  const button = element('button', className)
  button.dataset.popup = p.feature
  const symbol = { trailer: 'play', listen: 'sound', glimpse: 'glasses' }
  button.append(icon(symbol[p.feature]), p.label)
  if (p.time) button.append(element('time', '', p.time))
  return button
}

function launch(p, inStage) {
  if (!p.href) return inStage ? preview(p, 'pill') : overview(p, 'pill')
  const link = element('a', 'pill', p.launch)
  link.href = p.href
  if (inStage) {
    link.target = '_blank'
    link.rel = 'noopener'
  }
  link.append(icon('north-east'))
  return link
}

function overview(p, className = 'glass') {
  const button = element('button', className, t('作品介绍', 'Overview'))
  button.dataset.enter = p.index
  button.append(icon('arrow'))
  return button
}

function selectIndex(container, index) {
  Array.from(container.children).forEach((button, i) => button.setAttribute('aria-current', i === index))
}

function showHero(index) {
  featured = wrap(index)
  const p = projects[featured]
  hero.dataset.key = p.id
  picture($('#scene'), p)
  const copy = element('div')
  const h = element('h2')
  if (p.id === 'story' && studioLanguage.code === 'zh') {
    h.className = 'script'
    const title = new Image(2172, 724)
    title.alt = p.name
    title.src = 'assets/title.webp'
    h.append(title)
  } else {
    h.textContent = p.name
  }
  const actions = element('div', 'hero-actions')
  actions.append(launch(p, false), p.feature ? preview(p) : overview(p))
  copy.append(element('div', 'kicker', p.type), h, element('p', '', p.tagline), actions)
  $('#hero-copy').replaceChildren(copy)
  $('#slide-index').textContent = two(featured + 1)
  $('#hero-voice').textContent = p.name + ' · ' + (featured + 1) + ' / ' + total
  selectIndex($('#progress'), featured)
}

function setLayout(mode) {
  $('.projects').dataset.view = mode === 'list' ? 'list' : 'grid'
  $$('[data-mode]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.mode === $('.projects').dataset.view)
  })
}

function applyFilter(kind) {
  filter = kind
  $$('.filters button').forEach(button => button.setAttribute('aria-pressed', button.dataset.kind === kind))
  let count = 0
  for (const card of cards) {
    card.hidden = !!kind && card.dataset.kind !== kind
    if (!card.hidden) count++
  }
  for (const collection of $$('.collection')) {
    collection.hidden = !$('.project:not([hidden])', collection)
    $('.collection-name', collection).hidden = !!kind
  }
  $('#result').textContent = t('共 ' + count + ' 件作品', count + (count === 1 ? ' project' : ' projects'))
}

function buildNavigation() {
  const labels = { '': 'All', '剧本杀': 'Stories', '音乐': 'Music', '运动': 'Sports', '智能设备': 'Devices' }
  $('.filters').replaceChildren(...types.map(kind => {
    const count = projects.filter(p => !kind || p.kind === kind).length
    const label = t(kind || '全部', labels[kind] || kind)
    const button = element('button', '', label)
    const counter = element('span', 'count', String(count))
    counter.setAttribute('aria-hidden', 'true')
    button.dataset.kind = kind
    button.append(counter)
    button.addEventListener('click', () => applyFilter(kind))
    return button
  }))
  applyFilter(filter)
  for (const [id, isStage] of [['progress', false], ['thumbnails', true]]) {
    $('#' + id).replaceChildren(...projects.map(p => {
      const button = element('button')
      button.setAttribute('aria-label', t('查看', 'Show ') + p.name)
      button.title = p.name
      if (isStage) {
        const thumb = art(p)
        thumb.alt = ''
        button.append(thumb)
      }
      button.addEventListener('click', () => isStage ? present(p.index) : showHero(p.index))
      return button
    }))
  }
}

$$('[data-mode]').forEach(button => button.addEventListener('click', () => {
  setLayout(button.dataset.mode)
  try { localStorage.setItem(layoutKey, button.dataset.mode) } catch {}
}))
try { setLayout(localStorage.getItem(layoutKey)) } catch { setLayout('grid') }
$$('.total').forEach(el => { el.textContent = two(total) })
$('#hero-back').addEventListener('click', () => showHero(featured - 1))
$('#hero-next').addEventListener('click', () => showHero(featured + 1))

// One history entry per tour. Turning a page replaces just its fragment.
function renderSlide(index) {
  showing = wrap(index)
  const p = projects[showing]
  picture($('#stage-picture'), p)
  $('#stage-mark').replaceChildren(...(p.feature && p.href ? [preview(p)] : []))
  const category = $('.type', cards[showing]).cloneNode(true)
  if (p.kind === '剧本杀') {
    $('span', category).textContent = t('剧本杀', 'Jubensha') + ' · ' + p.type
  }
  $('#show-kicker').replaceChildren(category)
  $('#show-title').textContent = p.name
  $('#show-text').replaceChildren(p.template.cloneNode(true))
  $('#show-links').replaceChildren(launch(p, true))
  $('#code').src = p.href ? codeFile(p.id) : introFile(p.id)
  $('#code-caption').textContent = p.href ? t('扫码体验', 'Scan to try') : t('扫码看介绍', 'Scan for details')
  $('#stage-qr').setAttribute('aria-label', t('放大二维码，', 'Enlarge QR code · ') + $('#code-caption').textContent)
  $('#show-number').textContent = two(showing + 1)
  selectIndex($('#thumbnails'), showing)
  $('.spread-scroll').scrollTop = 0
}

function present(index) {
  index = wrap(index)
  const url = new URL(location.href)
  url.hash = 'project/' + ids[index]
  if (stage.open) history.replaceState(history.state, '', url)
  else history.pushState({ tour: true }, '', url)
  renderSlide(index)
  if (!stage.open) stage.showModal()
}

function closeStage() {
  if (history.state?.tour) {
    history.back()
    return
  }
  const url = new URL(location.href)
  url.hash = ''
  history.replaceState(null, '', url)
  stage.close()
}

function syncPage() {
  const target = ids.findIndex(id => location.hash === '#project/' + id)
  if ((target < 0 && !stage.open) || (stage.open && target === showing)) return
  for (const popup of $$('dialog[open]:not(#stage)')) popup.close()
  if (target < 0) {
    stage.close()
  } else {
    renderSlide(target)
    if (!stage.open) stage.showModal()
  }
}

addEventListener('popstate', syncPage)
addEventListener('hashchange', syncPage)
stage.addEventListener('cancel', event => {
  event.preventDefault()
  closeStage()
})
$('#present').addEventListener('click', () => present(featured))
$('#about-show').addEventListener('click', () => {
  $('#about').close()
  present(0)
})
$('#back').addEventListener('click', () => present(showing - 1))
$('#next').addEventListener('click', () => present(showing + 1))

const expand = $('#expand-show')
expand.hidden = !document.fullscreenEnabled
function fullScreenButton() {
  const full = !!document.fullscreenElement
  expand.setAttribute('aria-label', full ? t('退出全屏', 'Exit full screen') : t('全屏展示', 'Full screen'))
  expand.replaceChildren(icon(full ? 'shrink' : 'expand'))
}
let ownFullscreen = false
expand.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else {
      await document.documentElement.requestFullscreen()
      ownFullscreen = true
    }
  } catch { expand.hidden = true }
})
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) ownFullscreen = false
  fullScreenButton()
})
stage.addEventListener('close', () => {
  if (ownFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => {})
})

function showCode(type) {
  const p = projects[showing]
  const home = type === 'home'
  const launch = type === 'launch' && p.href
  const address = home ? studioLanguage.home : launch || introURL(p.id)
  const file = home ? introFile('home') : launch ? codeFile(p.id) : introFile(p.id)
  const title = home ? t('分享工作室', 'Share Yoloscope') : p.name + (launch ? '' : t(' · 作品介绍', ' · Overview'))
  $('#share-title').textContent = title
  $('#share .qr').src = file
  $('#share .qr').alt = title + t('二维码', ' QR code')
  const link = $('#share .address')
  link.href = link.textContent = address
  $('#download-code').href = file
  $('#download-code').download = 'Yoloscope-' + file.split('/').pop()
  $('#copy-state').textContent = ''
  $('#share').showModal()
}
$('#share-item').addEventListener('click', () => showCode('overview'))
$('#stage-qr').addEventListener('click', () => showCode('launch'))
$('#copy-link').addEventListener('click', async () => {
  const link = $('#share .address')
  try {
    await navigator.clipboard.writeText(link.href)
    $('#copy-state').textContent = t('网址已复制', 'Link copied')
  } catch {
    const range = document.createRange()
    range.selectNodeContents(link)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    $('#copy-state').textContent = t('请复制上方选中的网址', 'Copy the selected link above.')
  }
})

function showSample(index) {
  sample = index
  const examples = [
    ['sound', t('下一班车几点出发？', 'When is the next train?'),
      t('When is the next train?', '下一班车几点出发？'),
      t('听对方说话时，原文和译文一起显示在眼前。', 'Follow a conversation with both the original words and a translation in view.')],
    ['arrow', t('前方 80 米右转', 'Turn right in 80 m'),
      t('沿湖滨路继续步行', 'Continue along Lake Road'),
      t('走到路口前，可以直接看见方向和下一次转弯的距离。', 'See the direction and distance to your next turn as you approach a junction.')],
    ['list', t('先听一段钢琴。', 'Let’s start with the piano.'),
      t('下一句 · 还记得第一次学琴吗？', 'Next · Remember your first lesson?'),
      t('上台介绍作品时，眼前只留当前句和下一句提示。', 'Keep the current line and a cue for the next one in view while presenting.')]
  ]
  const [symbol, main, sub, description] = examples[index]
  $('#demo-symbol').replaceChildren(icon(symbol))
  $('#demo-main').textContent = main
  $('#demo-sub').textContent = sub
  $('#demo-sub').lang = index === 0 ? t('en', 'zh-Hans') : document.documentElement.lang
  $('#sample-explanation').textContent = description
  $$('[data-sample]').forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.sample) === index))
}

function popup(id) {
  if (id === 'share') return showCode('home')
  const dialog = document.getElementById(id)
  if (id === 'glimpse') showSample(sample)
  dialog.showModal()
  const media = $('audio,video', dialog)
  if (media) {
    if (media.ended) media.currentTime = 0
    media.play().catch(() => {})
  }
}

// Delegate actions in the slide copy as well as those in the static cards.
document.addEventListener('click', event => {
  const action = event.target.closest('a, button')
  if (!action || event.defaultPrevented) return
  const data = action.dataset
  if ('detail' in data) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    present(cards.indexOf(action.closest('.project')))
  } else if ('enter' in data) present(Number(data.enter))
  else if (data.popup) popup(data.popup)
  else if ('sample' in data) showSample(Number(data.sample))
  else if ('close' in data) {
    const dialog = action.closest('dialog')
    if (dialog === stage) closeStage()
    else dialog.close()
  }
})

for (const dialog of $$('dialog:not(#stage)')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    const { clientX: x, clientY: y } = event
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) dialog.close()
  })
  dialog.addEventListener('close', () => $('audio,video', dialog)?.pause())
}
addEventListener('pagehide', () => $$('audio,video').forEach(media => media.pause()))

addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || $('dialog[open]:not(#stage)')) return
  if (!stage.open && !hero.contains(event.target)) return
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  const delta = event.key === 'ArrowRight' ? 1 : -1
  if (stage.open) present(showing + delta)
  else showHero(featured + delta)
  if (event.target.closest('#progress,#thumbnails')) {
    $(stage.open ? '#thumbnails [aria-current=true]' : '#progress [aria-current=true]').focus()
  } else if (!document.contains(event.target)) {
    if (stage.open) $('#next').focus()
    else hero.focus()
  }
})

function swipes(area, move) {
  let start
  area.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  }, { passive: true })
  area.addEventListener('touchcancel', () => { start = null })
  area.addEventListener('touchend', event => {
    if (!start || event.touches.length) return
    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    start = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) move(dx < 0 ? 1 : -1)
  }, { passive: true })
}
swipes(hero, delta => showHero(featured + delta))
swipes($('.spread-scroll'), delta => present(showing + delta))

function render() {
  projects = readProjects()
  buildNavigation()
  showHero(featured)
  fullScreenButton()
  if (stage.open) renderSlide(showing)
}
document.addEventListener('studio:language', render)
render()
syncPage()
