

// كود JavaScript لعرض/إخفاء القائمة في الموبايل
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const headerNav = document.querySelector('.header-nav');
    const body = document.body;
    const navLinks = document.querySelectorAll('.header-nav a');
    
    // حالة القائمة
    let isMenuOpen = false;
    
    // حدث النقر على أيقونة القائمة
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // تبديل حالة القائمة
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            // افتح القائمة
            openMenu();
        } else {
            // أغلق القائمة
            closeMenu();
        }
    });
    
    // وظيفة فتح القائمة
    function openMenu() {
        headerNav.classList.add('active');
        menuToggle.classList.add('active');
        body.style.overflow = 'hidden';
        isMenuOpen = true;
    }
    
    // وظيفة إغلاق القائمة
    function closeMenu() {
        headerNav.classList.remove('active');
        menuToggle.classList.remove('active');
        body.style.overflow = '';
        isMenuOpen = false;
    }
    
    // إغلاق القائمة عند النقر على أي رابط
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                closeMenu();
                
                // الانتقال السلس إلى القسم
                const targetId = this.getAttribute('href');
                if (targetId && targetId !== '#') {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        setTimeout(() => {
                            window.scrollTo({
                                top: targetSection.offsetTop - 80,
                                behavior: 'smooth'
                            });
                        }, 300);
                    }
                }
            }
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && isMenuOpen) {
            if (!headerNav.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        }
    });
    
    // إغلاق القائمة عند تغيير حجم النافذة
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
    
    // إضافة تأثيرات للروابط عند التمرير
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        // تحديث الروابط النشطة
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current)) {
                link.classList.add('active');
            }
        });
        
        // تأثير التمرير على الهيدر
        const header = document.getElementById('header');
        const logo = document.querySelector('.logo');
        
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
            if (logo) {
                logo.style.transform = 'scale(0.9)';
                logo.style.transition = 'transform 0.3s ease';
            }
        } else {
            header.style.padding = '1rem 0';
            header.style.boxShadow = '0 5px 10px rgba(0, 0, 0, 0.2)';
            if (logo) {
                logo.style.transform = 'scale(1)';
            }
        }
    });
    
    // تهيئة الروابط النشطة عند التحميل
    setTimeout(() => {
        const currentSection = window.location.hash || '#hero';
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    }, 100);
    
    // إضافة تأثير لزر Get in Touch
    const contactBtn = document.querySelector('.hero-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // يمكن إضافة وظيفة الاتصال هنا
            alert('Contact functionality would go here!');
        });
    }
});





// وظيفة زر الصعود لأعلى
function initBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // إظهار/إخفاء الزر بناءً على موضع التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // حدث النقر على الزر
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // تأثير النقر
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        // التمرير السلس للأعلى
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// استدعاء الوظيفة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initBackToTopButton();
});
