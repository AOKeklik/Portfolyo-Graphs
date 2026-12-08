import Swiper from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export function HeroSlider() {
  return `
    <section id="home" class="min-h-screen flex items-center justify-center px-6 bg-slate-950 text-white pt-20">
      <div class="swiper mySwiper w-full max-w-7xl">
        <div class="swiper-wrapper">

          <!-- Slayt 1: WordPress & PHP -->
          <div class="swiper-slide">
            <div class="text-center px-4">
              <p class="text-sm uppercase tracking-widest text-yellow-400 mb-4">Zaplecze techniczne</p>
              <h1 class="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                WordPress & PHP
                <span class="block bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
                  solidne podstawy
                </span>
              </h1>
              <p class="max-w-xl mx-auto text-slate-400 text-lg mb-10">
                Buduję strony i systemy w oparciu o WordPress oraz własne rozwiązania w PHP. Dbam o wydajność, bezpieczeństwo i łatwość rozwoju.
              </p>
              <a href="#galeri" class="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold hover:scale-105 transition inline-block">
                Zobacz realizacje
              </a>
            </div>
          </div>

          <!-- Slayt 2: Kreatywna grafika -->
          <div class="swiper-slide">
            <div class="text-center px-4">
              <p class="text-sm uppercase tracking-widest text-yellow-400 mb-4">Kreatywność</p>
              <h1 class="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                Grafika, która
                <span class="block bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
                  przyciąga wzrok
                </span>
              </h1>
              <p class="max-w-xl mx-auto text-slate-400 text-lg mb-10">
                Tworzę logotypy, plakaty i ilustracje cyfrowe. Każdy projekt to połączenie estetyki z funkcją, która wyróżnia Twoją markę.
              </p>
              <a href="#galeri" class="px-8 py-3 rounded-full border border-slate-700 hover:border-yellow-400 hover:text-yellow-400 transition inline-block">
                Moje prace
              </a>
            </div>
          </div>

        </div>

        <!-- Nawigacja i paginacja -->
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-pagination"></div>
      </div>
    </section>
  `
}

export function initHeroSlider() {
  new Swiper('.mySwiper', {
    modules: [Navigation, Pagination],
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  })
}