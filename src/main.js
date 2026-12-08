import './style.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { Header, initHeader } from './sections/Header.js'
import { HeroSlider, initHeroSlider } from './sections/HeroSlider.js'
import { Gallery, initGallery } from './sections/Gallery.js'

document.querySelector('#app').innerHTML = `
  ${Header()}
  ${HeroSlider()}
  ${Gallery()}

  <!-- İLETİŞİM -->
  <section id="iletisim" class="max-w-3xl mx-auto px-6 py-24 text-center">
    <h2 class="text-4xl font-bold mb-6 text-white">İletişim</h2>
    <div class="flex flex-col gap-3 text-lg text-slate-300">
      <a href="mailto:ornek@mail.com" class="hover:text-yellow-400 transition">📧 ornek@mail.com</a>
      <a href="#" class="hover:text-yellow-400 transition">📱 @kullaniciadi</a>
      <a href="#" class="hover:text-yellow-400 transition">💼 behance.net/kullaniciadi</a>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="text-center py-8 text-slate-500 text-sm border-t border-slate-800">
    © ${new Date().getFullYear()} Portfolyom
  </footer>
`

initHeader()
initHeroSlider()
initGallery()