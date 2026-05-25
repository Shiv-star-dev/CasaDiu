/* ========================================
   CASA DIU - JAVASCRIPT PRINCIPAL
   ======================================== */

// ===== MENU TOGGLE RESPONSIVO =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// ===== CARREGAR DADOS DINÂMICAMENTE =====
async function loadData() {
    try {
        const response = await fetch('assets/dados.json');
        const data = await response.json();
        
        displayNews(data.news);
        displayEvents(data.events);
    } catch (error) {
        console.log('Usando dados padrão. JSON não encontrado ou erro na leitura.');
        displayDefaultData();
    }
}

// ===== EXIBIR NOTÍCIAS =====
function displayNews(newsArray) {
    const newsList = document.getElementById('newsList');
    
    if (!newsList) return;
    
    newsList.innerHTML = '';
    
    newsArray.slice(0, 3).forEach(news => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            <div class="news-card-date">${formatDate(news.date)}</div>
            <div class="news-card-content">
                <h3>${news.title}</h3>
                <p>${news.description}</p>
                <a href="#">Ler mais →</a>
            </div>
        `;
        newsList.appendChild(newsCard);
    });
}

// ===== EXIBIR EVENTOS =====
function displayEvents(eventsArray) {
    const eventsList = document.getElementById('eventsList');
    
    if (!eventsList) return;
    
    eventsList.innerHTML = '';
    
    eventsArray.slice(0, 4).forEach(event => {
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.innerHTML = `
            <div class="event-date">${formatDate(event.date)}</div>
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            <div class="event-location">📍 ${event.location}</div>
        `;
        eventsList.appendChild(eventItem);
    });
}

// ===== FORMATAR DATA =====
function formatDate(dateString) {
    const options = { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', options).toUpperCase();
}

// ===== DADOS PADRÃO =====
function displayDefaultData() {
    const defaultNews = [
        {
            date: new Date().toISOString(),
            title: "Bem-vindo à Casa Diu",
            description: "Confira em breve nossas últimas notícias e eventos culturais."
        },
        {
            date: new Date(Date.now() - 86400000).toISOString(),
            title: "Nossa Missão",
            description: "Preservar e promover a cultura e tradições da comunidade de Diu."
        }
    ];

    const defaultEvents = [
        {
            date: new Date(Date.now() + 604800000).toISOString(),
            title: "Evento Cultural em Breve",
            description: "Fique atento para nossos próximos eventos e atividades.",
            location: "Casa Diu"
        }
    ];

    displayNews(defaultNews);
    displayEvents(defaultEvents);
}

// ===== INICIALIZAR NA CARGA DA PÁGINA =====
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setActiveNavLink();
});

// ===== MARCAR LINK ATIVO NA NAVEGAÇÃO =====
function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href').split('/').pop();
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== ANIMAÇÃO AO SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards ao carregar
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.news-card, .event-item, .info-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
