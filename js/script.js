// ============================================
// MENU TOGGLE (Mobile)
// ============================================

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Mudar ícone do menu
        const hamburger = menuToggle.querySelector('.hamburger');
        hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });
}

// Fechar menu ao clicar em um link

const navLinkElements = document.querySelectorAll('.nav-link');
navLinkElements.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const hamburger = menuToggle.querySelector('.hamburger');
        hamburger.textContent = '☰';
    });
});

// ============================================
// SMOOTH SCROLL
// ============================================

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

// ============================================
// FORMULÁRIO DE CONTATO
// ============================================

const contatoForm = document.getElementById('contatoForm');
const successMessage = document.getElementById('successMessage');

if (contatoForm) {
    contatoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Obter valores do formulário
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Validar campos
        if (!name || !email || !message) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        // Validar email
        if (!isValidEmail(email)) {
            alert('Por favor, insira um email válido!');
            return;
        }

        // Mostrar mensagem de sucesso
        successMessage.style.display = 'block';

        // Limpar formulário
        contatoForm.reset();

        // Esconder mensagem após 5 segundos
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);

        // Aqui você poderia enviar os dados para um servidor
        console.log({
            name,
            email,
            phone,
            message
        });
    });
}

// ============================================
// VALIDAÇÃO DE EMAIL
// ============================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// ANIMAÇÃO DE SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos
document.querySelectorAll('.feature-card, .menu-item, .value-card, .info-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ============================================
// NAVBAR STICKY EFFECT
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// CONTADOR DE NÚMEROS (OPCIONAL)
// ============================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// LAZY LOADING DE IMAGENS (OPCIONAL)
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// DEBOUNCE FUNCTION
// ============================================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ============================================
// RESIZE HANDLER
// ============================================

const handleResize = debounce(() => {
    // Lógica para redimensionamento
    console.log('Janela redimensionada');
}, 300);

window.addEventListener('resize', handleResize);

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Página carregada com sucesso!');
    
    // Adicione aqui qualquer lógica de inicialização necessária
});