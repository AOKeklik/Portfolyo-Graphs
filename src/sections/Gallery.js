import Swiper from 'swiper'
import { Navigation, Pagination, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { PrimaryButton } from '../components/PrimaryButton.js'

const categories = [
  { key: 'all', label: 'Wszystkie' },
  { key: 'wizytowka', label: 'Wizytówka' },
  { key: 'ulotka', label: 'Ulotka' },
  { key: 'plakat', label: 'Plakat' },
  { key: 'magnes', label: 'Magnes' },
  { key: 'prezentacja', label: 'Prezentacja Produktu' },
  { key: 'logo', label: 'Logo' },
  { key: 'fotomontaz', label: 'Fotomontaż' },
]

const works = [
  { id: 1,  title: 'Wizytówka',            category: 'wizytowka',  img: new URL('../assets/businesscard-1.webp', import.meta.url).href },
  { id: 2,  title: 'Wizytówka',            category: 'wizytowka',  img: new URL('../assets/businesscard-2.webp', import.meta.url).href },
  { id: 3,  title: 'Wizytówka',            category: 'wizytowka',  img: new URL('../assets/businesscard-3.webp', import.meta.url).href },
  { id: 5,  title: 'Ulotka',               category: 'ulotka',     img: new URL('../assets/warszawa.webp', import.meta.url).href },
  { id: 8,  title: 'Prezentacja Produktu', category: 'prezentacja',img: new URL('../assets/shoe.webp', import.meta.url).href },
  { id: 9,  title: 'Prezentacja Produktu', category: 'prezentacja',img: new URL('../assets/rentcar.webp', import.meta.url).href },
  { id: 10, title: 'Logo',                 category: 'logo',       img: new URL('../assets/logo.webp', import.meta.url).href },
  { id: 11, title: 'Fotomontaż',           category: 'fotomontaz', img: new URL('../assets/skyscrapers.webp', import.meta.url).href },
  { id: 12, title: 'Fotomontaż',           category: 'fotomontaz', img: new URL('../assets/meta.webp', import.meta.url).href },
  { id: 13, title: 'Fotomontaż',           category: 'fotomontaz', img: new URL('../assets/melisa.webp', import.meta.url).href },
]

// Sadece içinde en az 1 görsel olan kategorileri göster
const activeCategories = categories.filter(
  c => c.key === 'all' || works.some(w => w.category === c.key)
)

export function Gallery() {
  return `
    <section id="galeri" class="max-w-6xl mx-auto px-6 py-24">
        <h2 class="text-4xl font-bold text-center mb-10 text-white">
            <span class="text-primary">Moje Grafiki</span>
        </h2>

        <!-- Filtry -->
        <div id="filterBar" class="flex flex-wrap justify-center gap-3 mb-10">
        ${activeCategories.map(c => PrimaryButton({
            label: c.label,
            variant: 'filter',
            size: 'sm',
            type: 'button',
            className: 'filter-btn',
            dataFilter: c.key,
            dataActive: c.key === 'all' ? 'true' : 'false',
        })).join('')}
        </div>

      <!-- Galeria -->
      <div id="galleryGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div>
    </section>

    <!-- Lightbox -->
    <div id="lightbox" class="fixed inset-0 z-[100] bg-black/95 hidden">
      <div class="swiper lightboxSwiper w-full h-full">
        <div class="swiper-wrapper" id="lightboxWrapper"></div>
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
        <div class="swiper-pagination"></div>
      </div>
      <button id="lightboxClose" class="absolute top-5 right-5 text-white text-4xl z-10 hover:text-primary transition">&times;</button>
    </div>
  `
}

let lightboxSwiper = null

function renderGrid(filter = 'all') {
  const grid = document.getElementById('galleryGrid')
  const filtered = filter === 'all' ? works : works.filter(w => w.category === filter)

  grid.innerHTML = filtered.map(w => `
    <div class="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 transition" data-card="${w.id}">
      <div class="overflow-hidden aspect-square">
        <img
          src="${w.img}"
          alt="${w.title}"
          loading="lazy"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-500 cursor-zoom-in"
          data-id="${w.id}"
          onerror="this.closest('[data-card]').remove(); revalidateFilters()"
        />
      </div>
      <div class="p-5 flex items-center justify-between">
        <div>
          <h3 class="font-semibold text-white mb-1">${w.title}</h3>
          <p class="text-sm text-slate-400">${categories.find(c => c.key === w.category)?.label}</p>
        </div>
        <a
            href="${w.img}"
            download="${w.title}.webp"
            target="_blank"
            class="text-primary hover:text-primary-dark transition text-xl"
            title="Pobierz"
            onclick="event.stopPropagation()"
        >
            <i class="bi bi-download"></i>
        </a>
      </div>
    </div>
  `).join('')

  grid.querySelectorAll('img[data-id]').forEach(img => {
    img.addEventListener('click', () => openLightbox(Number(img.dataset.id)))
  })
}

// Görsel yüklenemezse, kategoride başka görsel kalmadıysa filtreyi gizle
function revalidateFilters() {
  const grid = document.getElementById('galleryGrid')
  const filterBar = document.getElementById('filterBar')
  if (!grid || !filterBar) return

  // Şu an grid'de görünen kartların kategorilerini al
  const visibleIds = [...grid.querySelectorAll('[data-card]')].map(el => Number(el.dataset.card))
  const visibleWorks = works.filter(w => visibleIds.includes(w.id))

  // Aktif kategori
  const activeBtn = document.querySelector('.filter-btn[data-active="true"]')
  const currentFilter = activeBtn?.dataset.filter || 'all'

  // Filtre barını yeniden oluştur (sadece görünür kategoriler)
  const visibleCategories = categories.filter(
    c => c.key === 'all' || visibleWorks.some(w => w.category === c.key)
  )

  filterBar.innerHTML = visibleCategories.map(c => PrimaryButton({
    label: c.label,
    variant: 'filter',
    size: 'sm',
    type: 'button',
    className: 'filter-btn',
    dataFilter: c.key,
    dataActive: c.key === currentFilter ? 'true' : 'false',
  })).join('')

  bindFilterButtons()
}

function bindFilterButtons() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.dataset.active = 'false')
      btn.dataset.active = 'true'
      renderGrid(btn.dataset.filter)
    })
  })
}

function openLightbox(id) {
  const startIndex = works.findIndex(w => w.id === id)
  const wrapper = document.getElementById('lightboxWrapper')
  const lightbox = document.getElementById('lightbox')

  wrapper.innerHTML = works.map(w => `
    <div class="swiper-slide !flex items-center justify-center p-4">
      <img src="${w.img}" alt="${w.title}" class="max-w-full max-h-[85vh] object-contain rounded-lg" />
    </div>
  `).join('')

  lightbox.classList.remove('hidden')

  if (lightboxSwiper) lightboxSwiper.destroy(true, true)

  lightboxSwiper = new Swiper('.lightboxSwiper', {
    modules: [Navigation, Pagination, Keyboard],
    initialSlide: startIndex,
    navigation: {
      nextEl: '.lightboxSwiper .swiper-button-next',
      prevEl: '.lightboxSwiper .swiper-button-prev',
    },
    pagination: {
      el: '.lightboxSwiper .swiper-pagination',
      clickable: true,
    },
    keyboard: { enabled: true },
  })
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden')
  if (lightboxSwiper) {
    lightboxSwiper.destroy(true, true)
    lightboxSwiper = null
  }
}

export function initGallery() {
  renderGrid()
  bindFilterButtons()

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox)
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox()
  })
}