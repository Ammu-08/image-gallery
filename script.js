// Image Data
const images = [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500', category: 'nature', title: 'Mountain Landscape' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500', category: 'animals', title: 'Cute Puppy' },
    { id: 3, imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500', category: 'technology', title: 'Modern Technology' },
    { id: 4, imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=500', category: 'people', title: 'Happy People' },
    { id: 5, imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500', category: 'food', title: 'Delicious Food' },
    { id: 6, imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500', category: 'nature', title: 'Forest Path' },
    { id: 7, imageUrl: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=500', category: 'animals', title: 'Wild Lion' },
    { id: 8, imageUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500', category: 'technology', title: 'Laptop Setup' },
    { id: 9, imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500', category: 'people', title: 'Portrait' },
    { id: 10, imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500', category: 'food', title: 'Pizza' },
    { id: 11, imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500', category: 'nature', title: 'Sunset Lake' },
    { id: 12, imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500', category: 'animals', title: 'Colorful Bird' },
    { id: 13, imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500', category: 'technology', title: 'Smartphone' },
    { id: 14, imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500', category: 'people', title: 'Business Person' },
    { id: 15, imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500', category: 'food', title: 'Healthy Salad' },
    { id: 16, imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500', category: 'nature', title: 'Ocean Waves' },
    { id: 17, imageUrl: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=500', category: 'animals', title: 'Elephant' },
    { id: 18, imageUrl: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500', category: 'technology', title: 'Coding' },
];

// DOM Elements
const gallery = document.getElementById('gallery');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxClose = document.querySelector('.lightbox-close');
const darkModeToggle = document.getElementById('darkModeToggle');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const noResults = document.getElementById('noResults');

// State
let currentCategory = 'all';
let currentSearch = '';
let displayCount = 9;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadDarkMode();
    renderGallery();
});

// Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        displayCount = 9;
        renderGallery();
    });
});

searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    displayCount = 9;
    renderGallery();
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

darkModeToggle.addEventListener('click', toggleDarkMode);
loadMoreBtn.addEventListener('click', loadMore);

// Render Gallery
function renderGallery() {
    gallery.innerHTML = '';
    
    let filteredImages = images.filter(img => {
        const matchCategory = currentCategory === 'all' || img.category === currentCategory;
        const matchSearch = img.title.toLowerCase().includes(currentSearch);
        return matchCategory && matchSearch;
    });
    
    if (filteredImages.length === 0) {
        noResults.classList.add('show');
        loadMoreBtn.classList.add('hidden');
        return;
    }
    
    noResults.classList.remove('show');
    
    const displayImages = filteredImages.slice(0, displayCount);
    
    displayImages.forEach(img => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${img.imageUrl}" alt="${img.title}">
            <div class="gallery-overlay">
                <div class="gallery-title">${img.title}</div>
                <div class="gallery-category">${img.category}</div>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(img));
        gallery.appendChild(item);
    });
    
    if (displayImages.length < filteredImages.length) {
        loadMoreBtn.classList.remove('hidden');
    } else {
        loadMoreBtn.classList.add('hidden');
    }
}

// Load More
function loadMore() {
    displayCount += 6;
    renderGallery();
}

// Open Lightbox
function openLightbox(img) {
    lightboxImg.src = img.imageUrl;
    lightboxTitle.textContent = img.title;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close Lightbox
function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    darkModeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDark);
}

function loadDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    }
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('show')) {
        closeLightbox();
    }
});
