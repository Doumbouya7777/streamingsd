// Movie Database
const movies = [
    {
        id: 1,
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: 8.8,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/f1a87064dc4f9f0f245aae8709dbcd93012fdb79.jpg",
        description: "Un voleur de rêves tente l'impossible..."
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        image: "https://kimi-web-img.moonshot.cn/img/www.impawards.com/6ba98a776413b20d58e13c3edbcafb663ae3cf67.jpg",
        description: "Batman affronte le Joker dans un combat épique"
    },
    {
        id: 3,
        title: "Pulp Fiction",
        genre: "Crime",
        year: 1994,
        rating: 8.9,
        image: "https://kimi-web-img.moonshot.cn/img/images.moviepostershop.com/734ff448b428f45c98201e4b834e5bc593f72eaf.jpg",
        description: "Des histoires entrelacées de gangsters"
    },
    {
        id: 4,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.6,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/18dda7dc7b00c2060d5c82a52e7a443bfb3471bd.jpg",
        description: "Un voyage à travers l'espace et le temps"
    },
    {
        id: 5,
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        rating: 8.7,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/e6a9d12d9298cf642ab60828f7df151caada0374.jpg",
        description: "La réalité n'est qu'une illusion"
    },
    {
        id: 6,
        title: "Casablanca",
        genre: "Drama",
        year: 1942,
        rating: 8.5,
        image: "https://kimi-web-img.moonshot.cn/img/fr.web.img3.acsta.net/f2f5a5206e27ed8db8baa7d03584f12d6f1365ae.jpg",
        description: "Une histoire d'amour pendant la guerre"
    },
    {
        id: 7,
        title: "The Good, the Bad and the Ugly",
        genre: "Western",
        year: 1966,
        rating: 8.8,
        image: "https://kimi-web-img.moonshot.cn/img/cdn.shoplightspeed.com/ae32f299f6cddb419e0a2a7f8eba5931d009d4aa.jpg",
        description: "Un western épique sur la recherche de trésor"
    },
    {
        id: 8,
        title: "Superhero Adventures",
        genre: "Action",
        year: 2023,
        rating: 8.2,
        image: "https://kimi-web-img.moonshot.cn/img/www.slashfilm.com/fd7b6834bca4686631cf35ddc5629109beea8f84.jpg",
        description: "Les héros se réunissent pour sauver le monde"
    },
    {
        id: 9,
        title: "Comedy Central",
        genre: "Comedy",
        year: 2023,
        rating: 7.8,
        image: "https://kimi-web-img.moonshot.cn/img/m1.behance.net/209a1ee8dcda47e883d30b5fc65a0049521e9107.jpg",
        description: "Des rires garantis pour toute la famille"
    },
    {
        id: 10,
        title: "Mystery Manor",
        genre: "Mystery",
        year: 2023,
        rating: 8.1,
        image: "https://kimi-web-img.moonshot.cn/img/cdn5.vectorstock.com/1893c4c3ffa2db33562ad840dbe72d750a7da154.jpg",
        description: "Un mystère qui dépasse l'imagination"
    },
    {
        id: 11,
        title: "Adventure Quest",
        genre: "Adventure",
        year: 2023,
        rating: 8.3,
        image: "https://kimi-web-img.moonshot.cn/img/img.freepik.com/f1b3dc620a018ad0e2a066fde3901801dfcecc95.jpg",
        description: "Une aventure au-delà des limites"
    },
    {
        id: 12,
        title: "Horror Nights",
        genre: "Horror",
        year: 2023,
        rating: 7.5,
        image: "https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/1c2eb8ccf5f26a6530411592e4a46c697d5e9482.jpg",
        description: "La peur n'a jamais été aussi réelle"
    }
];

const categories = [
    { name: "Action", icon: "⚔️", color: "bg-red-600" },
    { name: "Comedy", icon: "😂", color: "bg-yellow-600" },
    { name: "Drama", icon: "🎭", color: "bg-blue-600" },
    { name: "Sci-Fi", icon: "🚀", color: "bg-purple-600" },
    { name: "Horror", icon: "👻", color: "bg-orange-600" },
    { name: "Mystery", icon: "🔍", color: "bg-indigo-600" },
    { name: "Romance", icon: "💕", color: "bg-pink-600" },
    { name: "Thriller", icon: "⚡", color: "bg-green-600" },
    { name: "Western", icon: "🤠", color: "bg-amber-600" },
    { name: "Adventure", icon: "🏔️", color: "bg-teal-600" },
    { name: "Crime", icon: "🕵️", color: "bg-gray-600" },
    { name: "Fantasy", icon: "🧙", color: "bg-violet-600" }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeTypedText();
    initializeHeroCarousel();
    initializeFeaturedMovies();
    initializeCategories();
    initializeScrollReveal();
    initializeCounters();
    initializeTextSplitting();
    initializeCarouselAutoScroll();
}

function initializeTypedText() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Des milliers de films à portée de main',
            'Une expérience cinématographique unique',
            'Regardez où vous voulez, quand vous voulez',
            'La magie du cinéma chez vous'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

function initializeHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    const heroMovies = movies.slice(0, 6);
    
    heroMovies.forEach(movie => {
        const movieCard = createHeroMovieCard(movie);
        carousel.appendChild(movieCard);
    });
}

function createHeroMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'flex-shrink-0 w-64 movie-card cursor-pointer';
    card.onclick = () => openMovieDetails(movie);
    
    card.innerHTML = `
        <div class="relative overflow-hidden rounded-lg bg-gray-800">
            <img src="${movie.image}" alt="${movie.title}" 
                 class="w-full h-96 object-cover transition-transform duration-300 hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-4 left-4 right-4">
                    <h4 class="text-white font-bold text-lg mb-2">${movie.title}</h4>
                    <div class="flex items-center space-x-2 text-sm text-gray-300">
                        <span>${movie.year}</span>
                        <span>•</span>
                        <span>⭐ ${movie.rating}</span>
                    </div>
                    <p class="text-gray-400 text-sm mt-2 line-clamp-2">${movie.description}</p>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function initializeFeaturedMovies() {
    const container = document.getElementById('featuredMovies');
    const featuredMovies = movies.slice(0, 10);
    
    featuredMovies.forEach(movie => {
        const movieCard = createFeaturedMovieCard(movie);
        container.appendChild(movieCard);
    });
}

function createFeaturedMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card cursor-pointer reveal';
    card.onclick = () => openMovieDetails(movie);
    
    card.innerHTML = `
        <div class="relative overflow-hidden rounded-lg bg-gray-800 group">
            <img src="${movie.image}" alt="${movie.title}" 
                 class="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-4 left-4 right-4">
                    <div class="flex items-center justify-between mb-2">
                        <span class="bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">${movie.genre}</span>
                        <span class="text-white text-sm">⭐ ${movie.rating}</span>
                    </div>
                    <p class="text-gray-300 text-sm">${movie.description}</p>
                </div>
            </div>
            <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onclick="event.stopPropagation(); toggleWatchlist(${movie.id})" 
                        class="bg-yellow-400 text-black p-2 rounded-full hover:bg-yellow-300 transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="mt-4">
            <h4 class="text-white font-semibold text-lg mb-1">${movie.title}</h4>
            <div class="flex items-center space-x-2 text-sm text-gray-400">
                <span>${movie.year}</span>
                <span>•</span>
                <span>${movie.genre}</span>
            </div>
        </div>
    `;
    
    return card;
}

function initializeCategories() {
    const container = document.getElementById('categories');
    
    categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        container.appendChild(categoryCard);
    });
}

function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'cursor-pointer reveal hover:transform hover:scale-105 transition-all duration-300';
    card.onclick = () => filterByCategory(category.name);
    
    card.innerHTML = `
        <div class="${category.color} rounded-lg p-6 text-center hover:shadow-lg hover:shadow-yellow-400/25 transition-all duration-300">
            <div class="text-4xl mb-3">${category.icon}</div>
            <h4 class="text-white font-semibold">${category.name}</h4>
        </div>
    `;
    
    return card;
}

function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalCount = parseInt(target.dataset.count);
                animateCounter(target, finalCount);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, finalCount) {
    let currentCount = 0;
    const increment = finalCount / 100;
    const timer = setInterval(() => {
        currentCount += increment;
        if (currentCount >= finalCount) {
            currentCount = finalCount;
            clearInterval(timer);
        }
        element.textContent = Math.floor(currentCount).toLocaleString();
    }, 20);
}

function initializeTextSplitting() {
    Splitting();
    
    anime({
        targets: '[data-splitting] .char',
        translateY: [-100, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1400,
        delay: (el, i) => 30 * i
    });
}

function initializeCarouselAutoScroll() {
    const carousel = document.getElementById('heroCarousel');
    let scrollAmount = 0;
    const scrollStep = 1;
    
    setInterval(() => {
        scrollAmount += scrollStep;
        carousel.scrollLeft = scrollAmount;
        
        if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
            scrollAmount = 0;
        }
    }, 50);
}

// Utility Functions
function openPlayer() {
    document.getElementById('videoModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closePlayer() {
    document.getElementById('videoModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function scrollToMovies() {
    document.getElementById('movies').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function openMovieDetails(movie) {
    // Create and show movie details modal
    alert(`Ouverture des détails pour: ${movie.title}\n\n${movie.description}\n\nNote: ${movie.rating}/10`);
}

function toggleWatchlist(movieId) {
    // Get existing watchlist from localStorage
    let watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    
    if (watchlist.includes(movieId)) {
        watchlist = watchlist.filter(id => id !== movieId);
        showNotification('Retiré de la watchlist');
    } else {
        watchlist.push(movieId);
        showNotification('Ajouté à la watchlist');
    }
    
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
}

function filterByCategory(category) {
    showNotification(`Filtrage par catégorie: ${category}`);
    // In a real app, this would filter the movie grid
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('input[type="text"]');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            if (query.length > 2) {
                const filteredMovies = movies.filter(movie => 
                    movie.title.toLowerCase().includes(query) ||
                    movie.genre.toLowerCase().includes(query) ||
                    movie.description.toLowerCase().includes(query)
                );
                // In a real app, this would update the movie grid
                console.log('Résultats de recherche:', filteredMovies);
            }
        });
    }
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-bg');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Animate hero elements
    anime({
        targets: '.hero-bg h2',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutExpo',
        delay: 500
    });
    
    anime({
        targets: '.hero-bg p',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutExpo',
        delay: 800
    });
    
    anime({
        targets: '.hero-bg button',
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600,
        easing: 'easeOutExpo',
        delay: 1000
    });
});