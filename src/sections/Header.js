export function Header() {
  return `
    <nav class="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        <!-- Logo -->
        <a href="#home" class="text-xl font-bold bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
          🎨 Grafika & Ilustracja
        </a>

        <!-- Menu desktopowe -->
        <div class="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#home" class="hover:text-yellow-400 transition">Start</a>
          <a href="#galeri" class="hover:text-yellow-400 transition">Moje Grafiki</a>
          <a href="#iletisim" class="hover:text-yellow-400 transition">Kontakt</a>
        </div>

        <!-- Przycisk hamburger (mobile) -->
        <button
          id="menuBtn"
          class="md:hidden text-white text-2xl focus:outline-none"
          aria-label="Otwórz menu"
        >
          ☰
        </button>
      </div>

      <!-- Menu mobilne -->
      <div id="mobileMenu" class="hidden md:hidden flex-col gap-2 px-6 pb-4 text-slate-300 text-sm font-medium">
        <a href="#home" class="py-2 border-b border-slate-800 hover:text-yellow-400 transition">Start</a>
        <a href="#galeri" class="py-2 border-b border-slate-800 hover:text-yellow-400 transition">Moje Grafiki</a>
        <a href="#iletisim" class="py-2 hover:text-yellow-400 transition">Kontakt</a>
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