// Databases
const GAMES_DB = [
    {
        id: 'mlbb',
        name: 'Mobile Legends: Bang Bang',
        publisher: 'Moonton',
        category: 'mobile',
        badge: 'Popular',
        banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'user_id', label: 'User ID', placeholder: 'Masukkan User ID', type: 'text' },
            { id: 'zone_id', label: 'Zone ID', placeholder: 'Masukkan Zone ID', type: 'text' }
        ],
        packages: [
            { id: 'ml_86', name: '86 Diamonds', price: 22000, bonus: '+ 9 Bonus' },
            { id: 'ml_172', name: '172 Diamonds', price: 43500, bonus: '+ 19 Bonus' },
            { id: 'ml_257', name: '257 Diamonds', price: 65000, bonus: '+ 30 Bonus' },
            { id: 'ml_706', name: '706 Diamonds', price: 175000, bonus: '+ 86 Bonus' },
            { id: 'ml_pass', name: 'Weekly Diamond Pass', price: 29000, badge: 'Rekomendasi' }
        ]
    },
    {
        id: 'genshin',
        name: 'Genshin Impact',
        publisher: 'COGNOSPHERE',
        category: 'mobile',
        badge: 'Bonus Crystals',
        banner: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'uid', label: 'UID', placeholder: 'Masukkan UID', type: 'text' },
            { 
                id: 'server', 
                label: 'Server', 
                type: 'select', 
                options: ['Asia', 'America', 'Europe', 'TW/HK/MO'] 
            }
        ],
        packages: [
            { id: 'gi_60', name: '60 Genesis Crystals', price: 16000 },
            { id: 'gi_300', name: '300 Genesis Crystals', price: 79000, bonus: '+ 30 Bonus' },
            { id: 'gi_980', name: '980 Genesis Crystals', price: 249000, bonus: '+ 110 Bonus' },
            { id: 'gi_1980', name: '1980 Genesis Crystals', price: 479000, bonus: '+ 260 Bonus' },
            { id: 'gi_welkin', name: 'Blessing of the Welkin Moon', price: 79000, badge: 'Best Value' }
        ]
    },
    {
        id: 'freefire',
        name: 'Garena Free Fire',
        publisher: 'Garena',
        category: 'mobile',
        badge: 'Flash Sale',
        banner: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'player_id', label: 'Player ID (UID)', placeholder: 'Contoh: 12345678', type: 'text' }
        ],
        packages: [
            { id: 'ff_50', name: '50 Diamonds', price: 8000 },
            { id: 'ff_70', name: '70 Diamonds', price: 10000, bonus: '+ 5 Bonus' },
            { id: 'ff_140', name: '140 Diamonds', price: 20000, bonus: '+ 12 Bonus' },
            { id: 'ff_355', name: '355 Diamonds', price: 50000, bonus: '+ 35 Bonus' },
            { id: 'ff_720', name: '720 Diamonds', price: 100000, bonus: '+ 80 Bonus' }
        ]
    },
    {
        id: 'pubg',
        name: 'PUBG Mobile',
        publisher: 'Tencent Games',
        category: 'mobile',
        badge: '',
        banner: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'character_id', label: 'Character ID', placeholder: 'Masukkan Character ID', type: 'text' }
        ],
        packages: [
            { id: 'pubg_60', name: '60 Unknown Cash', price: 14000 },
            { id: 'pubg_325', name: '325 Unknown Cash', price: 70000 },
            { id: 'pubg_660', name: '660 Unknown Cash', price: 140000 },
            { id: 'pubg_1800', name: '1800 Unknown Cash', price: 350000 }
        ]
    },
    {
        id: 'valorant',
        name: 'Valorant',
        publisher: 'Riot Games',
        category: 'pc',
        badge: 'Fast',
        banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'riot_id', label: 'Riot ID', placeholder: 'Username#TAG', type: 'text' }
        ],
        packages: [
            { id: 'val_375', name: '375 Valorant Points', price: 45000 },
            { id: 'val_750', name: '750 Valorant Points', price: 89000 },
            { id: 'val_1650', name: '1650 Valorant Points', price: 179000 },
            { id: 'val_2850', name: '2850 Valorant Points', price: 299000 }
        ]
    },
    {
        id: 'roblox',
        name: 'Roblox (Robux)',
        publisher: 'Roblox Corporation',
        category: 'pc',
        badge: '',
        banner: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'roblox_user', label: 'Roblox Username', placeholder: 'Masukkan Username Roblox', type: 'text' }
        ],
        packages: [
            { id: 'rbx_400', name: '400 Robux', price: 79000 },
            { id: 'rbx_800', name: '800 Robux', price: 149000 },
            { id: 'rbx_1700', name: '1700 Robux', price: 299000 }
        ]
    },
    {
        id: 'steam',
        name: 'Steam Wallet IDR',
        publisher: 'Valve',
        category: 'voucher',
        badge: '',
        banner: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=1280&auto=format&fit=crop',
        icon: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=256&auto=format&fit=crop',
        fields: [
            { id: 'email_voucher', label: 'Email Penerima', placeholder: 'Email untuk mengirim kode voucher', type: 'email' }
        ],
        packages: [
            { id: 'steam_45', name: 'Steam Wallet Code Rp 45.000', price: 53000 },
            { id: 'steam_90', name: 'Steam Wallet Code Rp 90.000', price: 104000 },
            { id: 'steam_250', name: 'Steam Wallet Code Rp 250.000', price: 285000 }
        ]
    }
];

const PAYMENTS_DB = {
    ewallet: [
        { id: 'qris', name: 'QRIS', logo: 'QRIS', feePercent: 0.7, feeFlat: 0 },
        { id: 'shopeepay', name: 'ShopeePay', logo: 'SPay', feePercent: 1.0, feeFlat: 0 },
        { id: 'dana', name: 'DANA', logo: 'DANA', feePercent: 1.0, feeFlat: 0 },
        { id: 'ovo', name: 'OVO', logo: 'OVO', feePercent: 1.0, feeFlat: 0 }
    ],
    va: [
        { id: 'vabca', name: 'BCA Virtual Account', logo: 'BCA', feePercent: 0, feeFlat: 2000 },
        { id: 'vamandiri', name: 'Mandiri Virtual Account', logo: 'Mandiri', feePercent: 0, feeFlat: 2000 },
        { id: 'vabni', name: 'BNI Virtual Account', logo: 'BNI', feePercent: 0, feeFlat: 2000 },
        { id: 'vabri', name: 'BRI Virtual Account', logo: 'BRI', feePercent: 0, feeFlat: 2000 }
    ]
};

// Global App States
let currentActiveGame = null;
let currentSelectedPackage = null;
let currentSelectedPayment = null;
let appliedPromoCode = null;
let discountValue = 0;
let userSession = JSON.parse(localStorage.getItem('veloce_user')) || null;
let activeCountdownInterval = null;
let activeInvoice = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeroCarousel();
    renderGameGrid();
    initEventListeners();
    updateUserUI();
});

// Theme Toggle Management
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const sunIcon = themeBtn.querySelector('.sun-icon');
    const moonIcon = themeBtn.querySelector('.moon-icon');
    
    let theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateIcons(theme);

    themeBtn.addEventListener('click', () => {
        theme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateIcons(theme);
        showToast('Tema berhasil diubah!', 'success');
    });

    function updateIcons(currentTheme) {
        if (currentTheme === 'dark') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }
}

// Hero Promo Slide Carousel
function initHeroCarousel() {
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('carousel-next');
    const prevBtn = document.getElementById('carousel-prev');
    const dotsNav = document.getElementById('carousel-dots');
    
    let currentIndex = 0;
    let slideInterval = setInterval(nextSlide, 5000);

    function updateSlidePosition() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        // Update dots
        Array.from(dotsNav.children).forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlidePosition();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlidePosition();
    }

    nextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        nextSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });

    prevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        prevSlide();
        slideInterval = setInterval(nextSlide, 5000);
    });

    // Dots clicks
    dotsNav.addEventListener('click', e => {
        const dot = e.target.closest('.carousel-dot');
        if (!dot) return;
        clearInterval(slideInterval);
        currentIndex = parseInt(dot.getAttribute('data-slide'));
        updateSlidePosition();
        slideInterval = setInterval(nextSlide, 5000);
    });
}

// Render game lists grid
function renderGameGrid(filterCategory = 'all', searchQuery = '') {
    const container = document.getElementById('game-cards-container');
    container.innerHTML = '';
    
    const filteredGames = GAMES_DB.filter(game => {
        const matchesCategory = filterCategory === 'all' || game.category === filterCategory;
        const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              game.publisher.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredGames.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary); font-weight: 600;">Game tidak ditemukan. Coba pencarian lain!</div>`;
        return;
    }

    filteredGames.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card glass-panel';
        card.setAttribute('data-id', game.id);
        
        const badgeHTML = game.badge ? `<span class="game-badge">${game.badge}</span>` : '';
        
        card.innerHTML = `
            ${badgeHTML}
            <div class="game-img-wrapper">
                <img src="${game.icon}" alt="${game.name}" class="game-img" loading="lazy">
            </div>
            <h3 class="game-name">${game.name}</h3>
            <span class="game-publisher">${game.publisher}</span>
        `;

        card.addEventListener('click', () => {
            loadCheckoutView(game.id);
        });

        container.appendChild(card);
    });
}

// Load dynamic detailed checkout screen
function loadCheckoutView(gameId) {
    const game = GAMES_DB.find(g => g.id === gameId);
    if (!game) return;

    currentActiveGame = game;
    currentSelectedPackage = null;
    currentSelectedPayment = null;
    appliedPromoCode = null;
    discountValue = 0;
    
    // Clear promo outputs
    document.getElementById('promo-input').value = '';
    const statusText = document.getElementById('promo-status');
    statusText.style.display = 'none';

    // Render Left Game details Profile card
    const profileContainer = document.getElementById('checkout-game-profile');
    profileContainer.innerHTML = `
        <div class="game-banner-lg">
            <img src="${game.banner}" alt="${game.name}">
        </div>
        <h3 class="checkout-game-title">${game.name}</h3>
        <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 16px;">Oleh ${game.publisher}</p>
        <div class="checkout-game-meta">
            <span class="checkout-meta-badge">${game.category.toUpperCase()}</span>
            <span class="checkout-meta-badge">Proses Instan</span>
            <span class="checkout-meta-badge">Layanan 24 Jam</span>
        </div>
        <div class="game-instructions-box">
            <h4>Petunjuk Pengisian:</h4>
            <ol>
                <li>Masukkan Informasi data ID Game Anda dengan benar.</li>
                <li>Pilih jumlah koin/diamonds nominal game yang ingin Anda beli.</li>
                <li>Pilih jenis metode pembayaran dan masukkan kode promo jika ada.</li>
                <li>Klik tombol <b>Bayar Sekarang</b> untuk menyelesaikan proses invoice.</li>
            </ol>
        </div>
    `;

    // Render Step 1 inputs
    const fieldsContainer = document.getElementById('fields-container');
    fieldsContainer.innerHTML = '';
    game.fields.forEach(field => {
        const grp = document.createElement('div');
        grp.className = 'form-group';
        
        if (field.type === 'select') {
            let optionsHTML = field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
            grp.innerHTML = `
                <label for="field-${field.id}">${field.label}</label>
                <select id="field-${field.id}" class="input-style">
                    ${optionsHTML}
                </select>
            `;
        } else {
            grp.innerHTML = `
                <label for="field-${field.id}">${field.label}</label>
                <input type="${field.type}" id="field-${field.id}" class="input-style" placeholder="${field.placeholder}" required>
            `;
        }
        fieldsContainer.appendChild(grp);
    });

    // Render Step 2 Packages Bento Grid
    const packagesGrid = document.getElementById('packages-grid');
    packagesGrid.innerHTML = '';
    game.packages.forEach(pkg => {
        const pkgCard = document.createElement('div');
        pkgCard.className = 'package-card';
        pkgCard.setAttribute('data-id', pkg.id);
        
        const badgeHTML = pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : '';
        const bonusHTML = pkg.bonus ? `<span style="font-size: 0.8rem; color: var(--success-dark); font-weight: 700; margin-left: auto;">${pkg.bonus}</span>` : '';

        pkgCard.innerHTML = `
            ${badgeHTML}
            <div class="package-val">
                <span class="package-val-icon">💎</span>
                <span>${pkg.name.split(' ')[0]}</span>
            </div>
            <div class="package-title">${pkg.name.substring(pkg.name.indexOf(' ') + 1)}</div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 4px;">
                <span class="package-price">${formatRupiah(pkg.price)}</span>
                ${bonusHTML}
            </div>
        `;

        pkgCard.addEventListener('click', () => {
            // Toggle active classes
            document.querySelectorAll('.package-card').forEach(c => c.classList.remove('active'));
            pkgCard.classList.add('active');
            currentSelectedPackage = pkg;
            calculateFinalPrice();
        });

        packagesGrid.appendChild(pkgCard);
    });

    // Render Step 3 Payment methods list
    renderPaymentGrid();

    // Toggle Screen views
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('checkout-view').style.display = 'block';
    window.scrollTo(0, 0);
}

// Render dynamic checkout payment option boxes
function renderPaymentGrid() {
    const ewalletGrid = document.getElementById('ewallet-grid');
    const vaGrid = document.getElementById('va-grid');
    
    ewalletGrid.innerHTML = '';
    vaGrid.innerHTML = '';

    // Ewallet rendering
    PAYMENTS_DB.ewallet.forEach(pay => {
        const card = createPaymentCard(pay);
        ewalletGrid.appendChild(card);
    });

    // VA rendering
    PAYMENTS_DB.va.forEach(pay => {
        const card = createPaymentCard(pay);
        vaGrid.appendChild(card);
    });
}

function createPaymentCard(payment) {
    const card = document.createElement('div');
    card.className = 'payment-card';
    card.setAttribute('data-id', payment.id);

    // Calculate initial price projection
    let priceLabel = 'Pilih nominal';
    let feeLabel = '';
    
    if (currentSelectedPackage) {
        const pricing = getPaymentCalculation(currentSelectedPackage.price, payment);
        priceLabel = formatRupiah(pricing.total);
        feeLabel = `Biaya: ${payment.feeFlat > 0 ? formatRupiah(payment.feeFlat) : payment.feePercent + '%'}`;
    }

    card.innerHTML = `
        <div class="payment-meta">
            <div class="payment-logo-wrap">
                <span style="font-weight: 800; font-size: 0.8rem; color: var(--text-secondary);">${payment.logo}</span>
            </div>
            <span class="payment-name">${payment.name}</span>
        </div>
        <div class="payment-price-group">
            <div class="payment-price">${priceLabel}</div>
            <div class="payment-fee">${feeLabel}</div>
        </div>
    `;

    card.addEventListener('click', () => {
        if (!currentSelectedPackage) {
            showToast('Silakan pilih nominal topup terlebih dahulu!', 'error');
            return;
        }
        document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentSelectedPayment = payment;
        calculateFinalPrice();
    });

    return card;
}

// Pricing total math logic
function getPaymentCalculation(basePrice, payment) {
    let fee = 0;
    if (payment.feePercent > 0) {
        fee = Math.round(basePrice * (payment.feePercent / 100));
    } else if (payment.feeFlat > 0) {
        fee = payment.feeFlat;
    }
    
    let total = basePrice + fee;
    let finalTotal = total - discountValue;
    if (finalTotal < 0) finalTotal = 0;
    
    return { fee, total, finalTotal };
}

function calculateFinalPrice() {
    if (!currentSelectedPackage) return;
    
    // Update all payments cards pricing preview labels
    document.querySelectorAll('.payment-card').forEach(card => {
        const payId = card.getAttribute('data-id');
        let payment = PAYMENTS_DB.ewallet.find(p => p.id === payId) || PAYMENTS_DB.va.find(p => p.id === payId);
        if (payment) {
            const pricing = getPaymentCalculation(currentSelectedPackage.price, payment);
            card.querySelector('.payment-price').innerText = formatRupiah(pricing.total);
            card.querySelector('.payment-fee').innerText = `Biaya: ${payment.feeFlat > 0 ? formatRupiah(payment.feeFlat) : payment.feePercent + '%'}`;
        }
    });

    // Update bottom checkout actions bar
    const finalPriceContainer = document.getElementById('checkout-total-price');
    if (currentSelectedPayment) {
        const pricing = getPaymentCalculation(currentSelectedPackage.price, currentSelectedPayment);
        if (discountValue > 0) {
            finalPriceContainer.innerHTML = `
                <span style="font-size: 0.95rem; text-decoration: line-through; color: var(--text-muted); font-weight: 500; margin-right: 8px;">${formatRupiah(pricing.total)}</span>
                <span>${formatRupiah(pricing.finalTotal)}</span>
            `;
        } else {
            finalPriceContainer.innerText = formatRupiah(pricing.finalTotal);
        }
    } else {
        if (discountValue > 0) {
            const tempTotal = currentSelectedPackage.price - discountValue;
            finalPriceContainer.innerHTML = `
                <span style="font-size: 0.95rem; text-decoration: line-through; color: var(--text-muted); font-weight: 500; margin-right: 8px;">${formatRupiah(currentSelectedPackage.price)}</span>
                <span>${formatRupiah(tempTotal < 0 ? 0 : tempTotal)}</span>
            `;
        } else {
            finalPriceContainer.innerText = formatRupiah(currentSelectedPackage.price);
        }
    }
}

// Promo code verification
function applyPromoCode() {
    const codeInput = document.getElementById('promo-input');
    const code = codeInput.value.trim().toUpperCase();
    const statusText = document.getElementById('promo-status');

    if (!currentSelectedPackage) {
        showToast('Pilih nominal paket terlebih dahulu sebelum menerapkan promo!', 'error');
        return;
    }

    if (!code) {
        showToast('Masukkan kode promo terlebih dahulu!', 'error');
        return;
    }

    statusText.style.display = 'block';
    
    // Promo 1: VELOCE30 (Diskon Rp 15.000)
    if (code === 'VELOCE30') {
        if (currentSelectedPackage.price < 20000) {
            statusText.innerText = 'Gagal: Minimum pembelian Rp 20.000 untuk promo ini.';
            statusText.style.color = 'var(--accent-dark)';
            return;
        }
        appliedPromoCode = 'VELOCE30';
        discountValue = 15000;
        statusText.innerText = 'Promo Berhasil: Diskon potongan Rp 15.000 diterapkan!';
        statusText.style.color = 'var(--success-dark)';
        showToast('Promo berhasil diterapkan!', 'success');
        
    // Promo 2: MLBBWEEKEND (Diskon 10% khusus MLBB)
    } else if (code === 'MLBBWEEKEND') {
        if (currentActiveGame.id !== 'mlbb') {
            statusText.innerText = 'Gagal: Kode promo khusus game Mobile Legends!';
            statusText.style.color = 'var(--accent-dark)';
            return;
        }
        appliedPromoCode = 'MLBBWEEKEND';
        discountValue = Math.min(Math.round(currentSelectedPackage.price * 0.1), 30000);
        statusText.innerText = `Promo Berhasil: Diskon 10% (Potongan ${formatRupiah(discountValue)}) diterapkan!`;
        statusText.style.color = 'var(--success-dark)';
        showToast('Promo MLBB diterapkan!', 'success');

    } else {
        statusText.innerText = 'Gagal: Kode promo tidak valid atau telah kadaluarsa.';
        statusText.style.color = 'var(--accent-dark)';
        discountValue = 0;
        appliedPromoCode = null;
    }

    calculateFinalPrice();
}

// Global Nav navigation scrolling / tab triggers
function initEventListeners() {
    // Navigation link handling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            const target = link.getAttribute('data-target');
            if (target === 'home' || target === 'games' || target === 'promos') {
                e.preventDefault();
                // Return to home page if in checkout view
                document.getElementById('checkout-view').style.display = 'none';
                document.getElementById('home-view').style.display = 'block';
                
                // Active class mapping
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Smooth scroll mapping
                if (target === 'games') {
                    scrollToSection('games-section');
                } else if (target === 'promos') {
                    scrollToSection('promos-section');
                } else {
                    window.scrollTo(0, 0);
                }
            }
        });
    });

    // Back to home button
    document.getElementById('btn-back-home').addEventListener('click', () => {
        document.getElementById('checkout-view').style.display = 'none';
        document.getElementById('home-view').style.display = 'block';
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector('[data-target="home"]').classList.add('active');
        window.scrollTo(0, 0);
    });

    // Categories filter click triggers
    const filterBtns = document.querySelectorAll('#category-filter .tab-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            const searchVal = document.getElementById('game-search').value;
            renderGameGrid(category, searchVal);
        });
    });

    // Search bar keyup trigger
    document.getElementById('game-search').addEventListener('input', (e) => {
        const activeCategory = document.querySelector('#category-filter .tab-btn.active').getAttribute('data-category');
        renderGameGrid(activeCategory, e.target.value);
    });

    // Apply Promo Button click
    document.getElementById('btn-apply-promo').addEventListener('click', applyPromoCode);

    // Auth Trigger Modals
    const authModal = document.getElementById('auth-modal');
    const loginTrigger = document.getElementById('btn-login-trigger');
    const closeAuth = document.getElementById('btn-close-auth');
    
    loginTrigger.addEventListener('click', () => {
        authModal.classList.add('active');
    });

    closeAuth.addEventListener('click', () => {
        authModal.classList.remove('active');
    });

    // Switch tabs on auth modal (Login vs Register)
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const targetId = tab.getAttribute('data-target');
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Form submission mock callbacks
    document.getElementById('form-login').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const username = email.split('@')[0];
        
        userSession = { username: username, email: email, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop' };
        localStorage.setItem('veloce_user', JSON.stringify(userSession));
        updateUserUI();
        
        authModal.classList.remove('active');
        showToast(`Selamat datang kembali, ${username}!`, 'success');
    });

    document.getElementById('form-register').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        
        userSession = { username: name, email: email, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop' };
        localStorage.setItem('veloce_user', JSON.stringify(userSession));
        updateUserUI();
        
        authModal.classList.remove('active');
        showToast('Pendaftaran akun berhasil!', 'success');
    });

    // Profile Widget dropdown logout simulation
    const profileWidget = document.getElementById('user-profile-widget');
    profileWidget.addEventListener('click', () => {
        if (confirm('Apakah Anda ingin keluar dari akun?')) {
            userSession = null;
            localStorage.removeItem('veloce_user');
            updateUserUI();
            showToast('Anda telah keluar dari akun.', 'success');
        }
    });

    // Transaction search triggers
    const navTrx = document.getElementById('nav-check-trx');
    const trxModal = document.getElementById('trx-check-modal');
    const closeTrx = document.getElementById('btn-close-trx-check');
    const findTrxBtn = document.getElementById('btn-find-trx');

    navTrx.addEventListener('click', (e) => {
        e.preventDefault();
        trxModal.classList.add('active');
    });

    closeTrx.addEventListener('click', () => {
        trxModal.classList.remove('active');
    });

    findTrxBtn.addEventListener('click', () => {
        const trxIdInput = document.getElementById('trx-id-input').value.trim();
        if (!trxIdInput) {
            showToast('Harap isi ID Transaksi terlebih dahulu!', 'error');
            return;
        }
        
        // Find in localStorage
        const orderData = JSON.parse(localStorage.getItem(trxIdInput));
        if (orderData) {
            trxModal.classList.remove('active');
            displayInvoiceWindow(orderData);
        } else {
            showToast('ID Transaksi tidak ditemukan atau kadaluarsa!', 'error');
        }
    });

    // Submit order Checkout trigger
    document.getElementById('btn-submit-order').addEventListener('click', handleOrderSubmission);

    // Mock Pay Simulator button click
    document.getElementById('btn-simulate-pay').addEventListener('click', simulateSuccessfulPayment);

    // Close payment ticket trigger
    document.getElementById('btn-close-payment-window').addEventListener('click', () => {
        document.getElementById('payment-window-modal').classList.remove('active');
        if (activeCountdownInterval) {
            clearInterval(activeCountdownInterval);
        }
    });

    // Mobile Hamburger Toggle
    const hamburger = document.getElementById('hamburger-menu');
    const navbar = document.getElementById('navbar');
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Morph hamburger lines
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Header scroll background transitions
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// User state UI updating in navigation bar
function updateUserUI() {
    const loginBtn = document.getElementById('btn-login-trigger');
    const profileWidget = document.getElementById('user-profile-widget');
    
    if (userSession) {
        loginBtn.style.display = 'none';
        profileWidget.style.display = 'flex';
        document.getElementById('widget-username').innerText = userSession.username;
        document.getElementById('widget-avatar').src = userSession.avatar;
    } else {
        loginBtn.style.display = 'flex';
        profileWidget.style.display = 'none';
    }
}

// Submit payment order
function handleOrderSubmission() {
    if (!currentActiveGame) return;

    // Validate account credentials step 1
    let credentials = {};
    let isFieldsValid = true;
    
    currentActiveGame.fields.forEach(field => {
        const inputNode = document.getElementById(`field-${field.id}`);
        if (!inputNode.value.trim()) {
            isFieldsValid = false;
        } else {
            credentials[field.id] = inputNode.value.trim();
        }
    });

    if (!isFieldsValid) {
        showToast('Silakan isi seluruh informasi data akun Anda!', 'error');
        return;
    }

    // Validate package selection step 2
    if (!currentSelectedPackage) {
        showToast('Silakan pilih nominal produk topup!', 'error');
        return;
    }

    // Validate payment method step 3
    if (!currentSelectedPayment) {
        showToast('Silakan tentukan jenis metode pembayaran!', 'error');
        return;
    }

    // Generate unique mock transaction ID
    const randomSuffix = Math.floor(1000000 + Math.random() * 9000000);
    const orderId = `VP-${randomSuffix}`;

    // Compute pricing details
    const calculation = getPaymentCalculation(currentSelectedPackage.price, currentSelectedPayment);

    // Build Account details label string
    let accountInfoLabel = credentials.user_id || credentials.uid || credentials.player_id || credentials.character_id || credentials.riot_id || credentials.roblox_user || credentials.email_voucher;
    if (credentials.zone_id) accountInfoLabel += ` (${credentials.zone_id})`;
    if (credentials.server) accountInfoLabel += ` - Server: ${credentials.server}`;

    // Build invoice record object
    const orderObj = {
        trxId: orderId,
        gameId: currentActiveGame.id,
        gameName: currentActiveGame.name,
        accountId: accountInfoLabel,
        packageName: currentSelectedPackage.name,
        paymentId: currentSelectedPayment.id,
        paymentName: currentSelectedPayment.name,
        priceBase: currentSelectedPackage.price,
        priceFee: calculation.fee,
        priceTotal: calculation.finalTotal,
        discountApplied: discountValue,
        promoCodeUsed: appliedPromoCode,
        status: 'PENDING',
        createdAt: new Date().toISOString()
    };

    // Save in localStorage database
    localStorage.setItem(orderId, JSON.stringify(orderObj));

    // Open Payment Details Invoice window
    displayInvoiceWindow(orderObj);
}

// Display billing window ticket modal
function displayInvoiceWindow(order) {
    activeInvoice = order;
    
    document.getElementById('ticket-trx-id').innerText = order.trxId;
    document.getElementById('ticket-game-name').innerText = order.gameName;
    document.getElementById('ticket-account-id').innerText = order.accountId;
    document.getElementById('ticket-item-val').innerText = order.packageName;
    document.getElementById('ticket-payment-method').innerText = order.paymentName;
    document.getElementById('ticket-total-price').innerText = formatRupiah(order.priceTotal);

    const statusBadge = document.getElementById('ticket-status-badge');
    const statusText = document.getElementById('ticket-status-text');
    const paySimBtn = document.getElementById('btn-simulate-pay');
    const timerWrapper = document.getElementById('payment-timer-wrapper');

    // Update UI based on transaction payment statuses
    if (order.status === 'SUCCESS') {
        statusBadge.className = 'ticket-status success';
        statusText.innerText = 'Pembayaran Sukses';
        paySimBtn.style.display = 'none';
        timerWrapper.style.display = 'none';
    } else {
        statusBadge.className = 'ticket-status pending';
        statusText.innerText = 'Menunggu Pembayaran';
        paySimBtn.style.display = 'block';
        timerWrapper.style.display = 'flex';
        startCountdownTimer(1800); // 30 minutes countdown timer
    }

    // Render payment specific instruction contents
    const instrArea = document.getElementById('payment-instructions-area');
    instrArea.innerHTML = '';

    if (PAYMENTS_DB.ewallet.some(e => e.id === order.paymentId)) {
        // QRIS/E-Wallet Layout: QR code image representation
        instrArea.innerHTML = `
            <span style="font-size: 0.85rem; font-weight: 600; text-align: center; color: var(--text-secondary);">Silakan Scan QRIS berikut untuk melakukan pembayaran otomatis</span>
            <!-- Generates custom sample visual QR using public QR generator api -->
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=VP_MOCK_PAYMENT_${order.trxId}" alt="MOCK QRIS CODE" class="qris-code-img">
            <span style="font-size: 0.75rem; color: var(--text-muted); text-align: center;">Mendukung seluruh e-wallet: GoPay, DANA, OVO, ShopeePay, LinkAja</span>
        `;
    } else {
        // Bank virtual account instructions: VA Codes
        const mockVaNum = `8508${Math.floor(1000000000 + Math.random() * 9000000000)}`;
        instrArea.innerHTML = `
            <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary);">Transfer Pembayaran ke Rekening Virtual Account berikut</span>
            <div class="payment-code-container">
                <span class="payment-code-text" id="va-code-string">${mockVaNum}</span>
                <span class="btn-copy" onclick="copyTextToClipboard('${mockVaNum}')">SALIN</span>
            </div>
            <ul style="font-size: 0.75rem; color: var(--text-secondary); width: 100%; padding-left: 16px; display: flex; flex-direction: column; gap: 4px;">
                <li>Gunakan ATM, m-banking, atau internet banking pilihan Anda.</li>
                <li>Pilih transfer ke Virtual Account Bank pengirim.</li>
                <li>Masukkan kode virtual account yang disalin diatas.</li>
            </ul>
        `;
    }

    // Display Invoice modal
    document.getElementById('payment-window-modal').classList.add('active');
}

// Invoice countdown clock helper
function startCountdownTimer(durationSeconds) {
    if (activeCountdownInterval) {
        clearInterval(activeCountdownInterval);
    }
    
    let timer = durationSeconds;
    const timerDisplay = document.getElementById('payment-countdown-timer');

    const updateTimerText = () => {
        let minutes = Math.floor(timer / 60);
        let seconds = timer % 60;

        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        timerDisplay.innerText = `${minutes}:${seconds}`;

        if (--timer < 0) {
            clearInterval(activeCountdownInterval);
            timerDisplay.innerText = 'EXPIRED';
            showToast('Waktu pembayaran invoice Anda telah kadaluarsa!', 'error');
            document.getElementById('btn-simulate-pay').style.display = 'none';
        }
    };

    updateTimerText();
    activeCountdownInterval = setInterval(updateTimerText, 1000);
}

// Payment simulator success callback
function simulateSuccessfulPayment() {
    if (!activeInvoice) return;

    // Mutate object status in local memory
    activeInvoice.status = 'SUCCESS';
    localStorage.setItem(activeInvoice.trxId, JSON.stringify(activeInvoice));

    // Clear timer
    if (activeCountdownInterval) {
        clearInterval(activeCountdownInterval);
    }

    // Mutate invoice window UI states
    document.getElementById('ticket-status-badge').className = 'ticket-status success';
    document.getElementById('ticket-status-text').innerText = 'Pembayaran Sukses';
    document.getElementById('btn-simulate-pay').style.display = 'none';
    document.getElementById('payment-timer-wrapper').style.display = 'none';
    
    // Add success instructions inside info box
    const instrArea = document.getElementById('payment-instructions-area');
    instrArea.innerHTML = `
        <div style="text-align: center; color: var(--success-dark); padding: 12px 0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 12px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <h4 style="font-size: 1.15rem; font-weight: 800; margin-bottom: 4px;">Pembayaran Terverifikasi!</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Diamonds/Item sedang ditransfer langsung ke ID Akun game Anda secara otomatis.</p>
        </div>
    `;

    showToast('Transaksi Berhasil! Pembelian Anda sedang diproses.', 'success');
}

// Toast notification component helper
function showToast(message, type = 'primary') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '';
    if (type === 'success') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'error') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    } else {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
        ${icon}
        <span class="toast-msg">${message}</span>
    `;

    container.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => {
        toast.classList.add('active');
    }, 50);

    // Remove toast
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Copy promo copycodes or codes clipboard helper
function copyPromoCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showToast(`Kode promo ${code} berhasil disalin!`, 'success');
        // Auto fill in code field if present in detail screen
        const pInput = document.getElementById('promo-input');
        if (pInput) {
            pInput.value = code;
        }
    }).catch(() => {
        showToast('Gagal menyalin kode promo.', 'error');
    });
}

function copyTextToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Teks disalin ke clipboard!', 'success');
    }).catch(() => {
        showToast('Gagal menyalin teks.', 'error');
    });
}

// Currency format helper
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// Scroll layout window wrapper helpers
function scrollToSection(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}
