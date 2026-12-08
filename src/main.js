import './style.css'
import { Header, initHeader } from './components/Header.js'

document.querySelector('#app').innerHTML = `
  ${Header()}

  <!-- HERO -->
  <section class="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-slate-950 text-white">
    <p class="text-sm uppercase tracking-widest text-yellow-400 mb-4">Grafik Tasarım</p>
    <h1 class="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
      Merhaba, ben
      <span class="bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
        Tasarımcı
      </span>
    </h1>
    <p class="max-w-xl text-slate-400 text-lg mb-10">
      Logo, afiş ve dijital illüstrasyonlar üretiyorum. Markanı öne çıkaracak yaratıcı çözümler.
    </p>
    <div class="flex gap-4">
      <a href="#galeri" class="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold hover:scale-105 transition">
        Çalışmalarım
      </a>
      <a href="#iletisim" class="px-8 py-3 rounded-full border border-slate-700 hover:border-yellow-400 hover:text-yellow-400 transition">
        İletişim
      </a>
    </div>
  </section>

  <!-- GALERİ -->
  <section id="galeri" class="max-w-6xl mx-auto px-6 py-24">
    <h2 class="text-4xl font-bold text-center mb-12 text-white">
      <span class="bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">Grafik Tasarımlarım</span>
    </h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${[1,2,3,4,5,6].map(i => `
        <div class="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-yellow-400/50 transition">
          <img
            src="https://picsum.photos/seed/${i}/600/400"
            alt="Çalışma ${i}"
            class="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
          />
          <div class="p-5">
            <h3 class="font-semibold text-white mb-1">Çalışma ${i}</h3>
            <p class="text-sm text-slate-400">Kategori ${i}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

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