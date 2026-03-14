const products = [
	{
		id: 1,
		name: "Lalaku Pants M",
		category: "taglik",
		price: 95000,
		oldPrice: 110000,
		badge: "popular",
		badgeText: "Mashhur",
		rating: 4.9,
		reviews: 284,
		desc: "M o'lcham (6-11 kg). Yumshоq qatlam, 12 soatlik quruqlik. Ellik yo'nalishda cho'ziluvchi belbog'.",
		img: "/assets/images/lalaku.webp",
		icon: "",
		specs: [
			{ label: "O'lcham", val: "M (6-11 kg)" },
			{ label: "Miqdor", val: "44 dona" },
			{ label: "Quruqlik", val: "12 soat" },
			{ label: "Material", val: "Bambuk tolasi" },
		]
	},
	{
		id: 2,
		name: "Lalaku Pants L",
		category: "taglik",
		price: 105000,
		oldPrice: null,
		badge: "new",
		badgeText: "Yangi",
		rating: 4.8,
		reviews: 117,
		desc: "L o'lcham (9-14 kg). Premium qatlam, ikki tomonlama himoya. Nozik terili bolalar uchun ideal.",
		img: "/assets/images/",
		icon: "",
		specs: [
			{ label: "O'lcham", val: "L (9-14 kg)" },
			{ label: "Miqdor", val: "40 dona" },
			{ label: "Quruqlik", val: "12 soat" },
			{ label: "Material", val: "Bambuk tolasi" },
		]
	},
	{
		id: 3,
		name: "Lalaku Premium XL",
		category: "taglik",
		price: 115000,
		oldPrice: 130000,
		badge: "sale",
		badgeText: "−12%",
		rating: 4.9,
		reviews: 203,
		desc: "XL o'lcham (12-17 kg). Ultra-nozik, harakatlanuvchi bolalar uchun maxsus ishlab chiqilgan.",
		img: null,
		icon: "",
		specs: [
			{ label: "O'lcham", val: "XL (12-17 kg)" },
			{ label: "Miqdor", val: "36 dona" },
			{ label: "Quruqlik", val: "12 soat" },
			{ label: "Material", val: "Premium tola" },
		]
	},
	{
		id: 4,
		name: "Lalaku Newborn NB",
		category: "taglik",
		price: 85000,
		oldPrice: null,
		badge: null,
		badgeText: null,
		rating: 4.7,
		reviews: 89,
		desc: "NB (0-4 kg) yangi tug'ilgan chaqaloqlar uchun. Kindik qoldig'ini himoya qiluvchi maxsus kesilma.",
		img: null,
		icon: "",
		specs: [
			{ label: "O'lcham", val: "NB (0-4 kg)" },
			{ label: "Miqdor", val: "50 dona" },
			{ label: "Quruqlik", val: "10 soat" },
			{ label: "Xususiyat", val: "Kindik kesilmasi" },
		]
	},
	{
		id: 5,
		name: "Lalaku Soft Wipes 80",
		category: "salfetkalar",
		price: 18000,
		oldPrice: null,
		badge: "popular",
		badgeText: "Mashhur",
		rating: 4.9,
		reviews: 421,
		desc: "80 dona. Spirtgacha yuvish keraksiz. Aloe vera va chamomile ekstraktli. Terini yumshatadi.",
		img: null,
		icon: "",
		specs: [
			{ label: "Miqdor", val: "80 dona" },
			{ label: "Qatlam", val: "3 qatlam" },
			{ label: "Spirt", val: "Yo'q" },
			{ label: "Paraben", val: "Yo'q" },
		]
	},
	{
		id: 6,
		name: "Lalaku Travel Wipes 20",
		category: "salfetkalar",
		price: 7000,
		oldPrice: null,
		badge: null,
		badgeText: null,
		rating: 4.6,
		reviews: 156,
		desc: "20 dona. Sayohat uchun kompakt o'ram. Cho'ntakka sig'adi, doim qulay.",
		img: null,
		icon: "",
		specs: [
			{ label: "Miqdor", val: "20 dona" },
			{ label: "Format", val: "Kompakt" },
			{ label: "Spirt", val: "Yo'q" },
			{ label: "Xushbo'y", val: "Engil" },
		]
	},
	{
		id: 7,
		name: "Lalaku Diaper Cream",
		category: "krem",
		price: 45000,
		oldPrice: 52000,
		badge: "sale",
		badgeText: "−14%",
		rating: 4.8,
		reviews: 178,
		desc: "100ml. Qizarish va bezovtalanishga qarshi. Sink oksidi va shea butter asosida. Pediatr tasdiqlagan.",
		img: null,
		icon: "",
		specs: [
			{ label: "Hajm", val: "100 ml" },
			{ label: "Asosiy tarkib", val: "Zinc oxide" },
			{ label: "Hidpoezlik", val: "Hypoallergenic" },
			{ label: "Tasdiqlash", val: "Pediatr" },
		]
	},
	{
		id: 8,
		name: "Lalaku Baby Lotion",
		category: "krem",
		price: 38000,
		oldPrice: null,
		badge: "new",
		badgeText: "Yangi",
		rating: 4.7,
		reviews: 64,
		desc: "200ml. Yumshatuvchi tana losyoni. Mandarin ekstrakti va vitamin E. Cho'milishdan so'ng ideal.",
		img: null,
		icon: "",
		specs: [
			{ label: "Hajm", val: "200 ml" },
			{ label: "Aroma", val: "Mandarin" },
			{ label: "Vitamin", val: "E, B5" },
			{ label: "Yoshi", val: "0+" },
		]
	},
	{
		id: 9,
		name: "Lalaku Massage Oil",
		category: "krem",
		price: 32000,
		oldPrice: null,
		badge: null,
		badgeText: null,
		rating: 4.6,
		reviews: 92,
		desc: "100ml. Tabiiy moychechak va lavanda yog'i. Chaqaloqni tinchlantirishga yordam beradi.",
		img: null,
		icon: "",
		specs: [
			{ label: "Hajm", val: "100 ml" },
			{ label: "Aroma", val: "Lavanda" },
			{ label: "Tarkib", val: "100% tabiiy" },
			{ label: "Maqsad", val: "Massaj" },
		]
	},
	{
		id: 10,
		name: "Lalaku Wet Bag",
		category: "aksessuar",
		price: 65000,
		oldPrice: null,
		badge: null,
		badgeText: null,
		rating: 4.5,
		reviews: 47,
		desc: "Suv o'tkazmaydigan taglik sumkasi. 2 bo'lim, fermuarli. Mashinada yuviladi. 3 rangli dizayn.",
		img: null,
		icon: "",
		specs: [
			{ label: "Material", val: "PEVA + Nylon" },
			{ label: "Hajm", val: "30x35 sm" },
			{ label: "Bo'lim", val: "2 bo'lim" },
			{ label: "Yuviladi", val: "Mashinada" },
		]
	},
	{
		id: 11,
		name: "Lalaku Changing Mat",
		category: "aksessuar",
		price: 85000,
		oldPrice: 95000,
		badge: "sale",
		badgeText: "−11%",
		rating: 4.8,
		reviews: 138,
		desc: "Portativ almashtiruvchi mat. Yuvib ishlatiladi. Kompakt buklangan. Sayohat uchun ideal.",
		img: null,
		icon: "",
		specs: [
			{ label: "O'lcham", val: "50x70 sm" },
			{ label: "Material", val: "Oxford + Sponge" },
			{ label: "Suv o'tkazm.", val: "Ha" },
			{ label: "Buklanadi", val: "Ha" },
		]
	},
	{
		id: 12,
		name: "Lalaku Diaper Bag",
		category: "aksessuar",
		price: 195000,
		oldPrice: null,
		badge: "new",
		badgeText: "Yangi",
		rating: 4.9,
		reviews: 31,
		desc: "Premium ota-ona sumkasi. 18 bo'lim, USB zaryad porti, harorat saqlash qopchasi.",
		img: "/assets/images/lalaku.webp",
		icon: "",
		specs: [
			{ label: "Bo'lim", val: "18 ta" },
			{ label: "USB port", val: "Ha" },
			{ label: "Rangi", val: "4 xil" },
			{ label: "Kafolat", val: "1 yil" },
		]
	},
]

let cart = []
let wishlist = []
let currentFilter = 'all'
let currentSort = 'default'
let modalProduct = null
let modalQty = 1

const cursor = document.getElementById('cursor')
const follower = document.getElementById('cursor-follower')
let fx = 0, fy = 0, cx = 0, cy = 0

document.addEventListener('mousemove', e => {
	cx = e.clientX; cy = e.clientY
	cursor.style.left = cx + 'px'
	cursor.style.top = cy + 'px'
})

function animateFollower() {
	fx += (cx - fx) * 0.12
	fy += (cy - fy) * 0.12
	follower.style.left = fx + 'px'
	follower.style.top = fy + 'px'
	requestAnimationFrame(animateFollower)
}
animateFollower()

document.querySelectorAll('button, a, .product-card, .cat-card, .search-hint').forEach(el => {
	el.addEventListener('mouseenter', () => follower.classList.add('hover'))
	el.addEventListener('mouseleave', () => follower.classList.remove('hover'))
})

window.addEventListener('scroll', () => {
	document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50)
	revealOnScroll()
})

function revealOnScroll() {
	document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
		const rect = el.getBoundingClientRect()
		if (rect.top < window.innerHeight - 80) el.classList.add('visible')
	})
}
revealOnScroll()

function initCatalog() {
	updateCategoryCounts()
	renderProducts()
}

function updateCategoryCounts() {
	['taglik', 'salfetkalar', 'krem', 'aksessuar'].forEach(cat => {
		const count = products.filter(p => p.category === cat).length
		const el = document.getElementById(`cat-count-${cat}`)
		if (el) el.textContent = `${count} ta mahsulot`
	})
}

function getFilteredProducts() {
	let arr = currentFilter === 'all' ? [...products] : products.filter(p => p.category === currentFilter)
	switch (currentSort) {
		case 'price-asc': arr.sort((a, b) => a.price - b.price); break
		case 'price-desc': arr.sort((a, b) => b.price - a.price); break
		case 'name': arr.sort((a, b) => a.name.localeCompare(b.name)); break
		case 'popular': arr.sort((a, b) => b.reviews - a.reviews); break
	}
	return arr
}

function renderProducts() {
	const grid = document.getElementById('product-grid')
	const arr = getFilteredProducts()
	if (!arr.length) {
		grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--muted)">
      <i class="fas fa-box-open" style="font-size:3rem;opacity:0.3;display:block;margin-bottom:14px"></i>
      <p>Mahsulot topilmadi</p>
    </div>`
		return
	}
	grid.innerHTML = arr.map(p => {
		const inWish = wishlist.includes(p.id)
		const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '')
		return `
    <div class="product-card" id="product-${p.id}">
      <div class="product-img">
        ${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : `
          <div class="img-placeholder">
            <i style="font-size:3.5rem;display:block;margin-bottom:8px">${p.icon}</i>
            <span>Rasm qo'yiladi</span>
          </div>
        `}
        ${p.badge ? `<div class="product-badge ${p.badge}">${p.badgeText}</div>` : ''}
        <button class="product-wish ${inWish ? 'wished' : ''}" onclick="toggleWish(${p.id}, event)">
          <i class="fa${inWish ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${categoryName(p.category)}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-meta">
          <div class="product-rating">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}</span>
            <span class="rating-count">${p.rating} (${p.reviews})</span>
          </div>
          <div class="product-price">
            <span class="price-main">${p.price.toLocaleString()} UZS</span>
            ${p.oldPrice ? `<span class="price-old">${p.oldPrice.toLocaleString()}</span>` : ''}
          </div>
        </div>
        <div class="product-actions">
          <button class="add-cart-btn" onclick="addToCart(${p.id})" id="btn-${p.id}">
            <i class="fas fa-plus"></i> Savatchaga
          </button>
          <button class="quick-view-btn" onclick="openModal(${p.id})" title="Tez ko'rish">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
    </div>
    `
	}).join('')
}

function categoryName(cat) {
	return { taglik: 'Tagliklar', salfetkalar: 'Salfetkalar', krem: 'Kremlar', aksessuar: 'Aksessuarlar' }[cat] || cat
}

function filterProducts(cat) {
	currentFilter = cat
	document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'))
	const btns = document.querySelectorAll('.filter-btn')
	const labels = ['all', 'taglik', 'salfetkalar', 'krem', 'aksessuar']
	const idx = labels.indexOf(cat)
	if (idx !== -1 && btns[idx]) btns[idx].classList.add('active')
	renderProducts()
	document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function sortProducts(val) {
	currentSort = val
	renderProducts()
}

function toggleWish(id, e) {
	e.stopPropagation()
	if (wishlist.includes(id)) {
		wishlist = wishlist.filter(w => w !== id)
		showToast('Sevimlilardan olib tashlandi', 'info')
	} else {
		wishlist.push(id)
		showToast('Sevimlilaringizga qo\'shildi ', 'success')
	}
	renderProducts()
}

function addToCart(id, qty = 1) {
	const p = products.find(p => p.id === id)
	if (!p) return
	const existing = cart.find(c => c.id === id)
	if (existing) {
		existing.qty += qty
	} else {
		cart.push({ ...p, qty })
	}
	updateCartUI()
	showToast(`"${p.name}" savatchaga qo\'shildi`, 'success')
	const btn = document.getElementById(`btn-${id}`)
	if (btn) {
		btn.classList.add('added')
		btn.innerHTML = '<i class="fas fa-check"></i> Qo\'shildi'
		setTimeout(() => {
			btn.classList.remove('added')
			btn.innerHTML = '<i class="fas fa-plus"></i> Savatchaga'
		}, 1500)
	}
	const badge = document.getElementById('cart-count')
	badge.style.transform = 'scale(1.4)'
	setTimeout(() => badge.style.transform = '', 300)
}

function removeFromCart(id) {
	cart = cart.filter(c => c.id !== id)
	updateCartUI()
}

function changeQty(id, delta) {
	const item = cart.find(c => c.id === id)
	if (!item) return
	item.qty += delta
	if (item.qty <= 0) removeFromCart(id)
	else updateCartUI()
}

function updateCartUI() {
	const total = cart.reduce((s, c) => s + c.price * c.qty, 0)
	const count = cart.reduce((s, c) => s + c.qty, 0)

	document.getElementById('cart-count').textContent = count
	document.getElementById('cart-count-label').textContent = `${count} ta mahsulot`
	document.getElementById('cart-items-total').textContent = count
	document.getElementById('cart-sub-price').textContent = total.toLocaleString() + ' UZS'
	document.getElementById('cart-total').textContent = total.toLocaleString() + ' UZS'

	const body = document.getElementById('cart-body')
	if (!cart.length) {
		body.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-basket"></i>
        <h3>Savat bo'sh</h3>
        <p>Mahsulotlarni savatga qo'shing</p>
      </div>`
		return
	}
	body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        ${item.img ? `<img src="${item.img}" alt="${item.name}">` : `<div class="img-placeholder"><i style="font-size:1.8rem">${item.icon}</i></div>`}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-cat">${categoryName(item.category)}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">${(item.price * item.qty).toLocaleString()} UZS</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('')
}

function toggleCart() {
	const sidebar = document.getElementById('cart-sidebar')
	const overlay = document.getElementById('overlay')
	sidebar.classList.toggle('open')
	overlay.classList.toggle('active')
}

function closeAll() {
	document.getElementById('cart-sidebar').classList.remove('open')
	document.getElementById('search-overlay').classList.remove('active')
	document.getElementById('overlay').classList.remove('active')
}

function openModal(id) {
	const p = products.find(p => p.id === id)
	if (!p) return
	modalProduct = p
	modalQty = 1

	const imgEl = document.getElementById('modal-img-container')
	imgEl.innerHTML = p.img
		? `<img src="${p.img}" alt="${p.name}">`
		: `<div class="img-placeholder"><i style="font-size:5rem;display:block;margin-bottom:12px">${p.icon}</i><p style="font-size:0.85rem;color:rgba(26,17,24,0.3)">Rasm bu yerga qo'yiladi</p></div>`

	document.getElementById('modal-cat').textContent = categoryName(p.category)
	document.getElementById('modal-name').textContent = p.name
	document.getElementById('modal-price').innerHTML = `
    ${p.price.toLocaleString()} UZS
    ${p.oldPrice ? `<span class="old" style="margin-left:10px">${p.oldPrice.toLocaleString()} UZS</span>` : ''}
  `
	document.getElementById('modal-desc').textContent = p.desc
	document.getElementById('modal-qty').textContent = 1
	document.getElementById('modal-specs').innerHTML = (p.specs || []).map(s =>
		`<div class="spec-item"><div class="spec-label">${s.label}</div><div class="spec-val">${s.val}</div></div>`
	).join('')

	document.getElementById('modal-overlay').classList.add('active')
	document.body.style.overflow = 'hidden'
}

function closeModal() {
	document.getElementById('modal-overlay').classList.remove('active')
	document.body.style.overflow = ''
}

function closeModalOutside(e) {
	if (e.target.id === 'modal-overlay') closeModal()
}

function changeModalQty(d) {
	modalQty = Math.max(1, modalQty + d)
	document.getElementById('modal-qty').textContent = modalQty
}

function addFromModal() {
	if (!modalProduct) return
	addToCart(modalProduct.id, modalQty)
	closeModal()
}

function toggleSearch() {
	const overlay = document.getElementById('search-overlay')
	overlay.classList.toggle('active')
	if (overlay.classList.contains('active')) {
		setTimeout(() => document.getElementById('search-input').focus(), 300)
	}
}

function closeSearchOutside(e) {
	if (e.target.id === 'search-overlay') toggleSearch()
}

function applySearchHint(val) {
	document.getElementById('search-input').value = val
	liveSearch(val)
}

function liveSearch(query) {
	const container = document.getElementById('search-results-preview')
	const hintsEl = document.getElementById('search-hints')
	if (!query.trim()) {
		container.innerHTML = ''
		hintsEl.style.display = 'flex'
		return
	}
	hintsEl.style.display = 'none'
	const results = products.filter(p =>
		p.name.toLowerCase().includes(query.toLowerCase()) ||
		categoryName(p.category).toLowerCase().includes(query.toLowerCase())
	).slice(0, 5)

	if (!results.length) {
		container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:20px;font-size:0.88rem">Hech narsa topilmadi</p>`
		return
	}
	container.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="openSearchResult(${p.id})">
      <div class="search-result-img">${p.icon}</div>
      <div>
        <div class="search-result-name">${p.name}</div>
        <div class="search-result-price">${p.price.toLocaleString()} UZS</div>
      </div>
    </div>
  `).join('')
}

function openSearchResult(id) {
	toggleSearch()
	setTimeout(() => openModal(id), 400)
}

function openOrderModal() {
	if (!cart.length) { showToast('Savat bo\'sh!', 'error'); return }
	toggleCart()
	const summary = document.getElementById('order-summary-mini')
	const total = cart.reduce((s, c) => s + c.price * c.qty, 0)
	summary.innerHTML = cart.map(c =>
		`<div class="order-summary-row"><span>${c.name} × ${c.qty}</span><span>${(c.price * c.qty).toLocaleString()} UZS</span></div>`
	).join('') +
		`<div class="order-summary-row"><span>Jami</span><span>${total.toLocaleString()} UZS</span></div>`

	document.getElementById('order-form-section').style.display = 'block'
	document.getElementById('order-success-state').style.display = 'none'
	document.getElementById('order-modal-overlay').classList.add('active')
	document.body.style.overflow = 'hidden'
}

function closeOrderModal() {
	document.getElementById('order-modal-overlay').classList.remove('active')
	document.body.style.overflow = ''
}

function closeOrderOutside(e) {
	if (e.target.id === 'order-modal-overlay') closeOrderModal()
}

function submitOrder() {
	const name = document.getElementById('order-name').value.trim()
	const phone = document.getElementById('order-phone').value.trim()
	const address = document.getElementById('order-address').value.trim()
	if (!name) { showToast('Ismingizni kiriting', 'error'); return }
	if (!phone) { showToast('Telefon raqamingizni kiriting', 'error'); return }
	if (!address) { showToast('Manzilingizni kiriting', 'error'); return }

	// Simulate order submit
	const submitBtn = document.querySelector('.submit-order-btn')
	submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...'
	submitBtn.disabled = true

	setTimeout(() => {
		cart = []
		updateCartUI()
		document.getElementById('order-form-section').style.display = 'none'
		document.getElementById('order-success-state').style.display = 'block'
		submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Buyurtmani yuborish'
		submitBtn.disabled = false;
		['order-name', 'order-lastname', 'order-phone', 'order-address', 'order-note'].forEach(id => {
			document.getElementById(id).value = ''
		})
	}, 1400)
}

function showToast(msg, type = 'info') {
	const container = document.getElementById('toast-container')
	const toast = document.createElement('div')
	toast.className = `toast ${type}`
	const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'
	toast.innerHTML = `<i class="fas ${icon}"></i> ${msg}`
	container.appendChild(toast)
	setTimeout(() => {
		toast.style.opacity = '0'
		toast.style.transform = 'translateY(10px)'
		toast.style.transition = '0.3s'
		setTimeout(() => toast.remove(), 300)
	}, 2800)
}

function subscribeNewsletter() {
	const email = document.getElementById('newsletter-email').value.trim()
	if (!email || !email.includes('@')) {
		showToast('To\'g\'ri email kiriting', 'error')
		return
	}
	document.getElementById('newsletter-email').value = ''
	showToast('Muvaffaqiyatli obuna bo\'ldingiz! ', 'success')
}

function toggleMobileMenu() {
	const links = document.querySelector('.nav-links')
	links.style.display = links.style.display === 'flex' ? 'none' : 'flex'
	links.style.flexDirection = 'column'
	links.style.position = 'fixed'
	links.style.top = '80px'
	links.style.left = '0'
	links.style.right = '0'
	links.style.background = 'white'
	links.style.padding = '20px 5%'
	links.style.borderBottom = '1px solid var(--border)'
	links.style.zIndex = '900'
	links.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)'
}

function scrollToCatalog() {
	document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })
}

document.addEventListener('keydown', e => {
	if (e.key === 'Escape') {
		closeModal()
		closeOrderModal()
		if (document.getElementById('search-overlay').classList.contains('active')) toggleSearch()
	}
})

initCatalog()
// Kodning eng oxirgi qismi
function checkStatus() {
	const errorPage = document.getElementById('internet-error-page')

	// Agar element sahifada bo'lsa, keyin ishlatamiz
	if (errorPage) {
		if (navigator.onLine) {
			errorPage.style.display = 'none'
		} else {
			errorPage.style.display = 'flex'
		}
	} else {
		console.warn("Xatolik: 'internet-error-page' ID li element topilmadi!")
	}
}

// Hodisalarni kuzatish
window.addEventListener('online', checkStatus)
window.addEventListener('offline', checkStatus)

// Sahifa to'liq yuklangandan keyin tekshirish
window.addEventListener('load', checkStatus)