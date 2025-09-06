const products = [
    {
        id: 1,
        name: "Ethiopian Yirgacheffe",
        description: "Bright and floral with notes of bergamot, jasmine, and citrus. Light roast.",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "single-origin"
    },
    {
        id: 2,
        name: "Colombian Supremo",
        description: "Rich and balanced with caramel sweetness and medium body. Medium roast.",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    },
    {
        id: 3,
        name: "Guatemala Antigua",
        description: "Full-bodied with chocolate notes and a smooth finish. Medium-dark roast.",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "single-origin"
    },
    {
        id: 4,
        name: "Brazilian Santos",
        description: "Nutty and smooth with low acidity. Perfect for espresso. Dark roast.",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    },
    {
        id: 5,
        name: "Costa Rican Tarrazu",
        description: "Bright acidity with honey sweetness and citrus notes. Light-medium roast.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "single-origin"
    },
    {
        id: 6,
        name: "Sumatra Mandheling",
        description: "Earthy and full-bodied with low acidity and herbal notes. Dark roast.",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    },
    {
        id: 7,
        name: "Kenyan AA",
        description: "Bright and complex with berry notes and wine-like acidity. Light roast.",
        price: 21.99,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "single-origin"
    },
    {
        id: 8,
        name: "Peruvian Organic",
        description: "Smooth and mild with nutty undertones and clean finish. Medium roast.",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    },
    {
        id: 9,
        name: "Morning Blend",
        description: "Perfect breakfast blend with balanced acidity and smooth finish. Medium roast.",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "blend"
    },
    {
        id: 10,
        name: "Espresso Supreme",
        description: "Rich and bold blend perfect for espresso shots. Dark roast.",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "blend"
    },
    {
        id: 11,
        name: "Decaf Swiss Water",
        description: "Naturally decaffeinated with full flavor preserved. Medium roast.",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "decaf"
    },
    {
        id: 12,
        name: "French Roast",
        description: "Deep, smoky flavor with low acidity. Very dark roast.",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    },
    {
        id: 13,
        name: "Hazelnut Cream",
        description: "Smooth blend with natural hazelnut flavor notes. Medium roast.",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "flavored"
    },
    {
        id: 14,
        name: "Vanilla Dream",
        description: "Delicate vanilla notes with smooth, creamy finish. Light-medium roast.",
        price: 17.99,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "flavored"
    },
    {
        id: 15,
        name: "Caramel Macchiato",
        description: "Rich caramel sweetness with velvety smooth texture. Medium roast.",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "flavored"
    },
    {
        id: 16,
        name: "Organic Fair Trade",
        description: "Certified organic and fair trade blend. Medium roast.",
        price: 20.99,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "organic"
    },
    {
        id: 17,
        name: "Jamaican Blue Mountain",
        description: "Premium single-origin with mild, smooth flavor. Medium roast.",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "premium"
    },
    {
        id: 18,
        name: "Kona Extra Fancy",
        description: "Hawaiian single-origin with bright, clean flavor. Medium roast.",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "premium"
    },
    {
        id: 19,
        name: "Cold Brew Blend",
        description: "Specially crafted for cold brewing with low acidity. Medium-dark roast.",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "recommended",
        type: "blend"
    },
    {
        id: 20,
        name: "Italian Roast",
        description: "Traditional Italian-style dark roast with bold flavor. Dark roast.",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "popular",
        type: "single-origin"
    }
];

class Cart {
    constructor() {
        this.items = this.loadFromStorage();
        this.updateCartBadge();
        this.updateCartDisplay();
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveToStorage();
        this.updateCartBadge();
        this.updateCartDisplay();
        this.showNotification(`${product.name} added to cart!`);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartBadge();
        this.updateCartDisplay();
    }

    updateQuantity(productId, change) {
        const item = this.items.find(item => item.id === productId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveToStorage();
                this.updateCartBadge();
                this.updateCartDisplay();
            }
        }
    }

    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateCartBadge();
        this.updateCartDisplay();
        this.showNotification('Cart cleared!');
    }

    getTotalQuantity() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        const quantity = this.getTotalQuantity();
        badge.textContent = quantity;
        badge.style.display = quantity > 0 ? 'block' : 'none';
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        cartItems.innerHTML = '';
        
        if (this.items.length === 0) {
            const emptyMessage = document.createElement('p');
            emptyMessage.style.cssText = 'text-align: center; color: #666; padding: 2rem;';
            emptyMessage.textContent = 'Your cart is empty';
            cartItems.appendChild(emptyMessage);
        } else {
            this.items.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.className = 'cart-item fade-in';
                
                const img = document.createElement('img');
                img.src = item.image;
                img.alt = item.name;
                
                const detailsDiv = document.createElement('div');
                detailsDiv.className = 'cart-item-details';
                
                const titleDiv = document.createElement('div');
                titleDiv.className = 'cart-item-title';
                titleDiv.textContent = item.name;
                
                const priceDiv = document.createElement('div');
                priceDiv.className = 'cart-item-price';
                priceDiv.textContent = `$${item.price.toFixed(2)}`;
                
                detailsDiv.appendChild(titleDiv);
                detailsDiv.appendChild(priceDiv);
                
                const controlsDiv = document.createElement('div');
                controlsDiv.className = 'cart-item-controls';
                
                const decreaseBtn = document.createElement('button');
                decreaseBtn.className = 'quantity-btn';
                decreaseBtn.textContent = '-';
                decreaseBtn.addEventListener('click', () => this.updateQuantity(item.id, -1));
                
                const quantitySpan = document.createElement('span');
                quantitySpan.className = 'quantity-display';
                quantitySpan.textContent = item.quantity;
                
                const increaseBtn = document.createElement('button');
                increaseBtn.className = 'quantity-btn';
                increaseBtn.textContent = '+';
                increaseBtn.addEventListener('click', () => this.updateQuantity(item.id, 1));
                
                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove-item';
                removeBtn.textContent = '×';
                removeBtn.addEventListener('click', () => this.removeItem(item.id));
                
                controlsDiv.appendChild(decreaseBtn);
                controlsDiv.appendChild(quantitySpan);
                controlsDiv.appendChild(increaseBtn);
                controlsDiv.appendChild(removeBtn);
                
                cartItemDiv.appendChild(img);
                cartItemDiv.appendChild(detailsDiv);
                cartItemDiv.appendChild(controlsDiv);
                
                cartItems.appendChild(cartItemDiv);
            });
        }
        
        cartTotal.textContent = `$${this.getTotalPrice().toFixed(2)}`;
    }


    saveToStorage() {
        localStorage.setItem('coffeeCart', JSON.stringify(this.items));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('coffeeCart');
        return saved ? JSON.parse(saved) : [];
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

class ProductManager {
    constructor() {
        this.filteredProducts = [...products];
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.renderProducts();
        this.renderFilterButtons();
    }

    filterProducts(searchTerm, filterType = 'all') {
        this.currentSearch = searchTerm;
        this.currentFilter = filterType;
        
        this.filteredProducts = products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                product.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = filterType === 'all' || product.type === filterType;
            return matchesSearch && matchesFilter;
        });
        
        this.renderProducts();
        this.updateFilterButtons();
    }

    renderFilterButtons() {
        const filterContainer = document.getElementById('filterButtons');
        const filterTypes = [
            { id: 'all', label: 'All Products', icon: 'fas fa-coffee' },
            { id: 'single-origin', label: 'Single Origin', icon: 'fas fa-map-marker-alt' },
            { id: 'blend', label: 'Blends', icon: 'fas fa-layer-group' },
            { id: 'flavored', label: 'Flavored', icon: 'fas fa-star' },
            { id: 'decaf', label: 'Decaf', icon: 'fas fa-leaf' },
            { id: 'organic', label: 'Organic', icon: 'fas fa-seedling' },
            { id: 'premium', label: 'Premium', icon: 'fas fa-crown' }
        ];

        filterContainer.innerHTML = '';

        filterTypes.forEach(filter => {
            const button = document.createElement('button');
            button.className = `filter-btn ${filter.id === 'all' ? 'active' : ''}`;
            button.addEventListener('click', () => this.filterProducts(this.currentSearch, filter.id));

            const icon = document.createElement('i');
            icon.className = filter.icon;

            const span = document.createElement('span');
            span.textContent = filter.label;

            button.appendChild(icon);
            button.appendChild(span);
            filterContainer.appendChild(button);
        });
    }

    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.onclick.toString().includes(`'${this.currentFilter}'`)) {
                btn.classList.add('active');
            }
        });
    }

    renderProducts() {
        const recommendedProducts = document.getElementById('recommendedProducts');
        const popularProducts = document.getElementById('popularProducts');
        
        const recommended = this.filteredProducts.filter(product => product.category === 'recommended');
        const popular = this.filteredProducts.filter(product => product.category === 'popular');
        
        recommendedProducts.innerHTML = '';
        popularProducts.innerHTML = '';

        const recommendedSection = document.querySelector('.product-section:first-of-type');
        const popularSection = document.querySelector('.product-section:last-of-type');
        
        if (recommended.length === 0) {
            recommendedSection.style.display = 'none';
        } else {
            recommendedSection.style.display = 'block';
            recommended.forEach(product => {
                const productCard = this.createProductCard(product);
                recommendedProducts.appendChild(productCard);
            });
        }
        
        if (popular.length === 0) {
            popularSection.style.display = 'none';
        } else {
            popularSection.style.display = 'block';
            popular.forEach(product => {
                const productCard = this.createProductCard(product);
                popularProducts.appendChild(productCard);
            });
        }

        if (this.filteredProducts.length === 0) {
            const noProductsDiv = document.createElement('div');
            noProductsDiv.className = 'no-products';

            const icon = document.createElement('i');
            icon.className = 'fas fa-search';

            const heading = document.createElement('h3');
            heading.textContent = 'No products found';

            const paragraph = document.createElement('p');
            paragraph.textContent = 'Try adjusting your search or filter criteria';

            noProductsDiv.appendChild(icon);
            noProductsDiv.appendChild(heading);
            noProductsDiv.appendChild(paragraph);

            recommendedProducts.appendChild(noProductsDiv);
            popularProducts.innerHTML = '';
            recommendedSection.style.display = 'block';
            popularSection.style.display = 'none';
        }
    }

    createProductCard(product) {
        const typeLabels = {
            'single-origin': 'Single Origin',
            'blend': 'Blend',
            'flavored': 'Flavored',
            'decaf': 'Decaf',
            'organic': 'Organic',
            'premium': 'Premium'
        };

        const productCard = document.createElement('div');
        productCard.className = 'product-card fade-in';

        const badge = document.createElement('div');
        badge.className = 'product-badge';
        badge.textContent = typeLabels[product.type];

        const image = document.createElement('img');
        image.src = product.image;
        image.alt = product.name;
        image.className = 'product-image';

        const productInfo = document.createElement('div');
        productInfo.className = 'product-info';

        const title = document.createElement('h3');
        title.className = 'product-title';
        title.textContent = product.name;

        const description = document.createElement('p');
        description.className = 'product-description';
        description.textContent = product.description;

        const price = document.createElement('div');
        price.className = 'product-price';
        price.textContent = `$${product.price.toFixed(2)}`;

        const addToCartBtn = document.createElement('button');
        addToCartBtn.className = 'add-to-cart-btn';
        addToCartBtn.textContent = 'Add to Cart';
        addToCartBtn.addEventListener('click', () => cart.addItem(product));

        productInfo.appendChild(title);
        productInfo.appendChild(description);
        productInfo.appendChild(price);
        productInfo.appendChild(addToCartBtn);

        productCard.appendChild(badge);
        productCard.appendChild(image);
        productCard.appendChild(productInfo);

        return productCard;
    }
}

class CartSidebar {
    constructor() {
        this.isOpen = false;
        this.setupEventListeners();
    }

    setupEventListeners() {
        const cartButton = document.getElementById('cartButton');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');
        const clearCart = document.getElementById('clearCart');

        cartButton.addEventListener('click', () => this.open());
        closeCart.addEventListener('click', () => this.close());
        overlay.addEventListener('click', () => this.close());
        clearCart.addEventListener('click', () => {
            cart.clearCart();
            this.close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    open() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        
        sidebar.classList.add('open');
        overlay.classList.add('active');
        this.isOpen = true;
        
        document.body.style.overflow = 'hidden';
    }

    close() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        this.isOpen = false;
        
        document.body.style.overflow = '';
    }
}

class SearchManager {
    constructor() {
        this.setupSearch();
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.trim();
            productManager.filterProducts(searchTerm, productManager.currentFilter);
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                productManager.filterProducts('', productManager.currentFilter);
            }
        });
    }
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    yearElement.textContent = new Date().getFullYear();
}


document.addEventListener('DOMContentLoaded', () => {
    window.cart = new Cart();
    window.productManager = new ProductManager();
    window.cartSidebar = new CartSidebar();
    window.searchManager = new SearchManager();
    
    updateCurrentYear();
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .product-section').forEach(el => {
        observer.observe(el);
    });
    
    console.log('Coffee Shop Application initialized successfully!');
});
