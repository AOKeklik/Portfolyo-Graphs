// Tüm site bilgileri burada — değiştirmek için sadece bu dosyayı düzenle

export const site = {
  name: 'Grafika & Ilustracja',
  tagline: 'Kreatywna grafika, która przyciąga wzrok',
  url: 'https://portfolyo-graphs.netlify.app/',
  year: new Date().getFullYear(),
}

export const contact = {
  email: 'przyklad@mail.com',
  phone: '+48 510 608 186',
  phoneRaw: '+48510608186',
  location: 'Warszawa, Polska',
}

export const social = {
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/OnurK',
    url: 'https://www.linkedin.com/in/onur-k-575889430/',
    icon: 'bi-linkedin',
  },
}

export const nav = [
    { label: 'Start', href: '#home', icon: 'bi-house-door-fill' },
    { label: 'Moje Grafiki', href: '#galeri', icon: 'bi-images' },
    { label: 'Kontakt', href: '#contact', icon: 'bi-envelope-fill' },
]