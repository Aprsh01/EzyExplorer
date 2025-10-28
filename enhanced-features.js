// Enhanced Features - Modern Functionality

// Dark Mode Manager
class DarkModeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.applyTheme(this.currentTheme);
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (this.themeToggle) {
            const icon = this.themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }
}

// Enhanced Search Manager
class SearchManager {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.searchBtn = document.getElementById('search-btn');
        this.filterChips = document.querySelectorAll('.filter-chip');
        this.activeFilters = new Set();
        this.init();
    }
    
    init() {
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => this.handleSearch());
        }
        
        if (this.searchInput) {
            this.searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleSearch();
            });
            
            // Real-time search
            this.searchInput.addEventListener('input', () => this.handleRealTimeSearch());
        }
        
        this.filterChips.forEach(chip => {
            chip.addEventListener('click', () => this.toggleFilter(chip));
        });
    }
    
    toggleFilter(chip) {
        const filter = chip.dataset.filter;
        chip.classList.toggle('active');
        
        if (chip.classList.contains('active')) {
            this.activeFilters.add(filter);
        } else {
            this.activeFilters.delete(filter);
        }
        
        this.handleSearch();
    }
    
    handleSearch() {
        if (!this.searchInput) return;
        
        const query = this.searchInput.value.trim();
        const filters = Array.from(this.activeFilters);
        
        // Show loading state
        this.showSearchLoading();
        
        // Simulate search (in real app, this would be an API call)
        setTimeout(() => {
            this.displaySearchResults(query, filters);
        }, 500);
    }
    
    handleRealTimeSearch() {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            if (this.searchInput.value.trim().length >= 2) {
                this.handleSearch();
            }
        }, 300);
    }
    
    showSearchLoading() {
        const grid = document.getElementById('destinations-grid');
        if (grid) {
            grid.innerHTML = `
                <div class="loading-skeleton" style="height: 300px;"></div>
                <div class="loading-skeleton" style="height: 300px;"></div>
                <div class="loading-skeleton" style="height: 300px;"></div>
            `;
        }
    }
    
    displaySearchResults(query, filters) {
        // This would filter the actual destinations
        console.log('Searching for:', query, 'with filters:', filters);
        
        // Show notification
        this.showNotification(`Found results for "${query}"`, 'success');
        
        // Trigger explore.js to re-render with filters
        if (window.explore && window.explore.filterDestinations) {
            window.explore.filterDestinations(query, filters);
        }
    }
    
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Wishlist Manager
class WishlistManager {
    constructor() {
        this.wishlistBtn = document.getElementById('wishlist-btn');
        this.wishlistModal = document.getElementById('wishlist-modal');
        this.wishlistModalClose = document.getElementById('wishlist-modal-close');
        this.wishlistCount = document.getElementById('wishlist-count');
        this.wishlistItems = document.getElementById('wishlist-items');
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.init();
    }
    
    init() {
        this.updateWishlistCount();
        
        if (this.wishlistBtn) {
            this.wishlistBtn.addEventListener('click', () => this.openModal());
        }
        
        if (this.wishlistModalClose) {
            this.wishlistModalClose.addEventListener('click', () => this.closeModal());
        }
        
        if (this.wishlistModal) {
            this.wishlistModal.addEventListener('click', (e) => {
                if (e.target === this.wishlistModal) this.closeModal();
            });
        }
    }
    
    addToWishlist(destination) {
        if (!this.wishlist.find(item => item.id === destination.id)) {
            this.wishlist.push(destination);
            localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
            this.updateWishlistCount();
            this.showNotification(`${destination.name} added to wishlist!`);
            return true;
        }
        return false;
    }
    
    removeFromWishlist(id) {
        this.wishlist = this.wishlist.filter(item => item.id !== id);
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
        this.updateWishlistCount();
        this.renderWishlist();
    }
    
    updateWishlistCount() {
        if (this.wishlistCount) {
            this.wishlistCount.textContent = this.wishlist.length;
            this.wishlistCount.style.display = this.wishlist.length > 0 ? 'flex' : 'none';
        }
    }
    
    openModal() {
        if (this.wishlistModal) {
            this.wishlistModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            this.renderWishlist();
        }
    }
    
    closeModal() {
        if (this.wishlistModal) {
            this.wishlistModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    renderWishlist() {
        if (!this.wishlistItems) return;
        
        if (this.wishlist.length === 0) {
            this.wishlistItems.innerHTML = `
                <div class="empty-wishlist">
                    <i class="fas fa-heart-broken"></i>
                    <p>Your wishlist is empty</p>
                    <p class="empty-subtitle">Start adding destinations you'd like to visit!</p>
                </div>
            `;
            return;
        }
        
        this.wishlistItems.innerHTML = this.wishlist.map(item => `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                <div class="wishlist-item-content">
                    <div class="wishlist-item-title">${item.name}</div>
                    <div class="wishlist-item-location">
                        <i class="fas fa-map-marker-alt"></i> ${item.location}
                    </div>
                    <div class="wishlist-item-actions">
                        <button class="wishlist-view-btn" onclick="window.location.hash='explore'">View Details</button>
                        <button class="wishlist-remove-btn" onclick="wishlistManager.removeFromWishlist(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-heart"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Scroll to Top
class ScrollToTop {
    constructor() {
        this.button = document.getElementById('scroll-to-top');
        this.init();
    }
    
    init() {
        if (this.button) {
            this.button.addEventListener('click', () => this.scrollToTop());
        }
        
        window.addEventListener('scroll', () => this.updateButtonVisibility());
    }
    
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    updateButtonVisibility() {
        if (this.button) {
            if (window.scrollY > 300) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }
    }
}

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.darkModeManager = new DarkModeManager();
    window.searchManager = new SearchManager();
    window.wishlistManager = new WishlistManager();
    window.scrollToTop = new ScrollToTop();
});

// Export for use in other scripts
window.EnhancedFeatures = {
    DarkModeManager,
    SearchManager,
    WishlistManager,
    ScrollToTop
};
