'use strict'

// Keep the Chinese originals in the document. Bind text nodes separately so
// translating a button leaves its icon, hotkeys and event handlers intact.
const studioLanguage = (() => {
  const key = 'yoloscope.studio.lang'
  const bindings = []
  const urls = []
  const toggles = Array.from(document.querySelectorAll('[data-lang]'))
  let current = 'zh'
  let chosenHere = false

  function collect(root) {
    for (const el of root.querySelectorAll('*')) {
      if (el.tagName === 'TEMPLATE') collect(el.content)
      if (el.matches('a[href="./"],a[href="./story.html"]')) {
        urls.push([el, el.getAttribute('href')])
      }
      if (el.hasAttribute('data-en')) {
        const node = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.data.trim())
        if (node) {
          const zh = node.data
          bindings.push(en => { node.data = en ? el.dataset.en : zh })
        }
      }
      for (const attr of el.attributes) {
        if (!attr.name.startsWith('data-en-')) continue
        const name = attr.name.slice('data-en-'.length)
        const zh = el.getAttribute(name)
        if (zh !== null) bindings.push(en => el.setAttribute(name, en ? attr.value : zh))
      }
    }
  }

  function fromURL() {
    const query = new URL(location.href).searchParams.get('lang')
    if (['en', 'zh'].includes(query)) return query
    try { return localStorage.getItem(key) === 'en' ? 'en' : 'zh' }
    catch { return 'zh' }
  }

  function render(code) {
    current = code
    document.documentElement.lang = code === 'en' ? 'en' : 'zh-Hans'
    bindings.forEach(update => update(code === 'en'))
    toggles.forEach(button => button.setAttribute('aria-pressed', button.dataset.lang === code))
    urls.forEach(([link, path]) => { link.href = path + '?lang=' + code })
  }

  function setAddress(code) {
    const url = new URL(location.href)
    if (url.searchParams.get('lang') === code) return
    url.searchParams.set('lang', code)
    history.replaceState(history.state, '', url)
  }

  collect(document)
  render(fromURL())
  for (const button of toggles) {
    button.addEventListener('click', () => {
      const code = button.dataset.lang
      try { localStorage.setItem(key, code) } catch {}
      chosenHere = true
      setAddress(code)
      if (current === code) return
      render(code)
      document.dispatchEvent(new Event('studio:language'))
    })
  }
  addEventListener('popstate', () => {
    // Returning from a slide restores an older URL, not an older language.
    if (chosenHere) return setAddress(current)
    const code = fromURL()
    if (current === code) return
    render(code)
    document.dispatchEvent(new Event('studio:language'))
  })

  return {
    get code() { return current },
    get home() { return 'https://yoloscope.github.io/?lang=' + current },
    text: (zh, en) => current === 'en' ? en : zh
  }
})()
