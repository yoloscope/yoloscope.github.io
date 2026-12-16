'use strict'

const one = (selector, node = document) => node.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const projects = all('.project')
const filters = one('.filters')
const catalog = one('.projects')
const modes = all('[data-mode]')
const categories = [...new Set(projects.map(entry => entry.dataset.kind))]
const playables = all('audio,video')

function setFilter(kind) {
  let visible = 0
  for (const project of projects) {
    project.hidden = !!kind && project.dataset.kind !== kind
    if (!project.hidden) visible++
  }
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.kind === kind))
  }
  one('#result').textContent = (kind || '全部') + '，共 ' + visible + ' 件作品'
}

for (const kind of ['', ...categories]) {
  const button = document.createElement('button')
  button.type = 'button'
  button.dataset.kind = kind
  button.textContent = kind || '全部'
  const count = document.createElement('span')
  count.className = 'count'
  count.setAttribute('aria-hidden','true')
  count.textContent = projects.filter(p => !kind || kind === p.dataset.kind).length
  button.append(count)
  button.onclick = () => setFilter(kind)
  filters.append(button)
}

function changeView(mode) {
  catalog.dataset.view = mode
  for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
}
for (const button of modes) {
  button.onclick = () => {
    changeView(button.dataset.mode)
    try { localStorage.setItem('yoloscope.portfolio.view', button.dataset.mode) } catch {}
  }
}
try {
  if (localStorage.getItem('yoloscope.portfolio.view') === 'list') changeView('list')
} catch {}
setFilter('')
one('.tools').hidden = false

for (const trigger of all('[data-panel]')) {
  const dialog = document.getElementById(trigger.dataset.panel)
  trigger.setAttribute('aria-haspopup', 'dialog')
  trigger.setAttribute('aria-controls', dialog.id)
  trigger.onclick = () => {
    if (dialog.open) return
    if (dialog.id === 'share') one('#copy-state').textContent = ''
    dialog.showModal()
    const media = one('video,audio',dialog)
    if (media) {
      if (media.ended) media.currentTime = 0
      media.play().catch(() => {}) // Native controls remain available if autoplay is disabled.
    }
  }
}
for (const button of all('[data-close]')) {
  button.onclick = () => button.closest('dialog').close()
}
for (const dialog of all('dialog')) {
  dialog.addEventListener('click',event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  })
  dialog.addEventListener('close',() => one('audio,video',dialog)?.pause())
}
window.addEventListener('pagehide',() => {
  for (const media of playables) media.pause()
  for (const dialog of all('dialog[open]')) dialog.close()
})
one('#copy-link').onclick = async () => {
  const link = one('.address')
  const status = one('#copy-state')
  try {
    await navigator.clipboard.writeText(link.href)
    status.textContent = '工作室网址已复制'
  } catch {
    link.textContent = link.href
    const range = document.createRange()
    range.selectNodeContents(link)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    status.textContent = '请复制上方选中的网址'
  }
}
