// ===============================================
// Product Data
// ===============================================

const products = [
    {
        id: 1,
        name: 'Celestial Timepiece',
        category: 'watches',
        price: 1299,
        badge: 'New',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
    },
    {
        id: 2,
        name: 'Heritage Leather Satchel',
        category: 'bags',
        price: 899,
        badge: '',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop'
    },
    {
        id: 3,
        name: 'Midnight Chronograph',
        category: 'watches',
        price: 1899,
        badge: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?w=400&h=400&fit=crop'
    },
    {
        id: 4,
        name: 'Artisan Wallet',
        category: 'accessories',
        price: 349,
        badge: '',
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop'
    },
    {
        id: 5,
        name: 'Metropolitan Briefcase',
        category: 'bags',
        price: 1199,
        badge: 'New',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
    },
    {
        id: 6,
        name: 'Classic Cufflinks Set',
        category: 'accessories',
        price: 249,
        badge: '',
        image: 'https://images.unsplash.com/photo-1760040803892-913d1471a121?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fENsYXNzaWMlMjBDdWZmbGlua3MlMjBTZXR8ZW58MHx8MHx8fDA%3D'
    },
    {
        id: 7,
        name: 'Precision Diver Watch',
        category: 'watches',
        price: 2199,
        badge: 'Limited',
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop'
    },
    {
        id: 8,
        name: 'Executive Cardholder',
        category: 'accessories',
        price: 189,
        badge: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=400&h=400&fit=crop'
    }
];

// ===============================================
// Shopping Cart State
// ===============================================

let cart = [];

// ===============================================
// DOM Elements
// ===============================================

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const cartButton = document.querySelector('.cart-button');
const cartSidebar = document.querySelector('.cart-sidebar');
const cartOverlay = document.querySelector('.cart-overlay');
const cartClose = document.querySelector('.cart-close');
const cartCount = document.querySelector('.cart-count');
const productsGrid = document.querySelector('.products-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartItemsContainer = document.querySelector('.cart-items');
const totalPriceElement = document.querySelector('.total-price');

// ===============================================
// Mobile Navigation Toggle
// ===============================================

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===============================================
// Cart Functions
// ===============================================

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Cart event listeners
if (cartButton) {
    cartButton.addEventListener('click', openCart);
}

if (cartClose) {
    cartClose.addEventListener('click', closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCart);
}

// ===============================================
// Update Cart Count
// ===============================================

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        
        // Add animation
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'scaleIn 0.3s ease';
        }, 10);
    }
}

// ===============================================
// Update Cart Total Price
// ===============================================

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (totalPriceElement) {
        totalPriceElement.textContent = `$${total.toFixed(2)}`;
    }
}

// ===============================================
// Render Cart Items
// ===============================================

function renderCart() {
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
        updateCartTotal();
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${product.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn qty-decrease" data-id="${item.id}">−</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn qty-increase" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
            </button>
        </div>
        `;
    }).join('');

    updateCartTotal();
    attachCartEventListeners();
}

// ===============================================
// Attach Cart Event Listeners
// ===============================================

function attachCartEventListeners() {
    // Increase quantity
    document.querySelectorAll('.qty-increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, 1);
        });
    });

    // Decrease quantity
    document.querySelectorAll('.qty-decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            updateQuantity(productId, -1);
        });
    });

    // Remove item
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        });
    });
}

// ===============================================
// Add to Cart
// ===============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartCount();
    renderCart();
    
    // Show success feedback
    showNotification('Item added to cart!');
}

// ===============================================
// Update Quantity
// ===============================================

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        renderCart();
    }
}

// ===============================================
// Remove from Cart
// ===============================================

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
    showNotification('Item removed from cart');
}

// ===============================================
// Show Notification
// ===============================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--accent-gold);
        color: var(--primary-dark);
        padding: 1rem 2rem;
        border-radius: 4px;
        font-weight: 600;
        z-index: 3000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===============================================
// Render Products
// ===============================================

function renderProducts(filter = 'all') {
    if (!productsGrid) return;

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');

    // Attach add to cart event listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
            
            // Visual feedback
            e.target.textContent = 'Added!';
            setTimeout(() => {
                e.target.textContent = 'Add to Cart';
            }, 1000);
        });
    });
}

// ===============================================
// Product Filtering
// ===============================================

if (filterButtons) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter products
            const filter = btn.dataset.filter;
            renderProducts(filter);
        });
    });
}

// ===============================================
// Login Page Tab Switching
// ===============================================

const tabButtons = document.querySelectorAll('.tab-btn');
const authForms = document.querySelectorAll('.auth-form');

if (tabButtons.length > 0) {
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active tab
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show corresponding form
            const targetTab = btn.dataset.tab;
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${targetTab}-form`) {
                    form.classList.add('active');
                }
            });
        });
    });
}

// ===============================================
// Form Submission Handlers
// ===============================================

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Simulate login (in real app, this would be an API call)
        console.log('Login attempt:', { email, password });
        showNotification('Login successful! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;
        
        if (password !== confirm) {
            showNotification('Passwords do not match!');
            return;
        }
        
        // Simulate registration
        console.log('Registration attempt:', { name, email, password });
        showNotification('Account created! Redirecting...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// ===============================================
// Smooth Scrolling for Anchor Links
// ===============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===============================================
// Initialize
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
    updateCartCount();
    
    console.log('VAULT E-Commerce initialized');
});

// ===============================================
// Checkout Button Handler
// ===============================================

const checkoutBtn = document.querySelector('.checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        
        showNotification('Proceeding to checkout...');
        console.log('Checkout with items:', cart);
        
        // In a real application, this would redirect to checkout page
        setTimeout(() => {
            alert(`Total: $${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}\n\nThank you for your purchase!`);
            cart = [];
            updateCartCount();
            renderCart();
            closeCart();
        }, 1000);
    });
}
