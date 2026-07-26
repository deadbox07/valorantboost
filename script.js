document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Service prices data
    const servicePrices = {
        'silver-gold': {
            name: 'Silver → Gold',
            price: 150,
            currentRanks: ['Silver 1', 'Silver 2', 'Silver 3'],
            targetRanks: ['Gold 1', 'Gold 2', 'Gold 3']
        },
        'gold-platinum': {
            name: 'Gold → Platinum',
            price: 300,
            currentRanks: ['Gold 1', 'Gold 2', 'Gold 3'],
            targetRanks: ['Platinum 1', 'Platinum 2', 'Platinum 3']
        },
        'platinum-diamond': {
            name: 'Platinum → Diamond',
            price: 500,
            currentRanks: ['Platinum 1', 'Platinum 2', 'Platinum 3'],
            targetRanks: ['Diamond 1', 'Diamond 2', 'Diamond 3']
        },
        'diamond-ascendant': {
            name: 'Diamond → Ascendant',
            price: 750,
            currentRanks: ['Diamond 1', 'Diamond 2', 'Diamond 3'],
            targetRanks: ['Ascendant 1', 'Ascendant 2', 'Ascendant 3']
        },
        'ascendant-immortal': {
            name: 'Ascendant → Immortal',
            price: 1500,
            currentRanks: ['Ascendant 1', 'Ascendant 2', 'Ascendant 3'],
            targetRanks: ['Immortal 1', 'Immortal 2', 'Immortal 3']
        }
    };

    // Order form functionality
    const orderForm = document.getElementById('orderForm');
    const serviceSelect = document.getElementById('service');
    const currentRankSelect = document.getElementById('current-rank');
    const targetRankSelect = document.getElementById('target-rank');
    const quantityInput = document.getElementById('quantity');
    const summaryService = document.getElementById('summaryService');
    const summaryQuantity = document.getElementById('summaryQuantity');
    const summaryPrice = document.getElementById('summaryPrice');
    const summaryTotal = document.getElementById('summaryTotal');

    function populateRanks(serviceKey) {
        currentRankSelect.innerHTML = '<option value="">Seçin...</option>';
        targetRankSelect.innerHTML = '<option value="">Seçin...</option>';

        if (serviceKey && servicePrices[serviceKey]) {
            const service = servicePrices[serviceKey];
            service.currentRanks.forEach(rank => {
                const option = document.createElement('option');
                option.value = rank;
                option.textContent = rank;
                currentRankSelect.appendChild(option);
            });
            service.targetRanks.forEach(rank => {
                const option = document.createElement('option');
                option.value = rank;
                option.textContent = rank;
                targetRankSelect.appendChild(option);
            });
        } else {
            currentRankSelect.innerHTML = '<option value="">Önce hizmet seçin</option>';
            targetRankSelect.innerHTML = '<option value="">Önce hizmet seçin</option>';
        }
    }

    function updateSummary() {
        const serviceKey = serviceSelect.value;
        const quantity = parseInt(quantityInput.value) || 1;

        if (serviceKey && servicePrices[serviceKey]) {
            const service = servicePrices[serviceKey];
            summaryService.textContent = service.name;
            summaryQuantity.textContent = quantity;
            summaryPrice.textContent = `₺${service.price}`;
            summaryTotal.textContent = `₺${service.price * quantity}`;
        } else {
            summaryService.textContent = 'Seçilmedi';
            summaryQuantity.textContent = '1';
            summaryPrice.textContent = '₺0';
            summaryTotal.textContent = '₺0';
        }
    }

    serviceSelect.addEventListener('change', function() {
        updateSummary();
        populateRanks(this.value);
    });
    quantityInput.addEventListener('input', updateSummary);

    // Order button click from service cards
    document.querySelectorAll('.order-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const service = this.dataset.service;
            const price = this.dataset.price;
            
            // Map service name to select value
            const serviceMap = {
                'Silver → Gold': 'silver-gold',
                'Gold → Platinum': 'gold-platinum',
                'Platinum → Diamond': 'platinum-diamond',
                'Diamond → Ascendant': 'diamond-ascendant',
                'Ascendant → Immortal': 'ascendant-immortal'
            };
            
            serviceSelect.value = serviceMap[service] || '';
            updateSummary();
            populateRanks(serviceMap[service] || '');
            
            // Scroll to order section
            document.getElementById('order').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Form submission
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show payment modal
        document.getElementById('paymentModal').classList.add('active');
    });

    // Modal close
    const modal = document.getElementById('paymentModal');
    const closeModal = document.getElementById('closeModal');
    const modalClose = document.querySelector('.modal-close');

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        resetPaymentModal();
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            resetPaymentModal();
        }
    });

    // Payment method selection
    const paymentOptions = document.querySelectorAll('.payment-option');
    const paymentDetails = document.getElementById('paymentDetails');
    const paymentContent = document.getElementById('paymentContent');
    const btnBack = document.getElementById('btnBack');

    const paymentData = {
        'papara': {
            title: 'Papara ile Ödeme',
            content: `
                <div class="payment-info-box">
                    <h4>Papara Hesap Bilgileri</h4>
                    <div class="info-row">
                        <span class="label">Hesap Adı:</span>
                        <span class="value">ValorantBoost</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Papara No:</span>
                        <span class="value" id="paparaNo">0555 123 45 67</span>
                    </div>
                    <button class="copy-btn" onclick="copyText('05551234567')">Numarayı Kopyala</button>
                </div>
                <p class="payment-note">Ödeme sonrası Discord'dan dekont atın.</p>
            `
        },
        'ininal': {
            title: 'İninal ile Ödeme',
            content: `
                <div class="payment-info-box">
                    <h4>İninal Hesap Bilgileri</h4>
                    <div class="info-row">
                        <span class="label">Kart Numarası:</span>
                        <span class="value" id="ininalNo">1234 5678 9012 3456</span>
                    </div>
                    <div class="info-row">
                        <span class="label">IBAN:</span>
                        <span class="value">TR00 0000 0000 0000 0000 0000 00</span>
                    </div>
                    <button class="copy-btn" onclick="copyText('TR000000000000000000000000')">IBAN Kopyala</button>
                </div>
                <p class="payment-note">Ödeme sonrası Discord'dan dekont atın.</p>
            `
        },
        'kredi-karti': {
            title: 'Kredi Kartı ile Ödeme',
            content: `
                <div class="payment-info-box">
                    <h4>Kredi Kartı Ödemesi</h4>
                    <p style="text-align:center; color: var(--text-muted); margin-bottom: 15px;">Kredi kartı ödemesi için Discord üzerinden iletişime geçin.</p>
                    <div class="info-row">
                        <span class="label">Ödeme Yöntemi:</span>
                        <span class="value">İyzico Güvenli Ödeme</span>
                    </div>
                </div>
                <div class="discord-info-box">
                    <p>Discord'dan bize ulaşın, size güvenli ödeme linki gönderelim.</p>
                    <a href="https://discord.gg/valorantboost" class="discord-link" target="_blank">Discord'a Git</a>
                </div>
            `
        },
        'kripto': {
            title: 'Kripto Para ile Ödeme',
            content: `
                <div class="payment-info-box">
                    <h4>Kripto Cüzdan Bilgileri</h4>
                    <div class="info-row">
                        <span class="label">BTC Adresi:</span>
                        <span class="value" style="font-size:0.7rem;">bc1q...xyz</span>
                    </div>
                    <div class="info-row">
                        <span class="label">USDT (TRC20):</span>
                        <span class="value" style="font-size:0.7rem;">TXyz...abc</span>
                    </div>
                    <button class="copy-btn" onclick="copyText('bc1qxyz')">BTC Kopyala</button>
                </div>
                <p class="payment-note">Ödeme sonrası tx hash'ini Discord'dan atın.</p>
            `
        },
        'havale': {
            title: 'Havale / EFT ile Ödeme',
            content: `
                <div class="payment-info-box">
                    <h4>Banka Hesap Bilgileri</h4>
                    <div class="info-row">
                        <span class="label">Banka:</span>
                        <span class="value">Ziraat Bankası</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Hesap Adı:</span>
                        <span class="value">Ahmet Yılmaz</span>
                    </div>
                    <div class="info-row">
                        <span class="label">IBAN:</span>
                        <span class="value">TR00 0000 0000 0000 0000 0000 00</span>
                    </div>
                    <button class="copy-btn" onclick="copyText('TR000000000000000000000000')">IBAN Kopyala</button>
                </div>
                <p class="payment-note">Açıklamaya Discord kullanıcı adınızı yazın. Ödeme sonrası dekont atın.</p>
            `
        },
        'discord': {
            title: 'Discord Üzerinden Ödeme',
            content: `
                <div class="discord-info-box">
                    <h4 style="font-family: 'Orbitron', sans-serif; margin-bottom: 15px;">Discord'dan İletişime Geçin</h4>
                    <p style="color: var(--text-muted); margin-bottom: 15px;">Sipariş detaylarını ve ödeme seçeneklerini Discord üzerinden görüşelim.</p>
                    <div class="info-row" style="justify-content:center; gap: 10px;">
                        <span class="label">Discord:</span>
                        <span class="value">ValorantBoost#1234</span>
                    </div>
                    <a href="https://discord.gg/valorantboost" class="discord-link" target="_blank">Discord'a Git</a>
                </div>
            `
        }
    };

    function resetPaymentModal() {
        document.querySelector('.payment-options').style.display = 'grid';
        paymentDetails.classList.add('hidden');
        paymentOptions.forEach(opt => opt.classList.remove('selected'));
    }

    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            const method = this.dataset.method;
            const data = paymentData[method];
            
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            document.querySelector('.payment-options').style.display = 'none';
            paymentDetails.classList.remove('hidden');
            paymentContent.innerHTML = `<h3>${data.title}</h3>${data.content}`;
        });
    });

    btnBack.addEventListener('click', resetPaymentModal);

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 17, 0.98)';
        } else {
            navbar.style.background = 'rgba(15, 15, 17, 0.95)';
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .step, .review-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Kopyalandı!';
        btn.style.background = '#00c853';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    });
}
