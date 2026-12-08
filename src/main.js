import './style.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import { Header, initHeader } from './sections/Header.js'
import { HeroSlider, initHeroSlider } from './sections/HeroSlider.js'
import { Gallery, initGallery } from './sections/Gallery.js'
import { Contact, initContact } from './sections/Contact.js'
import { Footer, initFooter } from './sections/Footer.js'

document.querySelector('#app').innerHTML = `
  ${Header()}
  ${HeroSlider()}
  ${Gallery()}
  ${Contact()}
  ${Footer()}
`

initHeader()
initHeroSlider()
initGallery()
initContact()
initFooter()