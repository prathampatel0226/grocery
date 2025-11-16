// Products Data
const products = [
    { id: '1', name: 'Fresh Tomatoes', price: 40, image: 'https://images.unsplash.com/photo-1546470427-227f2c6cf36c?w=400', category: 'Vegetables', unit: 'kg' },
    { id: '2', name: 'Onions', price: 30, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', category: 'Vegetables', unit: 'kg' },
    { id: '3', name: 'Potatoes', price: 25, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400', category: 'Vegetables', unit: 'kg' },
    { id: '4', name: 'Fresh Apples', price: 120, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', category: 'Fruits', unit: 'kg', discount: 10 },
    { id: '5', name: 'Bananas', price: 50, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', category: 'Fruits', unit: 'dozen' },
    { id: '6', name: 'Oranges', price: 80, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400', category: 'Fruits', unit: 'kg' },
    { id: '7', name: 'Basmati Rice', price: 180, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', category: 'Grains', unit: 'kg', discount: 15 },
    { id: '8', name: 'Wheat Flour', price: 45, image: 'https://images.unsplash.com/photo-1628453461457-6aca711537d3?w=400', category: 'Grains', unit: 'kg' },
    { id: '9', name: 'Toor Dal', price: 140, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', category: 'Grains', unit: 'kg' },
    { id: '10', name: 'Fresh Milk', price: 60, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400', category: 'Dairy', unit: 'liter' },
    { id: '11', name: 'Butter', price: 90, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400', category: 'Dairy', unit: '500g' },
    { id: '12', name: 'Yogurt', price: 40, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', category: 'Dairy', unit: '500g' }
];

// State
let cart = [];
let selectedCategory = 'All';
let searchQuery = '';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const emptyState = document.getElementById('emptyState');
const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartItemCount = document.getElementById('cartItemCount');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchInput = document.getElementById('searchInput');
const searchInputMobile = document.getElementById('searchInputMobile');
const categoryFilter = document.getElementById('categoryFilter');

// Checkout Modal Elements
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');
const summaryItems = document.getElementById('summaryItems');
const checkoutTotal = document.getElementById('checkoutTotal');
const subtotal = document.getElementById('subtotal');
const summaryTotal = document.getElementById('summaryTotal');

// Success Modal Elements
const successOverlay = document.getElementById('successOverlay');
const successModal = document.getElementById('successModal');
const orderId = document.getElementById('orderId');

// Initialize
function init() {
    renderProducts();
    setupEventListeners();
}

// Render Products
function renderProducts() {
    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        productsGrid.style.display = 'grid';
        emptyState.style.display = 'none';
        
        productsGrid.innerHTML = filteredProducts.map(product => {
            const finalPrice = product.discount 
                ? product.price * (1 - product.discount / 100) 
                : product.price;

            return `
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        ${product.discount ? `<span class="discount-badge">${product.discount}% OFF</span>` : ''}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-unit">${product.unit}</p>
                        <div class="product-price">
                            <span class="final-price">₹${finalPrice.toFixed(2)}</span>
                            ${product.discount ? `<span class="original-price">₹${product.price.toFixed(2)}</span>` : ''}
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// Update Quantity
function updateQuantity(productId, quantity) {
    if (quantity === 0) {
        cart = cart.filter(item => item.id !== productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
        }
    }
    updateCart();
}

// Update Cart UI
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartItemCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        cartItems.innerHTML = cart.map(item => {
            const finalPrice = item.discount 
                ? item.price * (1 - item.discount / 100) 
                : item.price;

            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-price">₹${finalPrice.toFixed(2)} / ${item.unit}</p>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <p class="cart-item-total">₹${(finalPrice * item.quantity).toFixed(2)}</p>
                        <button class="remove-btn" onclick="updateQuantity('${item.id}', 0)">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const total = calculateTotal();
        totalPrice.textContent = `₹${total.toFixed(2)}`;
    }
}

// Calculate Total
function calculateTotal() {
    return cart.reduce((total, item) => {
        const finalPrice = item.discount 
            ? item.price * (1 - item.discount / 100) 
            : item.price;
        return total + finalPrice * item.quantity;
    }, 0);
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart
function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Checkout
function openCheckout() {
    closeCart();
    
    const total = calculateTotal();
    checkoutTotal.textContent = `₹${total.toFixed(2)}`;
    subtotal.textContent = `₹${total.toFixed(2)}`;
    summaryTotal.textContent = `₹${total.toFixed(2)}`;

    summaryItems.innerHTML = cart.map(item => {
        const finalPrice = item.discount 
            ? item.price * (1 - item.discount / 100) 
            : item.price;

        return `
            <div class="summary-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${(finalPrice * item.quantity).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    checkoutModal.classList.add('active');
    checkoutOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Checkout
function closeCheckout() {
    checkoutModal.classList.remove('active');
    checkoutOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Checkout Form Submit
function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    closeCheckout();
    
    // Generate random order ID
    const randomOrderId = Math.random().toString(36).substr(2, 9).toUpperCase();
    orderId.textContent = randomOrderId;
    
    // Show success modal
    successModal.classList.add('active');
    successOverlay.classList.add('active');
    
    // Reset form
    checkoutForm.reset();
    
    // Clear cart after 3 seconds
    setTimeout(() => {
        successModal.classList.remove('active');
        successOverlay.classList.remove('active');
        document.body.style.overflow = '';
        cart = [];
        updateCart();
    }, 3000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    checkoutBtn.addEventListener('click', openCheckout);

    // Checkout
    closeCheckoutBtn.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', closeCheckout);
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        searchInputMobile.value = searchQuery;
        renderProducts();
    });

    searchInputMobile.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        searchInput.value = searchQuery;
        renderProducts();
    });

    // Category Filter
    categoryFilter.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-btn')) {
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            selectedCategory = e.target.dataset.category;
            renderProducts();
        }
    });

    // Success Modal Click Outside
    successOverlay.addEventListener('click', () => {
        successModal.classList.remove('active');
        successOverlay.classList.remove('active');
        document.body.style.overflow = '';
        cart = [];
        updateCart();
    });
}

// Initialize App
init();
