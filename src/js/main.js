const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]')
const themeToggle = document.querySelector('#theme-toggle')
const themeToggleLabel = document.querySelector('#theme-toggle-label')
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)')

function readStoredTheme() {
  try {
    const value = localStorage.getItem('color-scheme')
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function writeStoredTheme(value) {
  try {
    localStorage.setItem('color-scheme', value)
  } catch {
    // Storage can be unavailable in private mode; the theme still applies for this page view.
  }
}

function systemScheme() {
  return systemDarkQuery.matches ? 'dark' : 'light'
}

function currentScheme() {
  return readStoredTheme() ?? systemScheme()
}

function syncThemeUI() {
  if (!themeToggle || !themeToggleLabel || !colorSchemeMeta) return
  const scheme = currentScheme()
  const nextLabel = scheme === 'dark' ? 'Mode terang' : 'Mode gelap'
  themeToggleLabel.textContent = nextLabel
  themeToggle.setAttribute('aria-label', `Ganti ke ${nextLabel.toLowerCase()}`)

  const themeColor = scheme === 'dark' ? '#091421' : '#F2F6FB'
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', themeColor)
  })
}

function applyTheme() {
  if (!colorSchemeMeta) return
  const stored = readStoredTheme()
  colorSchemeMeta.setAttribute('content', stored ?? 'light dark')
  syncThemeUI()
}

if (themeToggle && colorSchemeMeta) {
  themeToggle.addEventListener('click', () => {
    const nextScheme = currentScheme() === 'dark' ? 'light' : 'dark'
    // Explicit choice always persists so it survives reloads.
    writeStoredTheme(nextScheme)
    colorSchemeMeta.setAttribute('content', nextScheme)
    syncThemeUI()
  })

  systemDarkQuery.addEventListener('change', () => {
    if (!readStoredTheme()) applyTheme()
  })

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') applyTheme()
  })

  applyTheme()
}

const menuToggle = document.querySelector('#menu-toggle')
const mobileMenu = document.querySelector('#mobile-menu')

function setMenuOpen(open) {
  if (!menuToggle || !mobileMenu) return
  mobileMenu.classList.toggle('hidden', !open)
  menuToggle.setAttribute('aria-expanded', String(open))
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true')
  })

  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false)
      menuToggle.focus()
    }
  })

  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false)
  })
}

const navLinks = [...document.querySelectorAll('[data-nav-link]')]
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`
    link.classList.toggle('is-active', isActive)
    if (isActive) {
      link.setAttribute('aria-current', 'true')
    } else {
      link.removeAttribute('aria-current')
    }
  })
}

// Smooth scroll that respects reduced motion and closes the mobile menu.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]')
  if (!link) return
  const id = link.getAttribute('href').slice(1)
  if (!id) return
  const target = document.getElementById(id)
  if (!target) return

  event.preventDefault()
  target.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  })
  history.replaceState(null, '', `#${id}`)
  target.focus({ preventScroll: true })
  setActiveNav(id)
})

const sections = navLinks
  .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
  .filter(Boolean)

if (sections.length) {
  const visibleSections = new Map()
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visibleSections.set(entry.target.id, entry.isIntersecting)
      })
      const active = sections.find((section) => visibleSections.get(section.id))
      if (active) setActiveNav(active.id)
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  )
  sections.forEach((section) => navObserver.observe(section))
}

// Reveal-on-scroll: only hide content when JS and motion are available.
if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
  const revealItems = document.querySelectorAll('[data-reveal]')
  if (revealItems.length) {
    document.documentElement.classList.add('reveal-enabled')
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    )
    revealItems.forEach((item) => revealObserver.observe(item))
  }
}

const toast = document.querySelector('#toast')
let toastTimer = null

function showToast(message) {
  if (!toast) return
  toast.textContent = message
  toast.classList.add('is-visible')
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible')
  }, 2200)
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return true
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  textarea.remove()
  return ok
}

document.querySelectorAll('[data-copy-email]').forEach((button) => {
  button.addEventListener('click', async () => {
    const email = button.getAttribute('data-copy-email')
    const label = button.querySelector('[data-copy-label]')
    const ok = await copyText(email)
    if (ok) {
      showToast('Email berhasil disalin')
      if (label) {
        label.textContent = 'Tersalin'
        window.setTimeout(() => {
          label.textContent = 'Salin Email'
        }, 2000)
      }
    } else {
      showToast('Gagal menyalin. Salin manual: ' + email)
    }
  })
})
