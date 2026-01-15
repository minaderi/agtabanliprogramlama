




// Menü icon'u için toggle fonksiyonu
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

// Menü icon'una tıklanınca
if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        navbar.classList.toggle('active');
        console.log('Menü tıklandı!'); // Kontrol için
    });
}

// Linklere tıklayınca menüyü kapat (mobilde)
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
    });
});

// Scroll ile active link değişimi
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});






// İletişim Formu
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form verilerini al
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Basit validasyon
        if (!name || !email || !subject || !message) {
            alert('Lütfen tüm alanları doldurun!');
            return;
        }
        
        // Burada form verilerini işleyebilirsiniz
        // Örneğin: Email gönderme, veritabanına kaydetme, vb.
        
        // Başarılı mesajı
        alert('Mesajınız gönderildi! Teşekkür ederim, en kısa sürede dönüş yapacağım.');
        
        // Formu temizle
        contactForm.reset();
        
        // Console'a log (geliştirme için)
        console.log('Form Gönderildi:', { name, email, subject, message });
    });
}



// Geri Dönüşler Slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;

// Slider Fonksiyonu
function showSlide(n) {
    // Tüm kartları gizle
    testimonialCards.forEach(card => {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'translateX(20px)';
    });
    
    // Tüm noktaları pasif yap
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Döngüsel slider
    if (n >= testimonialCards.length) currentSlide = 0;
    if (n < 0) currentSlide = testimonialCards.length - 1;
    
    // Aktif kartı göster
    if (testimonialCards[currentSlide]) {
        testimonialCards[currentSlide].style.display = 'block';
        setTimeout(() => {
            testimonialCards[currentSlide].style.opacity = '1';
            testimonialCards[currentSlide].style.transform = 'translateX(0)';
            testimonialCards[currentSlide].style.transition = 'all 0.5s ease';
        }, 100);
    }
    
    // Aktif noktayı göster
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }
}

// İlk slaytı göster
showSlide(currentSlide);

// Buton Event Listeners
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide--;
        showSlide(currentSlide);
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentSlide++;
        showSlide(currentSlide);
    });
}

// Noktalara tıklama
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Otomatik slider (opsiyonel)
let slideInterval = setInterval(() => {
    currentSlide++;
    showSlide(currentSlide);
}, 5000);

// Slider üzerine gelince durdur
const testimonialsSection = document.querySelector('.testimonials');
if (testimonialsSection) {
    testimonialsSection.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    testimonialsSection.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            currentSlide++;
            showSlide(currentSlide);
        }, 5000);
    });
}





// CV Modal Fonksiyonları
const cvModal = document.getElementById('cvModal');
const cvBtn = document.querySelector('a[href="#"]:first-child'); // İlk CV butonu
const cvCloseBtn = document.querySelector('.cv-close-btn');
const cvDownloadBtn = document.querySelector('.cv-download-btn');
const cvPrintBtn = document.querySelector('.cv-print-btn');

// CV Butonuna Tıklama
if (cvBtn) {
    cvBtn.addEventListener('click', function(e) {
        e.preventDefault();
        cvModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Scroll'u engelle
    });
}

// CV Modal'ı Kapatma
if (cvCloseBtn) {
    cvCloseBtn.addEventListener('click', function() {
        cvModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Scroll'u geri aç
    });
}

// Modal Dışına Tıklayınca Kapat
cvModal.addEventListener('click', function(e) {
    if (e.target === cvModal) {
        cvModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ESC Tuşu ile Kapat
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && cvModal.classList.contains('active')) {
        cvModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// CV İndir Butonu
if (cvDownloadBtn) {
    cvDownloadBtn.addEventListener('click', function() {
        alert('CV indirme özelliği aktif edilecek. Örnek: PDF oluşturma.');
        // Burada PDF oluşturma kodu eklenebilir
    });
}

// Yazdır Butonu
if (cvPrintBtn) {
    cvPrintBtn.addEventListener('click', function() {
        window.print();
    });
}

// Ana Sayfa'daki CV butonuna da olay ekleyelim
document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.includes('CV')) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            cvModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
});