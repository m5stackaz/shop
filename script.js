const products = [
    {
        id: 1,
        name: "M5StickC Plus2",
        image: "m5stickc-plus2.jpg",
        description: "Kiçik ölçüdə böyük güc - dual-core ESP32, Wi-Fi, Bluetooth və 1.14\" IPS ekran",
        oldPrice: "80 AZN",
        newPrice: "50 AZN",
        features: [
            "Dual-core ESP32 prosessor",
            "Wi-Fi və Bluetooth əlaqə",
            "1.14\" IPS full-color ekran",
            "Daxili batareya və USB-C",
            "Arduino və UIFlow dəstəyi",
            "Pentesting üçün ideal"
        ],
        fullDescription: "M5StickC Plus2 IoT inkişafı və kibertəhlükəsizlik testləri üçün hazırlanmış kiçik ölçülü, güclü cihazdır. Dual-core ESP32 prosessoru, Wi-Fi, Bluetooth əlaqəsi və 1.14\" IPS ekranı ilə həm yeni başlayanlar, həm də peşəkarlar üçün ideal həlldir."
    },
    {
        id: 2,
        name: "ESP8266",
        image: "esp8266.jpg",
        description: "Wi-Fi modulu ilə IoT layihələri üçün ən populyar həll",
        oldPrice: "25 AZN",
        newPrice: "15 AZN",
        features: [
            "Wi-Fi 802.11 b/g/n",
            "32-bit prosessor",
            "Arduino IDE dəstəyi",
            "Aşağı enerji sərfiyyatı",
            "Geniş IO imkanları",
            "IoT layihələri üçün ideal"
        ],
        fullDescription: "ESP8266 Wi-Fi modulu IoT layihələri üçün ən populyar və etibarlı həlldir. Arduino IDE ilə tam uyğunluq, geniş IO imkanları və aşağı enerji sərfiyyatı ilə smart ev sistemləri, sensor şəbəkələri və avtomatlaşdırma layihələri üçün mükəmməl seçimdir."
    },
    {
        id: 3,
        name: "ESP32",
        image: "esp32.jpg",
        description: "Dual-core prosessor, Wi-Fi və Bluetooth 5.0 ilə tam IoT həlli",
        oldPrice: "35 AZN",
        newPrice: "20 AZN",
        features: [
            "Dual-core 240MHz prosessor",
            "Wi-Fi və Bluetooth 5.0",
            "Çoxlu sensor interfeysləri",
            "Aşağı enerji rejimi",
            "Məşhur platforma dəstəyi",
            "Peşəkar layihələr üçün"
        ],
        fullDescription: "ESP32 dual-core prosessoru, Wi-Fi və Bluetooth 5.0 əlaqəsi ilə mürəkkəb IoT layihələri üçün idealdır. Geniş sensor dəstəyi, aşağı enerji rejimləri və məşhur inkişaf platformaları ilə uyğunluq peşəkar istifadəçilər üçün ən yaxşı seçimdir."
    },
    {
        id: 4,
        name: "ATTiny Digispark85",
        image: "attiny-digispark85.jpg",
        description: "Kiçik ölçülü Arduino uyumlu inkişaf lövhəsi - USB ilə proqramlaşdırma",
        oldPrice: "25 AZN",
        newPrice: "15 AZN",
        features: [
            "ATTiny85 prosessor",
            "USB ilə birbaşa proqramlaşdırma",
            "Kiçik ölçü (65x18mm)",
            "Arduino IDE dəstəyi",
            "Aşağı enerji tələbi",
            "Kiçik layihələr üçün ideal"
        ],
        fullDescription: "ATTiny Digispark85 kiçik ölçülü layihələr üçün hazırlanmış Arduino uyumlu inkişaf lövhəsidir. USB ilə birbaşa proqramlaşdırma, aşağı enerji tələbi və kiçik ölçüsü ilə mobil və daşınan cihazlar üçün mükəmməldir."
    },
    {
        id: 5,
        name: "Kali Live USB",
        image: "kali-live-usb.jpg",
        description: "Penetrasiya testləri üçün Kali Linux - 16GB və ya 32GB seçimi",
        oldPrice: "30 AZN",
        newPrice: "20 AZN",
        features: [
            "Kali Linux 2024.1",
            "16GB və ya 32GB seçimi",
            "600+ təhlükəsizlik aləti",
            "Hazır konfiqurasiya",
            "UEFI və Legacy dəstək",
            "Tam sənədləşdirmə"
        ],
        fullDescription: "Kali Live USB penetrasiya testləri və kibertəhlükəsizlik təhsili üçün hazır konfiqurasiya edilmiş sistemdir. 600-dən çox təhlükəsizlik aləti, tam sənədləşdirmə və həm UEFI, həm də Legacy sistemlərdə işləmə qabiliyyəti ilə peşəkar istifadəçilər üçün idealdır."
    },
    {
        id: 6,
        name: "CC1101 Modulu",
        image: "cc1101-module.jpg",
        description: "Aşağı enerji tələb edən uzun məsafəli RF modulu",
        oldPrice: "25 AZN",
        newPrice: "15 AZN",
        features: [
            "315/433/868/915MHz tezlik",
            "Uzun məsafə əlaqəsi",
            "Aşağı enerji tələbi",
            "Arduino və ESP dəstəyi",
            "Çox kanallı əməliyyat",
            "Sensor şəbəkələri üçün"
        ],
        fullDescription: "CC1101 aşağı enerji tələb edən, uzun məsafəli RF rabitə moduludur. 315MHz, 433MHz, 868MHz və 915MHz tezliklərdə işləyə bilər, sensor şəbəkələri, uzaq idarəetmə sistemləri və IoT rabitəsi üçün idealdır."
    },
    {
        id: 7,
        name: "NRF24 Modulu",
        image: "nrf24-module.jpg",
        description: "2.4GHz yüksək sürətli RF rabitə modulu - Arduino uyumlu",
        oldPrice: "25 AZN",
        newPrice: "15 AZN",
        features: [
            "2.4GHz tezlik",
            "2Mbps məlumat sürəti",
            "125 kanal seçimi",
            "Aşağı enerji rejimləri",
            "Arduino tam uyğunluq",
            "Həqiqi zamanlı sistemlər"
        ],
        fullDescription: "NRF24 2.4GHz tezlikdə işləyən yüksək sürətli RF rabitə moduludur. 2Mbps məlumat ötürmə sürəti, 125 kanal seçimi və aşağı enerji rejimləri ilə həqiqi zamanlı sistemlər və robotika layihələri üçün mükəmməldir."
    },
    {
        id: 8,
        name: "Mini Gizli Kamera",
        image: "mini-hidden-camera.jpg",
        description: "Kiçik ölçülü, yüksək keyfiyyətli gizli müşahidə kamerası",
        oldPrice: "50 AZN",
        newPrice: "30 AZN",
        features: [
            "1080p video keyfiyyəti",
            "Daxili yaddaş dəstəyi",
            "Hərəkət aşkarlama",
            "Uzun batareya ömrü",
            "Müxtəlif quraşdırma variantları",
            "Sakit iş rejimi"
        ],
        fullDescription: "Mini gizli kamera 1080p video keyfiyyəti, hərəkət aşkarlama və uzun batareya ömrü ilə təchiz edilmişdir. Müxtəlif quraşdırma variantları və sakit iş rejimi ilə müşahidə və təhlükəsizlik ehtiyacları üçün ideal həlldir."
    },
    {
        id: 9,
        name: "Gizli Səs Yazıcı",
        image: "hidden-voice-recorder.jpg",
        description: "Uzun müddətli, aydın səs yazma qabiliyyəti olan gizli cihaz",
        oldPrice: "40 AZN",
        newPrice: "20 AZN",
        features: [
            "128GB daxili yaddaş",
            "50 saat yazı müddəti",
            "Avtomatik səs aşkarlama",
            "USB doldurma",
            "Sakit iş rejimi",
            "Yüksək keyfiyyətli mikrofon"
        ],
        fullDescription: "Gizli səs yazıcı 128GB daxili yaddaş, 50 saat yazı müddəti və avtomatik səs aşkarlama funksiyaları ilə təchiz edilmişdir. Yüksək keyfiyyətli mikrofonu və USB doldurma sistemi ilə uzun müddətli istifadə üçün mükəmməldir."
    }
];

const productsGrid = document.getElementById('productsGrid');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
});

function loadProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDI4MCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMTgwIiBmaWxsPSIjZjhmOWZhIi8+CjxwYXRoIGQ9Ik0xMTAgODBIMTcwVjEwMEgxMTBWODBaIiBmaWxsPSIjZTBmMGYwIi8+Cjx0ZXh0IHg9IjE0MCIgeT0iMTQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjN2Y4YzhkIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPiR7cHJvZHVjdC5uYW1lfTwvdGV4dD4KPC9zdmc+'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="old-price">${product.oldPrice}</span>
                    <span class="new-price">${product.newPrice}</span>
                </div>
                <button class="view-details">Ətraflı Məlumat</button>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    closeModal.addEventListener('click', closeProductModal);
    
    document.addEventListener('click', function(e) {
        if (e.target === productModal || e.target.classList.contains('modal-overlay')) {
            closeProductModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjZjhmOWZhIi8+CjxwYXRoIGQ9Ik0xMjUgMTI1SDE3NVYxNzVIMTI1VjEyNVoiIGZpbGw9IiNlMGYwZjAiLz4KPHRleHQgeD0iMTUwIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM3ZjhjOGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiI+JHtwcm9kdWN0Lm5hbWV9PC90ZXh0Pgo8L3N2Zz4K'">
        <div class="modal-details">
            <h2 class="modal-title">${product.name}</h2>
            <p class="modal-description">${product.fullDescription}</p>
            
            <div class="modal-features">
                ${product.features.map(feature => `
                    <div class="feature-item">${feature}</div>
                `).join('')}
            </div>
            
            <div class="modal-price-section">
                <div class="price-comparison">
                    <span class="old-price">${product.oldPrice}</span>
                    <span class="discount-badge">ENDİRİM</span>
                </div>
                <div class="final-price">${product.newPrice}</div>
                <a href="https://www.instagram.com/m5stack.az/" target="_blank" class="order-btn">
                    İndi Sifariş Et - Instagram
                </a>
            </div>
        </div>
    `;

    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    productModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}