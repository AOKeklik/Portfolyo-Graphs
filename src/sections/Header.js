import { site, nav } from '../config.js'

export function Header() {
  return `
    <nav class="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

            <!-- Logo -->
            <a href="#home" class="text-xl font-bold bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
            🎨 ${site.name}
            </a>

            <!-- Menu desktopowe -->
            <div class="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            ${nav.map(n => `
                <a href="${n.href}" class="flex items-center gap-2 hover:text-primary transition">
                <i class="bi ${n.icon}"></i> ${n.label}
                </a>
            `).join('')}
            </div>

            <!-- Przycisk hamburger (mobile) -->
            <button
                id="menuBtn"
                class="md:hidden text-white text-2xl focus:outline-none"
                aria-label="Otwórz menu"
            >
                <i class="bi bi-list"></i>
            </button>
        </div>

        <!-- Menu mobilne -->
        <div id="mobileMenu" class="hidden md:hidden flex-col gap-2 px-6 pb-4 text-slate-300 text-sm font-medium">
            ${nav.map(n => `
            <a href="${n.href}" class="flex items-center gap-3 py-2 border-b border-slate-800 hover:text-primary transition">
                <i class="bi ${n.icon} text-base"></i> ${n.label}
            </a>
            `).join('')}
        </div>
    </nav>
  `
}

export function initHeader() {
  const btn = document.getElementById('menuBtn')
  const menu = document.getElementById('mobileMenu')

  btn?.addEventListener('click', () => {
    menu.classList.toggle('hidden')
    menu.classList.toggle('flex')
  })

  // Zamknij menu mobilne po kliknięciu linku
  menu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden')
      menu.classList.remove('flex')
    })
  })
}