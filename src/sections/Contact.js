import { PrimaryButton } from '../components/PrimaryButton.js'
import { contact, social } from '../config.js'

export function Contact() {
  return `
    <section id="contact" class="bg-slate-100 text-slate-900 py-24">
      <div class="max-w-6xl mx-auto px-6">
        <h2 class="text-4xl font-bold text-center mb-4">
          <span class="text-primary">Kontakt</span>
        </h2>
        <p class="text-center text-slate-600 mb-16 max-w-xl mx-auto">
          Masz pomysł na projekt? Napisz do mnie — chętnie pomogę.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <!-- Lewa strona: grafika -->
          <div class="relative">
            <div class="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl"></div>
            <div class="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src="${new URL('../assets/contact.svg', import.meta.url).href}"
                alt="Kontakt"
                class="w-full h-auto object-cover"
                onerror="this.src='https://placehold.co/800x800/e2e8f0/f97316?text=Kontakt'"
              />
            </div>
          </div>

          <!-- Prawa strona: dane kontaktowe -->
          <div class="space-y-4">

            <!-- E-posta -->
            <a href="mailto:${contact.email}"
               class="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-primary transition shadow-sm hover:shadow-md">
              <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl group-hover:bg-primary group-hover:text-white transition">
                <i class="bi bi-envelope-fill"></i>
              </div>
              <div>
                <p class="text-xs uppercase tracking-widest text-slate-500">E-mail</p>
                <p class="font-medium text-slate-900">${contact.email}</p>
              </div>
            </a>

            <!-- Telefon -->
            <a href="tel:${contact.phoneRaw}"
               class="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-primary transition shadow-sm hover:shadow-md">
              <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl group-hover:bg-primary group-hover:text-white transition">
                <i class="bi bi-telephone-fill"></i>
              </div>
              <div>
                <p class="text-xs uppercase tracking-widest text-slate-500">Telefon</p>
                <p class="font-medium text-slate-900">${contact.phone}</p>
              </div>
            </a>

            <!-- Sosyal medya — döngü -->
            ${Object.values(social).map(s => `
              <a href="${s.url}" target="_blank" rel="noopener"
                 class="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-primary transition shadow-sm hover:shadow-md">
                <div class="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl group-hover:bg-primary group-hover:text-white transition">
                  <i class="bi ${s.icon}"></i>
                </div>
                <div>
                  <p class="text-xs uppercase tracking-widest text-slate-500">${s.label}</p>
                  <p class="font-medium text-slate-900">${s.handle}</p>
                </div>
              </a>
            `).join('')}

            <!-- CTA -->
            <div class="pt-4">
              ${PrimaryButton({
                label: '<i class="bi bi-send-fill mr-2"></i> Napisz wiadomość',
                href: `mailto:${contact.email}`,
                size: 'lg',
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  `
}

export function initContact() {}