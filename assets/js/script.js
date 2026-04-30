/**
 * ============================================================
 * POUSADA MARÉ SERENA - JAVASCRIPT
 * Site interativo e animado
 * ============================================================
 */

(function() {
    'use strict';

    // ===========================================
    // ELEMENTOS DO DOM
    // ===========================================
    const DOM = {
        header: document.getElementById('header'),
        navToggle: document.getElementById('navToggle'),
        navMenu: document.getElementById('navMenu'),
        navLinks: document.querySelectorAll('.nav-link'),
        backToTop: document.getElementById('backToTop'),
        contatoForm: document.getElementById('contatoForm'),
        newsletterForm: document.getElementById('newsletterForm'),
        depoimentosTrack: document.getElementById('depoimentosTrack'),
        sliderPrev: document.getElementById('sliderPrev'),
        sliderNext: document.getElementById('sliderNext'),
        sliderDots: document.getElementById('sliderDots')
    };

    // ===========================================
    // 1. NAVEGAÇÃO MOBILE
    // ===========================================
    function initMobileNav() {
        if (!DOM.navToggle || !DOM.navMenu) return;

        // Criar overlay
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);

        // Toggle menu
        DOM.navToggle.addEventListener('click', () => {
            DOM.navToggle.classList.toggle('active');
            DOM.navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = DOM.navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Fechar ao clicar no overlay
        overlay.addEventListener('click', closeMenu);

        // Fechar ao clicar em link
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });

        function closeMenu() {
            DOM.navToggle.classList.remove('active');
            DOM.navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // ===========================================
    // 2. HEADER SCROLL
    // ===========================================
    function initHeaderScroll() {
        if (!DOM.header) return;

        const handleScroll = () => {
            if (window.scrollY > 100) {
                DOM.header.classList.add('scrolled');
            } else {
                DOM.header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', throttle(handleScroll, 100));
        handleScroll(); // Estado inicial
    }

    // ===========================================
    // 3. NAVEGAÇÃO ATIVA
    // ===========================================
    function initActiveNav() {
        const sections = document.querySelectorAll('section[id]');

        const handleScroll = () => {
            const scrollY = window.scrollY + 200;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    DOM.navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', throttle(handleScroll, 100));
    }

    // ===========================================
    // 4. SMOOTH SCROLL
    // ===========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerHeight = DOM.header ? DOM.header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===========================================
    // 5. BACK TO TOP
    // ===========================================
    function initBackToTop() {
        if (!DOM.backToTop) return;

        const handleScroll = () => {
            if (window.scrollY > 500) {
                DOM.backToTop.classList.add('visible');
            } else {
                DOM.backToTop.classList.remove('visible');
            }
        };

        window.addEventListener('scroll', throttle(handleScroll, 100));

        DOM.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===========================================
    // 6. ANIMAÇÕES AOS (Animate On Scroll)
    // ===========================================
    function initAOS() {
        const elements = document.querySelectorAll('[data-aos]');
        if (elements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '-50px',
            threshold: 0.1
        });

        elements.forEach(el => observer.observe(el));
    }

    // ===========================================
    // 7. SLIDER DE DEPOIMENTOS
    // ===========================================
    function initDepoimentosSlider() {
        if (!DOM.depoimentosTrack) return;

        const cards = DOM.depoimentosTrack.querySelectorAll('.depoimento-card');
        if (cards.length === 0) return;

        let currentIndex = 0;
        let cardsPerView = getCardsPerView();
        const totalSlides = Math.ceil(cards.length / cardsPerView);

        // Criar dots
        function createDots() {
            if (!DOM.sliderDots) return;
            DOM.sliderDots.innerHTML = '';

            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('div');
                dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
                dot.addEventListener('click', () => goToSlide(i));
                DOM.sliderDots.appendChild(dot);
            }
        }

        function getCardsPerView() {
            if (window.innerWidth >= 992) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function updateSlider() {
            const cardWidth = cards[0].offsetWidth;
            const gap = 24; // var(--space-6)
            const offset = currentIndex * (cardWidth + gap) * cardsPerView;
            DOM.depoimentosTrack.style.transform = `translateX(-${offset}px)`;

            // Atualizar dots
            const dots = DOM.sliderDots?.querySelectorAll('.slider-dot');
            dots?.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
            updateSlider();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        }

        // Event listeners
        if (DOM.sliderNext) {
            DOM.sliderNext.addEventListener('click', nextSlide);
        }

        if (DOM.sliderPrev) {
            DOM.sliderPrev.addEventListener('click', prevSlide);
        }

        // Resize handler
        window.addEventListener('resize', debounce(() => {
            cardsPerView = getCardsPerView();
            createDots();
            currentIndex = 0;
            updateSlider();
        }, 250));

        // Auto-play
        let autoPlay = setInterval(nextSlide, 5000);

        DOM.depoimentosTrack.parentElement.addEventListener('mouseenter', () => {
            clearInterval(autoPlay);
        });

        DOM.depoimentosTrack.parentElement.addEventListener('mouseleave', () => {
            autoPlay = setInterval(nextSlide, 5000);
        });

        // Swipe support
        let startX = 0;
        let endX = 0;

        DOM.depoimentosTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        DOM.depoimentosTrack.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        }, { passive: true });

        // Inicializar
        createDots();
        updateSlider();
    }

    // ===========================================
    // 8. FORMULÁRIO DE CONTATO
    // ===========================================
    function initContatoForm() {
        if (!DOM.contatoForm) return;

        // Máscara de telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);

                if (value.length > 0) {
                    if (value.length <= 2) {
                        value = `(${value}`;
                    } else if (value.length <= 7) {
                        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                    } else {
                        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
                    }
                }

                e.target.value = value;
            });
        }

        // Data mínima para check-in/out
        const today = new Date().toISOString().split('T')[0];
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');

        if (checkinInput) {
            checkinInput.setAttribute('min', today);
            checkinInput.addEventListener('change', () => {
                if (checkoutInput) {
                    checkoutInput.setAttribute('min', checkinInput.value);
                }
            });
        }

        if (checkoutInput) {
            checkoutInput.setAttribute('min', today);
        }

        // Submit
        DOM.contatoForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(DOM.contatoForm);
            const data = Object.fromEntries(formData);

            // Validação básica
            if (!data.nome || !data.email || !data.telefone) {
                showNotification('Por favor, preencha os campos obrigatórios.', 'error');
                return;
            }

            // Montar mensagem WhatsApp
            let message = `*Nova Mensagem do Site*\n\n`;
            message += `*Nome:* ${data.nome}\n`;
            message += `*E-mail:* ${data.email}\n`;
            message += `*Telefone:* ${data.telefone}\n`;

            if (data.checkin) {
                message += `*Check-in:* ${formatDate(data.checkin)}\n`;
            }
            if (data.checkout) {
                message += `*Check-out:* ${formatDate(data.checkout)}\n`;
            }
            if (data.quarto) {
                const quartoSelect = document.getElementById('quarto');
                const quartoTexto = quartoSelect.options[quartoSelect.selectedIndex].text;
                message += `*Quarto:* ${quartoTexto}\n`;
            }
            if (data.mensagem) {
                message += `\n*Mensagem:*\n${data.mensagem}`;
            }

            const whatsappUrl = `https://wa.me/5521988887777?text=${encodeURIComponent(message)}`;

            showNotification('Redirecionando para o WhatsApp...', 'success');

            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                DOM.contatoForm.reset();
            }, 1000);
        });
    }

    // ===========================================
    // 9. NEWSLETTER
    // ===========================================
    function initNewsletter() {
        if (!DOM.newsletterForm) return;

        DOM.newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = DOM.newsletterForm.querySelector('input[type="email"]').value;

            if (!email || !isValidEmail(email)) {
                showNotification('Por favor, insira um e-mail válido.', 'error');
                return;
            }

            showNotification('Obrigado por se inscrever!', 'success');
            DOM.newsletterForm.reset();
        });
    }

    // ===========================================
    // 10. GALERIA HOVER EFFECTS
    // ===========================================
    function initGaleria() {
        const items = document.querySelectorAll('.galeria-item');

        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                items.forEach(i => {
                    if (i !== item) {
                        i.style.opacity = '0.5';
                    }
                });
            });

            item.addEventListener('mouseleave', () => {
                items.forEach(i => {
                    i.style.opacity = '1';
                });
            });
        });
    }

    // ===========================================
    // UTILITÁRIOS
    // ===========================================

    // Throttle
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Debounce
    function debounce(func, wait) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // Formatar data
    function formatDate(dateString) {
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('pt-BR');
    }

    // Validar e-mail
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Notificação
    function showNotification(message, type = 'info') {
        // Remover existente
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;

        // Estilos
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '100px',
            right: '20px',
            maxWidth: '320px',
            padding: '16px 20px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            zIndex: '9999',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            fontWeight: '500',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            animation: 'slideIn 0.3s ease',
            background: type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6',
            color: '#fff'
        });

        // Estilo do botão
        const btn = notification.querySelector('button');
        Object.assign(btn.style, {
            background: 'none',
            border: 'none',
            color: 'inherit',
            fontSize: '20px',
            cursor: 'pointer',
            padding: '0',
            lineHeight: '1'
        });

        // Adicionar animação CSS
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Auto-remover
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideIn 0.3s ease reverse';
                setTimeout(() => notification.remove(), 300);
            }
        }, 4000);
    }

    // ===========================================
    // INICIALIZAÇÃO
    // ===========================================
    function init() {
        initMobileNav();
        initHeaderScroll();
        initActiveNav();
        initSmoothScroll();
        initBackToTop();
        initAOS();
        initDepoimentosSlider();
        initContatoForm();
        initNewsletter();
        initGaleria();

        console.log('🌊 Pousada Maré Serena - Site carregado!');
    }

    // Executar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
