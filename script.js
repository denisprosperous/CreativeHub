// Product Data
const products = [
    {
        id: 1,
        title: "Minimalist Abstract Wall Art",
        creator: "Sarah Chen",
        price: 12.99,
        originalPrice: 19.99,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
        category: "wall-art",
        tags: ["trending", "new"],
        rating: 4.8,
        reviews: 124,
        instantDownload: true
    },
    {
        id: 2,
        title: "Canva Business Template Pack",
        creator: "Design Studio Pro",
        price: 8.99,
        originalPrice: 15.99,
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=300&fit=crop",
        category: "templates",
        tags: ["bestsellers"],
        rating: 4.9,
        reviews: 89,
        instantDownload: true
    },
    {
        id: 3,
        title: "Digital Marketing E-book",
        creator: "Marcus Johnson",
        price: 15.99,
        originalPrice: 24.99,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop",
        category: "ebooks",
        tags: ["new"],
        rating: 4.7,
        reviews: 67,
        instantDownload: true
    },
    {
        id: 4,
        title: "Product Mockup Collection",
        creator: "Visual Studio",
        price: 22.99,
        originalPrice: 35.99,
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=300&fit=crop",
        category: "mockups",
        tags: ["trending", "bestsellers"],
        rating: 4.9,
        reviews: 156,
        instantDownload: true
    },
    {
        id: 5,
        title: "UI/UX Design Mini-Course",
        creator: "Elena Rodriguez",
        price: 29.99,
        originalPrice: 49.99,
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=300&fit=crop",
        category: "courses",
        tags: ["new"],
        rating: 4.8,
        reviews: 43,
        instantDownload: false
    },
    {
        id: 6,
        title: "Notion Productivity Dashboard",
        creator: "Productivity Pro",
        price: 18.99,
        originalPrice: 28.99,
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=300&fit=crop",
        category: "notion",
        tags: ["trending"],
        rating: 4.9,
        reviews: 78,
        instantDownload: true
    },
    {
        id: 7,
        title: "2024 Digital Planner Bundle",
        creator: "Planner Queen",
        price: 24.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop",
        category: "planners",
        tags: ["bestsellers"],
        rating: 4.8,
        reviews: 92,
        instantDownload: true
    },
    {
        id: 8,
        title: "Geometric Wall Art Set",
        creator: "Modern Art Co",
        price: 16.99,
        originalPrice: 25.99,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
        category: "wall-art",
        tags: ["trending"],
        rating: 4.7,
        reviews: 105,
        instantDownload: true
    }
];

// Global State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const cartCount = document.querySelector('.cart-count');
const quickViewModal = document.getElementById('quickViewModal');
const modalClose = document.querySelector('.modal-close');
const searchInput = document.querySelector('.search-input');
const previewItems = document.querySelectorAll('.preview-item');
const categoryCards = document.querySelectorAll('.category-card');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    startHeroRotation();
});

// Event Listeners
function setupEventListeners() {
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderProducts();
        });
    });

    // Search functionality
    searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Modal close
    modalClose.addEventListener('click', closeModal);
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) closeModal();
    });

    // Category cards
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterByCategory(category);
        });
    });

    // Hero preview rotation
    previewItems.forEach(item => {
        item.addEventListener('click', () => {
            previewItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Newsletter form
    const subscribeBtn = document.querySelector('.subscribe-btn');
    const emailInput = document.querySelector('.email-input');
    
    subscribeBtn.addEventListener('click', () => {
        const email = emailInput.value;
        if (validateEmail(email)) {
            showNotification('Thank you for subscribing! Check your email for the free starter pack.', 'success');
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });

    // Follow buttons
    const followBtns = document.querySelectorAll('.follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const isFollowing = btn.textContent === 'Following';
            btn.textContent = isFollowing ? 'Follow' : 'Following';
            btn.style.background = isFollowing ? 'var(--primary-color)' : 'var(--secondary-color)';
            showNotification(isFollowing ? 'Unfollowed' : 'Following!', 'success');
        });
    });
}

// Render Products
function renderProducts() {
    let filteredProducts = products;

    // Apply filter
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(product => 
            product.tags.includes(currentFilter)
        );
    }

    // Render products
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <div class="product-badges">
                    ${product.tags.map(tag => `<span class="badge badge-${tag}">${tag}</span>`).join('')}
                    ${product.instantDownload ? '<span class="badge badge-instant">Instant Download</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="openQuickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-creator">by ${product.creator}</p>
                <div class="product-price">
                    <span class="price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">${product.rating} (${product.reviews})</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        updateCartCount();
        showNotification(`${product.title} added to cart!`, 'success');
    }
}

// Add to Wishlist
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.title} added to wishlist!`, 'success');
    }
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Open Quick View Modal
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('modalImage').src = product.image;
        document.getElementById('modalTitle').textContent = product.title;
        document.getElementById('modalDescription').textContent = `by ${product.creator} • ${product.rating} stars (${product.reviews} reviews)`;
        document.getElementById('modalPrice').textContent = `$${product.price}`;
        document.getElementById('modalOriginalPrice').textContent = product.originalPrice ? `$${product.originalPrice}` : '';
        
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close Modal
function closeModal() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Filter by Category
function filterByCategory(category) {
    // Scroll to products section
    document.querySelector('.product-gallery').scrollIntoView({ 
        behavior: 'smooth' 
    });
    
    // Update filter
    filterTabs.forEach(tab => tab.classList.remove('active'));
    document.querySelector(`[data-filter="all"]`).classList.add('active');
    
    // Filter products
    const filteredProducts = products.filter(product => product.category === category);
    renderFilteredProducts(filteredProducts);
}

// Render Filtered Products
function renderFilteredProducts(filteredProducts) {
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <div class="product-badges">
                    ${product.tags.map(tag => `<span class="badge badge-${tag}">${tag}</span>`).join('')}
                    ${product.instantDownload ? '<span class="badge badge-instant">Instant Download</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="openQuickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-creator">by ${product.creator}</p>
                <div class="product-price">
                    <span class="price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">${product.rating} (${product.reviews})</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Search Functionality
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) {
        renderProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.creator.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    
    renderFilteredProducts(filteredProducts);
}

// Hero Preview Rotation
function startHeroRotation() {
    let currentIndex = 0;
    setInterval(() => {
        previewItems.forEach(item => item.classList.remove('active'));
        currentIndex = (currentIndex + 1) % previewItems.length;
        previewItems[currentIndex].classList.add('active');
    }, 3000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scrolling for anchor links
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .creator-card, .lifestyle-item, .blog-card');
    animatedElements.forEach(el => observer.observe(el));
});

// Sticky navigation behavior
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.sticky-nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
        nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
        nav.style.boxShadow = 'none';
    }
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav-container');
    nav.classList.toggle('mobile-open');
}

// Add to cart animation
function animateAddToCart(button) {
    button.style.transform = 'scale(0.95)';
    button.style.background = '#10b981';
    button.textContent = 'Added!';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.style.background = '';
        button.textContent = 'Add to Cart';
    }, 1000);
}

// Enhanced add to cart with animation
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        updateCartCount();
        
        // Animate button
        const button = event.target;
        animateAddToCart(button);
        
        showNotification(`${product.title} added to cart!`, 'success');
    }
}

// Initialize cart count
updateCartCount();