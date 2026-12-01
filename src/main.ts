import './style.css'
import { initialProducts } from './products'

type Product = {
  id: number
  name: string
  description: string
  price: string
  image: string
}

const KEY = 'luppi_products_v1'
let products: Product[] = JSON.parse(localStorage.getItem(KEY) || 'null') || initialProducts
let search = ''

const app = document.querySelector<HTMLDivElement>('#app')!

const wa = '5491157317111'

function save() {
  localStorage.setItem(KEY, JSON.stringify(products))
}

function imageUrl(p: Product) {
  return p.image.startsWith('data:') ? p.image : `/images/${p.image}`
}

function render() {
  const filtered = products.filter(p =>
    `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase())
  )

  app.innerHTML = `
    <div class="top-strip">
      REPUESTOS LUPPI® · HACE QUE TU HOGAR FUNCIONE
    </div>

    <header class="logo-cover">
      <img src="/images/logo.jpg" alt="REPUESTOS LUPPI">
    </header>

    <nav class="nav">
      <a href="#inicio">INICIO</a>
      <a href="#catalogo">REPUESTOS</a>
      <a href="#servicio">SERVICIO TÉCNICO</a>
      <a href="#contacto">CONTACTO</a>
    </nav>

    <section class="brands-showcase">
      <img src="/images/trabajamos.jpg" alt="Trabajamos con las mejores marcas">
    </section>

    <section class="hero" id="inicio">
      <div class="hero-content">
        <div class="hero-categories">
          COCINAS · CALEFONES · TERMOTANQUES · ESTUFAS · GAS · ELECTRODOMÉSTICOS
          <br>LAVARROPAS · SECARROPAS · HELADERAS · FREEZERS · LICUADORAS · PROCESADORAS
        </div>
        <span class="eyebrow">REPUESTOS · ASESORAMIENTO · SERVICIO TÉCNICO</span>
        <h1>¡QUE NADA DETENGA<br><span>EL FUNCIONAMIENTO</span><br>DE TU HOGAR!</h1>
        <p>Encontrá los repuestos que necesitás para tus electrodomésticos. En REPUESTOS LUPPI te ayudamos a identificar la pieza adecuada para cada equipo.</p>
        <div class="hero-buttons">
          <a class="btn btn-orange" href="https://wa.me/${wa}?text=Hola%2C%20quiero%20consultar%20por%20un%20repuesto">CONSULTAR AHORA</a>
          <a class="btn btn-light" href="#catalogo">VER CATÁLOGO</a>
        </div>
        <div class="hero-points">
          <span>✓ Atención personalizada</span>
          <span>✓ Amplia variedad de repuestos</span>
          <span>✓ Trabajos garantizados</span>
        </div>
      </div>
      <div class="hero-stamp">LUPPI<small>HACE QUE TU HOGAR FUNCIONE</small></div>
    </section>

    <section class="promo-band">
      <div>¿NECESITÁS UN REPUESTO?</div>
      <strong>¡CONSULTANOS! TE AYUDAMOS A ENCONTRARLO</strong>
      <a href="https://wa.me/${wa}">HABLAR POR WHATSAPP →</a>
    </section>

    <section class="benefits">
      <div><b>01</b><h3>ASESORAMIENTO</h3><p>Te orientamos para identificar el repuesto que corresponde a tu electrodoméstico.</p></div>
      <div><b>02</b><h3>VARIEDAD</h3><p>Repuestos para distintos tipos de electrodomésticos del hogar. Gran variedad de marcas y modelos. Consultá por tu modelo.</p></div>
      <div><b>03</b><h3>SERVICIO TÉCNICO</h3><p>También contamos con servicio técnico y trabajos garantizados.</p></div>
    </section>

    <section class="catalog" id="catalogo">
      <div class="section-heading">
        <span class="eyebrow">ENCONTRÁ LO QUE ESTÁS BUSCANDO</span>
        <h2>NUESTRO CATÁLOGO</h2>
        <p>Explorá nuestros artículos. Si encontrás el repuesto que necesitás, consultanos directamente.</p>
      </div>
      <div class="catalog-tools">
        <input id="search" placeholder="Buscar repuesto o artículo..." value="${search.replace(/"/g, '&quot;')}">
        <span>${filtered.length} ARTÍCULOS</span>
      </div>
      <div class="products-grid">
        ${filtered.map(p => `
          <article class="product-card">
            <div class="product-image">
              <img src="${imageUrl(p)}" alt="${p.name}" loading="lazy">
              <span>ARTÍCULO NRO. ${p.id}</span>
            </div>
            <div class="product-info">
              <h3>${p.name}</h3>
              <p>${p.description}</p>
              <div class="product-bottom">
                <strong>${p.price || 'Consultar'}</strong>
                <a href="https://wa.me/${wa}?text=${encodeURIComponent('Hola, quiero consultar por ' + p.name + '. ¿Me pueden informar disponibilidad y precio?')}">CONSULTAR ↗</a>
              </div>
            </div>
          </article>
        `).join('') || '<p class="empty">No encontramos artículos con esa búsqueda.</p>'}
      </div>
    </section>

    <section class="service" id="servicio">
      <div>
        <span class="eyebrow">NO DES POR PERDIDO TU ELECTRODOMÉSTICO</span>
        <h2>¡PUEDE TENER SOLUCIÓN!</h2>
        <p>Una falla no siempre significa que tengas que reemplazar todo el equipo. Consultá por el repuesto adecuado o nuestro servicio técnico. Te ayudamos a encontrar una alternativa.</p>
        <a class="btn btn-red" href="https://wa.me/${wa}?text=Hola%2C%20quiero%20hacer%20una%20consulta%20sobre%20servicio%20t%C3%A9cnico">CONSULTAR SERVICIO TÉCNICO</a>
      </div>
    </section>

    <section class="trust">
      <h2>LA SOLUCIÓN PARA TU HOGAR EMPIEZA CON UNA CONSULTA</h2>
      <p>Contanos qué electrodoméstico tenés, cuál es la falla y, si podés, enviá una foto de la pieza. Nuestro equipo podrá orientarte para encontrar el repuesto correcto.</p>
      <a class="btn btn-orange" href="https://wa.me/${wa}?text=Hola%2C%20necesito%20ayuda%20para%20identificar%20un%20repuesto">ENVIAR MI CONSULTA</a>
    </section>

    <section class="contact" id="contacto">
      <span class="eyebrow">ESTAMOS PARA AYUDARTE</span>
      <h2>CONTACTÁ A REPUESTOS LUPPI</h2>
      <div class="contact-grid">
        <div><b>📍 DIRECCIÓN</b><p><a class="contact-link" href="https://www.google.com/maps/search/?api=1&query=Abraham+J.+Luppi+970+Pompeya+CABA+Argentina" target="_blank" rel="noopener">Abraham J. Luppi 970<br>Pompeya, CABA<br>ABRIR EN GOOGLE MAPS ↗</a></p></div>
        <div><b>☎ TELÉFONOS FIJOS</b><p><a class="contact-link" href="tel:+541149191930">4919-1930</a><br><a class="contact-link" href="tel:+541149198435">4919-8435</a></p></div>
        <div class="whatsapp-contact"><b>WHATSAPP · SOLO MENSAJES</b><p><a class="contact-link" href="https://wa.me/5491157317111" target="_blank" rel="noopener">15 5731-7111<br>ENVIAR MENSAJE ↗</a></p></div>
        <div><b>✉ EMAIL</b><p><a class="contact-link" href="mailto:repuestosluppi@hotmail.com.ar">repuestosluppi@hotmail.com.ar</a></p></div>
        <div><b>◷ HORARIOS</b><p>Lunes a viernes: 9 a 18 h<br>Sábados: 9 a 13 h</p></div>
        <div class="social-card"><b>INSTAGRAM</b><p><a class="social-link" href="https://www.instagram.com/repuestosluppi/" target="_blank" rel="noopener" aria-label="Instagram Repuestos Luppi"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg> @repuestosluppi ↗</a></p></div>
        <div class="social-card"><b>FACEBOOK</b><p><a class="social-link" href="https://www.facebook.com/share/1E3vNJt5aj/" target="_blank" rel="noopener" aria-label="Facebook Repuestos Luppi"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.5V13h2.8v8z"/></svg> VISITAR FACEBOOK ↗</a></p></div>
      </div>
      <a class="btn btn-red" href="https://wa.me/${wa}">ESCRIBINOS POR WHATSAPP</a>
    </section>

    <footer>
      <img src="/images/logo.jpg" alt="Repuestos Luppi">
      <p>REPUESTOS LUPPI® — HACE QUE TU HOGAR FUNCIONE</p>
      <small>© ${new Date().getFullYear()} · Todos los derechos reservados.</small>
      <button id="admin-open" class="admin-link">ADMINISTRACIÓN</button>
    </footer>

    <a class="whatsapp-float" href="https://wa.me/${wa}" aria-label="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.5L3 29l6.9-1.8a13.2 13.2 0 0 0 6.1 1.5h.1c7.1 0 13-5.7 13-12.9C29.1 8.7 23.2 3 16 3zm0 23.5c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.5a10.7 10.7 0 0 1-1.7-5.7C5.2 9.8 10 5.1 16 5.1s10.9 4.7 10.9 10.7S22 26.5 16 26.5zm6-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.2 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg></a>

    <div id="admin" class="admin-overlay" hidden>
      <div class="admin-panel">
        <div class="admin-head">
          <div><span class="eyebrow">GESTIÓN DEL CATÁLOGO</span><h2>ADMINISTRACIÓN</h2></div>
          <button id="admin-close" class="close">✕</button>
        </div>
        <p class="admin-note">Los cambios se guardan en este dispositivo. Para que se vean en todos los teléfonos necesitaremos conectar una base de datos compartida.</p>
        <div class="admin-actions">
          <button id="new-product" class="btn btn-red">+ NUEVO ARTÍCULO</button>
          <button id="reset-products" class="btn btn-outline">RESTAURAR CATÁLOGO INICIAL</button>
        </div>
        <label>Seleccionar artículo
          <select id="product-select">
            ${products.map(p => `<option value="${p.id}">NRO. ${p.id} — ${p.name}</option>`).join('')}
          </select>
        </label>
        <form id="product-form">
          <input type="hidden" id="edit-id">
          <label>Nombre del artículo<input id="edit-name" required></label>
          <label>Descripción<textarea id="edit-description" rows="3"></textarea></label>
          <label>Precio o texto comercial<input id="edit-price" placeholder="Consultar"></label>
          <label>Fotografía<input id="edit-image" type="file" accept="image/*"></label>
          <div id="image-preview" class="image-preview"></div>
          <button class="btn btn-red" type="submit">GUARDAR CAMBIOS</button>
          <button id="delete-product" class="btn btn-delete" type="button">ELIMINAR ARTÍCULO</button>
        </form>
      </div>
    </div>
  `

  document.querySelector<HTMLInputElement>('#search')!.addEventListener('input', e => {
    search = (e.target as HTMLInputElement).value
    const pos = search.length
    render()
    const input = document.querySelector<HTMLInputElement>('#search')!
    input.focus()
    input.setSelectionRange(pos, pos)
  })

  document.querySelector('#admin-open')!.addEventListener('click', openAdmin)
  document.querySelector('#admin-close')!.addEventListener('click', closeAdmin)
}

function openAdmin() {
  const panel = document.querySelector<HTMLDivElement>('#admin')!
  panel.hidden = false
  loadProductForm()
}

function closeAdmin() {
  document.querySelector<HTMLDivElement>('#admin')!.hidden = true
}

function loadProductForm() {
  const select = document.querySelector<HTMLSelectElement>('#product-select')!
  const id = Number(select.value) || products[0]?.id
  const p = products.find(x => x.id === id)
  if (!p) return
  ;(document.querySelector<HTMLInputElement>('#edit-id')!).value = String(p.id)
  ;(document.querySelector<HTMLInputElement>('#edit-name')!).value = p.name
  ;(document.querySelector<HTMLTextAreaElement>('#edit-description')!).value = p.description
  ;(document.querySelector<HTMLInputElement>('#edit-price')!).value = p.price
  document.querySelector<HTMLDivElement>('#image-preview')!.innerHTML =
    `<img src="${imageUrl(p)}" alt="Vista previa">`
  document.querySelector<HTMLButtonElement>('#delete-product')!.disabled = products.length <= 1
}

render()

document.addEventListener('change', e => {
  const target = e.target as HTMLElement
  if (target.id === 'product-select') loadProductForm()

  if (target.id === 'edit-image') {
    const input = target as HTMLInputElement
    const file = input.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      document.querySelector<HTMLDivElement>('#image-preview')!.innerHTML =
        `<img src="${reader.result}" alt="Nueva imagen">`
    }
    reader.readAsDataURL(file)
  }
})

document.addEventListener('click', e => {
  const target = e.target as HTMLElement

  if (target.id === 'new-product') {
    const id = Math.max(0, ...products.map(p => p.id)) + 1
    products.push({
      id, name: `ARTÍCULO NRO. ${id}`,
      description: 'Consultá por este repuesto.',
      price: 'Consultar', image: 'logo.jpg'
    })
    save()
    render()
    openAdmin()
    const select = document.querySelector<HTMLSelectElement>('#product-select')!
    select.value = String(id)
    loadProductForm()
  }

  if (target.id === 'reset-products') {
    if (confirm('¿Restaurar los artículos originales? Se perderán los cambios locales.')) {
      products = initialProducts
      save()
      render()
      openAdmin()
    }
  }

  if (target.id === 'delete-product') {
    const id = Number((document.querySelector<HTMLInputElement>('#edit-id')!).value)
    if (products.length > 1 && confirm('¿Eliminar este artículo del catálogo?')) {
      products = products.filter(p => p.id !== id)
      save()
      render()
      openAdmin()
    }
  }
})

document.addEventListener('submit', e => {
  if ((e.target as HTMLElement).id !== 'product-form') return
  e.preventDefault()

  const id = Number((document.querySelector<HTMLInputElement>('#edit-id')!).value)
  const p = products.find(x => x.id === id)
  if (!p) return

  p.name = (document.querySelector<HTMLInputElement>('#edit-name')!).value.trim()
  p.description = (document.querySelector<HTMLTextAreaElement>('#edit-description')!).value.trim()
  p.price = (document.querySelector<HTMLInputElement>('#edit-price')!).value.trim() || 'Consultar'

  const file = (document.querySelector<HTMLInputElement>('#edit-image')!).files?.[0]
  const finish = () => {
    save()
    render()
    openAdmin()
    const select = document.querySelector<HTMLSelectElement>('#product-select')!
    select.value = String(id)
    loadProductForm()
    alert('Artículo actualizado.')
  }

  if (file) {
    const reader = new FileReader()
    reader.onload = () => {
      p.image = String(reader.result)
      finish()
    }
    reader.onerror = () => alert('No se pudo cargar la imagen.')
    reader.readAsDataURL(file)
  } else finish()
})
