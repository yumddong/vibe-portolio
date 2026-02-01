// DOM 요소 선택
const navToggle = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

// 모바일 메뉴 토글
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// 네비게이션 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// 스크롤 시 네비게이션 배경 변경
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// 스크롤 애니메이션 (Intersection Observer)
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

// 애니메이션을 적용할 요소들
const animatedElements = document.querySelectorAll('.product-card, .category-card, .lookbook-item, .countdown-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// 제품 필터링 기능
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 활성 버튼 변경
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        // 제품 필터링
        productCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// 카운트다운 타이머
function updateCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7); // 7일 후
    
    const now = new Date();
    const timeLeft = endDate - now;
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// 1초마다 카운트다운 업데이트
setInterval(updateCountdown, 1000);
updateCountdown(); // 초기 실행

// 장바구니 기능
const cartBtns = document.querySelectorAll('.action-btn');
cartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (btn.querySelector('.fa-shopping-cart')) {
            cartItems++;
            cartCount.textContent = cartItems;
            cartCount.style.display = 'flex';
            
            // 장바구니 애니메이션
            cartCount.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);
            
            showNotification('상품이 장바구니에 추가되었습니다!', 'success');
        } else if (btn.querySelector('.fa-heart')) {
            btn.classList.toggle('liked');
            if (btn.classList.contains('liked')) {
                btn.style.background = '#FF6B6B';
                btn.style.color = 'white';
                showNotification('찜한 상품에 추가되었습니다!', 'success');
            } else {
                btn.style.background = 'white';
                btn.style.color = '#333';
                showNotification('찜한 상품에서 제거되었습니다.', 'info');
            }
        } else if (btn.querySelector('.fa-eye')) {
            showNotification('상품 상세 보기 기능은 준비 중입니다.', 'info');
        }
    });
});

// 뉴스레터 구독
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification('뉴스레터 구독이 완료되었습니다!', 'success');
            newsletterForm.reset();
        }
    });
}

// 알림 메시지 표시 함수
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(10px);
    `;
    
    switch(type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 제품 카드 호버 효과
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 카테고리 카드 3D 효과
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// 룩북 아이템 클릭 효과
document.querySelectorAll('.lookbook-item').forEach(item => {
    item.addEventListener('click', function() {
        const title = this.querySelector('.lookbook-overlay h3').textContent;
        showNotification(`${title} 스타일을 자세히 보여드릴게요!`, 'info');
    });
});

// 검색 버튼 기능
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        showNotification('검색 기능은 준비 중입니다.', 'info');
    });
}

// 페이지 로드 시 초기 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // 히어로 섹션 애니메이션
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-features');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// 키보드 단축키
document.addEventListener('keydown', (e) => {
    // ESC: 모바일 메뉴 닫기
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
    
    // Ctrl + K: 검색 (추가 기능)
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        showNotification('검색 기능은 준비 중입니다.', 'info');
    }
});

// 성능 최적화: 스크롤 이벤트 throttling
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        
        // 파라랠렉스 효과
        const parallaxElements = document.querySelectorAll('.hero-image');
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});

// 디버깅을 위한 콘솔 메시지
console.log('🌊 SUMMER VIBE 웹사이트가 성공적으로 로드되었습니다!');
console.log('📧 연락처: info@summervibe.com');
console.log('🛍️ 쇼핑몰 홍보 페이지가 준비되었습니다!');
