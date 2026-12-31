// Run before parsing the page. A shared, explicit URL always wins.
// Only an actual press of the language switch changes the stored preference.
(() => {
  const here = new URL(location.href)
  const english = document.documentElement.lang === 'en'
  const requested = here.searchParams.get('lang')
  const valid = value => value === 'en' || value === 'ru'
  const key = 'astrakhan.language'
  let saved
  try { saved = localStorage.getItem(key) } catch {}
  const primary = navigator.languages?.[0] || navigator.language || ''
  const automatic = /^ru(?:-|$)/i.test(primary) ? 'ru' : 'en'
  const language = valid(requested) ? requested : english ? 'en' : valid(saved) ? saved : automatic
  function urlFor(lang) {
    const target = new URL(location.href)
    const page = target.pathname.replace(/^\/en\//, '/')
    target.pathname = (lang === 'en' ? '/en' : '') + page
    if (lang === 'ru') target.searchParams.set('lang', 'ru')
    else target.searchParams.delete('lang')
    return target
  }
  if ((language === 'en') !== english) {
    // The next page would only see this one as its referrer. src/visit.js reads the real one.
    try { if (document.referrer) sessionStorage.setItem('astrakhan.from', document.referrer) } catch {}
    location.replace(urlFor(language))
    return
  }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('language')
    if (!button) return
    const other = english ? 'ru' : 'en'
    button.onclick = () => {
      try { localStorage.setItem(key, other) } catch {}
      const target = urlFor(other)
      if (button.dataset.archive) target.searchParams.set('archive', '1')
      const video = document.querySelector('#movie')
      if (video && video.currentTime) target.hash = 't=' + video.currentTime.toFixed(2)
      if (window.parent !== window && document.querySelector('#detail')) {
        window.parent.postMessage({language: other}, location.origin)
      } else location.assign(target)
    }
  })
})()
