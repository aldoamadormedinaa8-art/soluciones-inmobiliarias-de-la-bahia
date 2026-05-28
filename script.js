// ── DATOS DE PROPIEDADES ──
const PROPERTIES = [
  {
    id: 1, tipo: 'casa', op: 'compra', precio: 2100000,
    badge: 'En Venta', badgeType: 'Casa',
    title: 'Residencia Jardín Real',
    location: 'El Porvenir, Bahía de Banderas',
    price: '$2,100,000 MXN',
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    shortDesc: 'Casa familiar en fraccionamiento privado con amplias áreas verdes, excelente ubicación a 5 min del crucero de Mezcales.',
    fullDesc: 'Hermosa residencia en fraccionamiento privado con amplio jardín. Diseño moderno con materiales de primera calidad. Cuenta con sala, comedor, cocina integral, patio de servicio y estacionamiento techado. Zona con alta plusvalía en crecimiento constante dentro de Riviera Nayarit.',
    features: [
      { icon: 'fa-bed', label: '3 Recámaras' },
      { icon: 'fa-bath', label: '3 Baños' },
      { icon: 'fa-ruler-combined', label: '81 m² const.' },
      { icon: 'fa-car', label: '1 Cajón' }
    ],
    details: [
      { label: 'Superficie terreno', value: '102 m²' },
      { label: 'Construcción', value: '81 m²' },
      { label: 'Antigüedad', value: 'A estrenar' },
      { label: 'Estacionamiento', value: '1 lugar' },
      { label: 'Mantenimiento', value: '$800/mes' },
      { label: 'Escrituración', value: 'Inmediata' }
    ]
  },
  {
    id: 2, tipo: 'casa', op: 'compra', precio: 3850000,
    badge: 'Nuevo', badgeType: 'Casa Premium',
    title: 'Villa Bahía Sunset',
    location: 'Fraccionamiento Los Mangos, Nayarit',
    price: '$3,850,000 MXN',
    img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
    shortDesc: 'Villa exclusiva con alberca privada, terraza panorámica y acabados de lujo en uno de los fraccionamientos más exclusivos de la zona.',
    fullDesc: 'Impresionante villa de lujo con alberca privada, amplia terraza con vista a las montañas y jardín de autor. Cocina de chef con isla, sala de cine, cuarto de servicio y 2 cajones de estacionamiento techados. Fraccionamiento con acceso controlado y vigilancia 24/7. Ideal para vivir o como inversión vacacional en Airbnb.',
    features: [
      { icon: 'fa-bed', label: '4 Recámaras' },
      { icon: 'fa-bath', label: '4 Baños' },
      { icon: 'fa-ruler-combined', label: '250 m² const.' },
      { icon: 'fa-swimming-pool', label: 'Alberca priv.' }
    ],
    details: [
      { label: 'Superficie terreno', value: '420 m²' },
      { label: 'Construcción', value: '250 m²' },
      { label: 'Antigüedad', value: '2 años' },
      { label: 'Estacionamiento', value: '2 lugares' },
      { label: 'Mantenimiento', value: '$1,800/mes' },
      { label: 'Escrituración', value: 'Disponible' }
    ]
  },
  {
    id: 3, tipo: 'casa', op: 'compra', precio: 2600000,
    badge: 'Exclusivo', badgeType: 'Casa',
    title: 'Casa Palmas del Valle',
    location: 'San Vicente, Bahía de Banderas',
    price: '$2,600,000 MXN',
    img: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80',
    shortDesc: 'Casa en zona tranquila de San Vicente con amplios espacios, jardín trasero y excelente ventilación natural todo el año.',
    fullDesc: 'Casa de un nivel en cul-de-sac privado con jardín trasero y frontal. Techos altos de 3.2 m, ventanas amplias y mucha luz natural. Cocina abierta al comedor-sala con salida al patio. 2 cajones de estacionamiento con portón eléctrico. A solo 10 minutos de Puerto Vallarta por la carretera federal.',
    features: [
      { icon: 'fa-bed', label: '3 Recámaras' },
      { icon: 'fa-bath', label: '2 Baños' },
      { icon: 'fa-ruler-combined', label: '120 m² const.' },
      { icon: 'fa-car', label: '2 Cajones' }
    ],
    details: [
      { label: 'Superficie terreno', value: '180 m²' },
      { label: 'Construcción', value: '120 m²' },
      { label: 'Antigüedad', value: '5 años' },
      { label: 'Estacionamiento', value: '2 lugares' },
      { label: 'Mantenimiento', value: '$600/mes' },
      { label: 'Escrituración', value: 'Disponible' }
    ]
  },
  {
    id: 4, tipo: 'terreno', op: 'compra', precio: 1200000,
    badge: 'Oportunidad', badgeType: 'Terreno',
    title: 'Lote Residencial El Porvenir',
    location: 'El Porvenir, Bahía de Banderas',
    price: '$1,200,000 MXN',
    img: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80',
    shortDesc: 'Excelente lote residencial plano con todos los servicios en la calle, ideal para construir casa o dúplex en zona de alta plusvalía.',
    fullDesc: 'Terreno plano de 238 m² con frente a calle asfaltada. Cuenta con toma de agua, luz, drenaje y señal de fibra óptica. Zona residencial consolidada con vecinos de estrato medio-alto. A 500 metros del parque central del fraccionamiento. Uso de suelo habitacional. Se aceptan créditos bancarios e Infonavit.',
    features: [
      { icon: 'fa-ruler-combined', label: '238 m²' },
      { icon: 'fa-road', label: 'Frente a calle' },
      { icon: 'fa-bolt', label: 'Todos los servicios' }
    ],
    details: [
      { label: 'Superficie', value: '238 m²' },
      { label: 'Frente', value: '14 m' },
      { label: 'Fondo', value: '17 m' },
      { label: 'Uso de suelo', value: 'Habitacional' },
      { label: 'Topografía', value: 'Plano' },
      { label: 'Servicios', value: 'Completos' }
    ]
  },
  {
    id: 5, tipo: 'terreno', op: 'compra', precio: 4000000,
    badge: 'Inversión', badgeType: 'Terreno',
    title: 'Lote Residencial Premium',
    location: 'Mezcales, Nayarit',
    price: '$4,000,000 MXN',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    shortDesc: 'Gran terreno arbolado en zona de lujo con vista a las montañas. Ideal para desarrollar residencia o mini fraccionamiento privado.',
    fullDesc: 'Terreno de 794 m² en privada exclusiva de Mezcales con árboles maduros y vista a la Sierra Vallejo. Topografía ligeramente inclinada que permite diseño arquitectónico espectacular. Colindantes son residencias de lujo. Agua, luz y drenaje en la calle. Zona con la mayor plusvalía de toda la región Riviera Nayarit—Puerto Vallarta.',
    features: [
      { icon: 'fa-ruler-combined', label: '794 m²' },
      { icon: 'fa-tree', label: 'Arbolado' },
      { icon: 'fa-bolt', label: 'Servicios en calle' }
    ],
    details: [
      { label: 'Superficie', value: '794 m²' },
      { label: 'Frente', value: '28 m' },
      { label: 'Fondo', value: '28 m' },
      { label: 'Uso de suelo', value: 'Habitacional' },
      { label: 'Topografía', value: 'Semiplano' },
      { label: 'Servicios', value: 'En calle' }
    ]
  },
  {
    id: 6, tipo: 'depto', op: 'renta', precio: 12500,
    badge: 'En Renta', badgeType: 'Departamento',
    title: 'Depto. Vista Marina',
    location: 'Riviera Nayarit',
    price: '$12,500 MXN/mes',
    img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    shortDesc: 'Moderno departamento amueblado en piso 4 con balcón y vista parcial al mar. Edificio con alberca, gimnasio y seguridad 24/7.',
    fullDesc: 'Departamento completamente amueblado con muebles modernos de calidad. Cocina equipada con electrodomésticos de acero inoxidable, sala amplia con sofá seccional y smart TV, habitación principal con clóset walk-in y baño completo con tina. Balcón privado con vista al mar. Incluye 1 cajón de estacionamiento y bodega. Ideal para ejecutivos o pareja.',
    features: [
      { icon: 'fa-bed', label: '2 Recámaras' },
      { icon: 'fa-bath', label: '2 Baños' },
      { icon: 'fa-ruler-combined', label: '95 m²' },
      { icon: 'fa-building', label: 'Piso 4' }
    ],
    details: [
      { label: 'Área', value: '95 m²' },
      { label: 'Piso', value: '4° de 8' },
      { label: 'Amueblado', value: 'Sí, completo' },
      { label: 'Estacionamiento', value: '1 cajón' },
      { label: 'Amenidades', value: 'Alberca, gym' },
      { label: 'Disponibilidad', value: 'Inmediata' }
    ]
  }
];

const WA_NUMBER = '523221234567';

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── HERO SLIDER ──
const slides = document.querySelectorAll('.hero-slide');
let current = 0;
setInterval(() => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}, 5000);

// ── PROPERTY TABS FILTER (sección estática) ──
const tabBtns = document.querySelectorAll('.tab-btn');
const propertyCards = document.querySelectorAll('.property-card');

function applyFilter(filter) {
  tabBtns.forEach(b => b.classList.remove('active'));
  const matchingTab = document.querySelector(`.tab-btn[data-filter="${filter}"]`);
  if (matchingTab) matchingTab.classList.add('active');
  else document.querySelector('.tab-btn[data-filter="all"]').classList.add('active');
  propertyCards.forEach(card => {
    const show = filter === 'all' || card.dataset.category === filter;
    card.style.display = show ? '' : 'none';
    if (show) { card.style.opacity = '1'; card.style.animation = 'fadeInUp 0.4s ease both'; }
  });
}
tabBtns.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

// ── MODAL ──
const modal = document.getElementById('propModal');
const modalClose = document.getElementById('propModalClose');

function openModal(prop) {
  document.getElementById('modalImg').src = prop.img;
  document.getElementById('modalImg').alt = prop.title;
  document.getElementById('modalBadge').textContent = prop.badge;
  document.getElementById('modalType').textContent = prop.badgeType;
  document.getElementById('modalTitle').textContent = prop.title;
  document.querySelector('#modalLocation span').textContent = prop.location;
  document.getElementById('modalPrice').textContent = prop.price;
  document.getElementById('modalDesc').textContent = prop.fullDesc;

  document.getElementById('modalFeatures').innerHTML = prop.features
    .map(f => `<span><i class="fas ${f.icon}"></i> ${f.label}</span>`)
    .join('');

  document.getElementById('modalDetails').innerHTML = prop.details
    .map(d => `<div class="modal-detail-item"><span class="detail-label">${d.label}</span><span class="detail-value">${d.value}</span></div>`)
    .join('');

  const waMsg = encodeURIComponent(`Hola, me interesa la propiedad "${prop.title}" en ${prop.location} (${prop.price}). ¿Podrían darme más información?`);
  document.getElementById('modalWA').href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── RENDER RESULTADOS ──
function renderResults(list, tipoLabel) {
  const section = document.getElementById('resultados');
  const grid = document.getElementById('resultsGrid');
  const title = document.getElementById('resultsTitle');
  const count = document.getElementById('resultsCount');

  title.innerHTML = tipoLabel
    ? `${tipoLabel}s <span class="text-gold">Disponibles</span>`
    : `Propiedades <span class="text-gold">Disponibles</span>`;

  count.textContent = list.length > 0
    ? `${list.length} propiedad${list.length !== 1 ? 'es' : ''} encontrada${list.length !== 1 ? 's' : ''}`
    : 'Sin resultados para este filtro';

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">
        <i class="fas fa-search" style="font-size:2.5rem;color:var(--gold);opacity:.4;display:block;margin-bottom:1rem;"></i>
        <p style="margin-bottom:1.2rem;">No encontramos propiedades con esos criterios.</p>
        <a href="#contacto" class="btn btn-gold">Contáctanos y te ayudamos</a>
      </div>`;
  } else {
    grid.innerHTML = list.map(p => `
      <div class="result-card" data-id="${p.id}">
        <div class="result-img">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <span class="property-badge">${p.badge}</span>
          <span class="property-badge-type">${p.badgeType}</span>
        </div>
        <div class="result-body">
          <h3>${p.title}</h3>
          <p class="result-location"><i class="fas fa-map-marker-alt"></i> ${p.location}</p>
          <p class="result-description">${p.shortDesc}</p>
          <div class="result-features">
            ${p.features.map(f => `<span><i class="fas ${f.icon}"></i> ${f.label}</span>`).join('')}
          </div>
          <div class="result-footer">
            <span class="result-price">${p.price}</span>
            <span class="result-cta"><i class="fas fa-eye"></i> Ver detalle</span>
          </div>
        </div>
      </div>`).join('');

    grid.querySelectorAll('.result-card').forEach(card => {
      card.addEventListener('click', () => {
        const prop = PROPERTIES.find(p => p.id === Number(card.dataset.id));
        if (prop) openModal(prop);
      });
    });
  }

  section.style.display = 'block';
  section.style.animation = 'fadeInUp 0.5s ease both';
}

// ── SEARCH BAR ──
const searchBtn = document.getElementById('searchBtn');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const tipo = document.getElementById('searchTipo').value;
    const op   = document.getElementById('searchOp').value;
    const precioMax = Number(document.getElementById('searchPrecio').value) || Infinity;

    const tipoLabels = { casa: 'Casa', terreno: 'Terreno', depto: 'Departamento', comercial: 'Local Comercial' };

    let filtered = PROPERTIES.filter(p => {
      const matchTipo = !tipo || p.tipo === tipo;
      const matchOp   = !op   || p.op === op;
      const matchPrecio = p.precio <= precioMax;
      return matchTipo && matchOp && matchPrecio;
    });

    renderResults(filtered, tipoLabels[tipo] || '');

    // Feedback visual del botón
    searchBtn.innerHTML = '<i class="fas fa-check"></i> Mostrando resultados';
    searchBtn.style.background = 'var(--gold-dark)';
    setTimeout(() => {
      searchBtn.innerHTML = '<i class="fas fa-search"></i> Buscar';
      searchBtn.style.background = '';
    }, 2500);

    // Scroll suave a resultados
    const navH = navbar.offsetHeight;
    const top = document.getElementById('resultados').offsetTop - navH - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
}

// ── CERRAR RESULTADOS ──
document.getElementById('resultsClose').addEventListener('click', () => {
  const section = document.getElementById('resultados');
  section.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── CONTACT FORM ──
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-check"></i> ¡Mensaje Enviado!';
    btn.style.background = '#16a34a';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensaje';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.property-card, .plan-card, .review-card, .why-item, .project-card, .about-text, .about-images'
);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease both';
      entry.target.style.opacity = '1';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => { el.style.opacity = '0'; observer.observe(el); });

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      const inView = scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight;
      link.style.color = inView ? 'var(--gold)' : '';
    }
  });
});
