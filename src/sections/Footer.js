import { site, nav, contact, social } from '../config.js'

export function Footer() {
  return `
    <footer class="bg-slate-800 dark:bg-slate-900 text-slate-300 border-t border-slate-700 dark:border-slate-800">
      <div class="max-w-6xl mx-auto px-6 py-12">

        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">

          <!-- Marka -->
          <div>
            <a href="#home" class="text-xl font-bold text-primary">
              🎨 ${site.name}
            </a>
            <p class="mt-3 text-sm text-slate-400 leading-relaxed">
              ${site.tagline}
            </p>
          </div>

          <!-- Nawigacja -->
          <div>
            <h4 class="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
              Nawigacja
            </h4>
            <ul class="space-y-2 text-sm">
              ${nav.map(n => `
                <li>
                  <a href="${n.href}" class="flex items-center gap-2 hover:text-primary transition">
                    <i class="bi ${n.icon} text-primary"></i> ${n.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Kontakt -->
          <div>
            <h4 class="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-slate-400 mb-4">
              Kontakt
            </h4>
            <ul class="space-y-2 text-sm">
              <li>
                <a href="mailto:${contact.email}" class="flex items-center gap-2 hover:text-primary transition">
                  <i class="bi bi-envelope-fill text-primary"></i> ${contact.email}
                </a>
              </li>
              <li>
                <a href="tel:${contact.phoneRaw}" class="flex items-center gap-2 hover:text-primary transition">
                  <i class="bi bi-telephone-fill text-primary"></i> ${contact.phone}
                </a>
              </li>
              ${Object.values(social).map(s => `
                <li>
                  <a href="${s.url}" target="_blank" class="flex items-center gap-2 hover:text-primary transition">
                    <i class="bi ${s.icon} text-primary"></i> ${s.handle}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>

        </div>

        <div class="mt-10 pt-6 border-t border-slate-700 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© ${site.year} ${site.name}. Wszelkie prawa zastrzeżone.</p>
          <p class="flex items-center gap-1">
            Zaprojektowane z <i class="bi bi-heart-fill text-primary"></i> w Polsce
          </p>
        </div>

      </div>
    </footer>
  `
}

export function initFooter() {}