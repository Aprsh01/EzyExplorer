// Enhanced Explore Section with Online Images and Limited Initial Display

class ExploreManager {
    constructor() {
        this.filterTabs = document.querySelectorAll('.filter-tab');
        this.destinationsGrid = document.getElementById('destinations-grid');
        this.viewMoreBtn = document.getElementById('view-more-btn');
        this.currentCategory = 'states';
        this.visibleCount = 6; // Show only 6 items initially
        this.isLoading = false;
        
        // Comprehensive destination data with online images
        this.destinationsData = {
            states: [
                { 
                    name: 'Kerala', 
                    description: 'Backwaters, beaches, and Ayurveda - God\'s Own Country', 
                    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=400&h=250&fit=crop', 
                    rating: 4.9, 
                    eco: true 
                },
                { 
                    name: 'Rajasthan', 
                    description: 'Deserts, palaces, and royal heritage - The Land of Kings', 
                    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop', 
                    rating: 4.9, 
                    eco: false 
                },
                { 
                    name: 'Himachal Pradesh', 
                    description: 'Snow-capped mountains and adventure - The Land of Gods', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 4.9, 
                    eco: true 
                },
                { 
                    name: 'Goa', 
                    description: 'Beaches, nightlife, and Portuguese heritage', 
                    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=250&fit=crop', 
                    rating: 4.8, 
                    eco: true 
                },
                { 
                    name: 'Karnataka', 
                    description: 'IT hub with ancient temples and rich culture', 
                    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=250&fit=crop', 
                    rating: 4.8, 
                    eco: true 
                },
                { 
                    name: 'Tamil Nadu', 
                    description: 'Temples, beaches, and classical dance traditions', 
                    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=400&h=250&fit=crop', 
                    rating: 4.8, 
                    eco: true 
                },
                { 
                    name: 'Maharashtra', 
                    description: 'Bollywood, beaches, and historic forts', 
                    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=400&h=250&fit=crop', 
                    rating: 4.7, 
                    eco: false 
                },
                { 
                    name: 'Uttar Pradesh', 
                    description: 'Taj Mahal and spiritual sites - Heart of India', 
                    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop', 
                    rating: 4.7, 
                    eco: false 
                },
                { 
                    name: 'West Bengal', 
                    description: 'Cultural capital and Sundarbans mangrove forest', 
                    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=400&h=250&fit=crop', 
                    rating: 4.6, 
                    eco: true 
                },
                { 
                    name: 'Gujarat', 
                    description: 'Business hub with rich heritage and wildlife', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 4.6, 
                    eco: false 
                }
            ],
            mountains: [
                { 
                    name: 'Himalayas', 
                    description: 'The roof of the world - highest mountain range on Earth', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 5.0, 
                    eco: true 
                },
                { 
                    name: 'Western Ghats', 
                    description: 'Biodiversity hotspot mountains with lush forests', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 4.8, 
                    eco: true 
                },
                { 
                    name: 'Nilgiri Hills', 
                    description: 'Blue mountains beauty with tea plantations', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 4.7, 
                    eco: true 
                },
                { 
                    name: 'Aravalli Range', 
                    description: 'Oldest fold mountains with ancient history', 
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop', 
                    rating: 4.4, 
                    eco: true 
                },
                { name: 'Makalu', description: 'Great black mountain', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Cho Oyu', description: 'Turquoise goddess peak', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Dhaulagiri I', description: 'White mountain beauty', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: true },
                { name: 'Manaslu', description: 'Mountain of the spirit', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Nanga Parbat', description: 'Naked mountain challenge', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: true },
                { name: 'Annapurna I', description: 'Goddess of nourishment', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Western Ghats', description: 'Biodiversity hotspot mountains', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Eastern Ghats', description: 'Ancient mountain ranges', image: 'Css/images/Pic2.png', rating: 4.5, eco: true },
                { name: 'Aravalli Range', description: 'Oldest fold mountains', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: true },
                { name: 'Vindhya Range', description: 'Central Indian mountains', image: 'Css/images/Pic2.png', rating: 4.3, eco: true },
                { name: 'Satpura Range', description: 'Seven folds mountain', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: true },
                { name: 'Nilgiri Hills', description: 'Blue mountains beauty', image: 'Css/images/Pic2.png', rating: 4.7, eco: true },
                { name: 'Cardamom Hills', description: 'Spice mountain ranges', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: true },
                { name: 'Khasi Hills', description: 'Living root bridge mountains', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Garo Hills', description: 'Tribal mountain heritage', image: 'Css/images/Pic1.jpg', rating: 4.5, eco: true },
                { name: 'Jaintia Hills', description: 'Limestone mountain beauty', image: 'Css/images/Pic2.png', rating: 4.4, eco: true },
                { name: 'Patkai Range', description: 'Eastern border mountains', image: 'Css/images/Pic1.jpg', rating: 4.3, eco: true },
                { name: 'Zanskar Range', description: 'High altitude adventure', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Pir Panjal Range', description: 'Mountain of the fairies', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: true },
                { name: 'Dhauladhar Range', description: 'White ridge mountains', image: 'Css/images/Pic2.png', rating: 4.6, eco: true },
                { name: 'Himalayas', description: 'Roof of the world', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: true },
                { name: 'Karakoram Range', description: 'Mighty mountain fortress', image: 'Css/images/Pic2.png', rating: 4.9, eco: true },
                { name: 'Ladakh Range', description: 'High altitude beauty', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Pir Panjal', description: 'Beautiful mountain range', image: 'Css/images/Pic2.png', rating: 4.7, eco: true }
            ],
            beaches: [
                { name: 'Calangute Beach, Goa', description: 'Queen of beaches with water sports', image: 'Css/images/Pic2.png', rating: 4.8, eco: false },
                { name: 'Baga Beach, Goa', description: 'Party beach with nightlife', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: false },
                { name: 'Anjuna Beach, Goa', description: 'Flea market and trance parties', image: 'Css/images/Pic2.png', rating: 4.6, eco: false },
                { name: 'Palolem Beach, Goa', description: 'Crescent-shaped paradise', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: true },
                { name: 'Radhanagar Beach, Andaman', description: 'Asia\'s best beach', image: 'Css/images/Pic2.png', rating: 5.0, eco: true },
                { name: 'Vijaynagar Beach, Andaman', description: 'Longest beach in India', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: true },
                { name: 'Elephant Beach, Andaman', description: 'Snorkeling paradise', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Kovalam Beach, Kerala', description: 'Three crescent beaches', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: true },
                { name: 'Varkala Beach, Kerala', description: 'Cliff beach with mineral springs', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Cherai Beach, Kerala', description: 'Golden beach with backwaters', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: true },
                { name: 'Marina Beach, Chennai', description: 'Longest urban beach', image: 'Css/images/Pic2.png', rating: 4.5, eco: false },
                { name: 'Mahabalipuram Beach, Tamil Nadu', description: 'Heritage beach with temples', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: true },
                { name: 'Puri Beach, Odisha', description: 'Golden beach with temples', image: 'Css/images/Pic2.png', rating: 4.6, eco: false },
                { name: 'Gopalpur Beach, Odisha', description: 'Historical port beach', image: 'Css/images/Pic1.jpg', rating: 4.5, eco: false },
                { name: 'Digha Beach, West Bengal', description: 'Bengal\'s seaside resort', image: 'Css/images/Pic2.png', rating: 4.4, eco: false },
                { name: 'Mandarmani Beach, West Bengal', description: 'Long drive beach', image: 'Css/images/Pic1.jpg', rating: 4.3, eco: false },
                { name: 'Juhu Beach, Mumbai', description: 'Bollywood\'s favorite beach', image: 'Css/images/Pic2.png', rating: 4.2, eco: false },
                { name: 'Alibaug Beach, Maharashtra', description: 'Weekend getaway beach', image: 'Css/images/Pic1.jpg', rating: 4.5, eco: true },
                { name: 'Ganpatipule Beach, Maharashtra', description: 'Temple beach with white sand', image: 'Css/images/Pic2.png', rating: 4.6, eco: true },
                { name: 'Tarkarli Beach, Maharashtra', description: 'Coral beach paradise', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: true },
                { name: 'Lakshadweep Islands', description: 'Coral atoll paradise', image: 'Css/images/Pic2.png', rating: 4.9, eco: true },
                { name: 'Minicoy Island, Lakshadweep', description: 'Southernmost coral island', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Bangaram Island, Lakshadweep', description: 'Teardrop island beauty', image: 'Css/images/Pic2.png', rating: 4.9, eco: true },
                { name: 'Kadmat Island, Lakshadweep', description: 'Longest coral island', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Diu Beach, Gujarat', description: 'Portuguese heritage beach', image: 'Css/images/Pic2.png', rating: 4.5, eco: true },
                { name: 'Dwarka Beach, Gujarat', description: 'Sacred beach with temple', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: false },
                { name: 'Gokarna Beach, Karnataka', description: 'Pilgrimage beach town', image: 'Css/images/Pic2.png', rating: 4.6, eco: true },
                { name: 'Udupi Beach, Karnataka', description: 'Temple beach with culture', image: 'Css/images/Pic1.jpg', rating: 4.5, eco: true },
                { name: 'Malpe Beach, Karnataka', description: 'Fishing harbor beach', image: 'Css/images/Pic2.png', rating: 4.4, eco: true },
                { name: 'Rushikonda Beach, Andhra Pradesh', description: 'Golden beach with hills', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: true },
                { name: 'Ramakrishna Beach, Andhra Pradesh', description: 'City beach with monuments', image: 'Css/images/Pic2.png', rating: 4.5, eco: false }
            ],
            heritage: [
                { name: 'Taj Mahal, Agra', description: 'Monument of eternal love', image: 'Css/images/Pic1.jpg', rating: 5.0, eco: false },
                { name: 'Red Fort, Delhi', description: 'Mughal imperial fortress', image: 'Css/images/Pic2.png', rating: 4.8, eco: false },
                { name: 'Qutub Minar, Delhi', description: 'Tallest brick minaret', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: false },
                { name: 'Hampi, Karnataka', description: 'Ruins of Vijayanagara Empire', image: 'Css/images/Pic2.png', rating: 4.9, eco: true },
                { name: 'Khajuraho, Madhya Pradesh', description: 'Temples of love and passion', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Konark Sun Temple, Odisha', description: 'Chariot of the Sun God', image: 'Css/images/Pic2.png', rating: 4.7, eco: true },
                { name: 'Ajanta Caves, Maharashtra', description: 'Ancient Buddhist cave paintings', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: true },
                { name: 'Ellora Caves, Maharashtra', description: 'Rock-cut cave temples', image: 'Css/images/Pic2.png', rating: 4.8, eco: true },
                { name: 'Fatehpur Sikri, Uttar Pradesh', description: 'Ghost city of Akbar', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: false },
                { name: 'Sanchi Stupa, Madhya Pradesh', description: 'Ancient Buddhist monument', image: 'Css/images/Pic2.png', rating: 4.7, eco: true },
                { name: 'Bodh Gaya, Bihar', description: 'Enlightenment of Buddha', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: false },
                { name: 'Sarnath, Uttar Pradesh', description: 'First sermon of Buddha', image: 'Css/images/Pic2.png', rating: 4.6, eco: false },
                { name: 'Varanasi, Uttar Pradesh', description: 'Oldest living city', image: 'Css/images/Pic1.jpg', rating: 4.9, eco: false },
                { name: 'Udaipur, Rajasthan', description: 'City of lakes and palaces', image: 'Css/images/Pic2.png', rating: 4.8, eco: false },
                { name: 'Jaipur, Rajasthan', description: 'Pink city with royal heritage', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: false },
                { name: 'Jaisalmer, Rajasthan', description: 'Golden city in the desert', image: 'Css/images/Pic2.png', rating: 4.8, eco: false },
                { name: 'Jodhpur, Rajasthan', description: 'Blue city with Mehrangarh Fort', image: 'Css/images/Pic1.jpg', rating: 4.7, eco: false },
                { name: 'Mysore, Karnataka', description: 'City of palaces and silk', image: 'Css/images/Pic2.png', rating: 4.6, eco: true },
                { name: 'Mahabalipuram, Tamil Nadu', description: 'Shore temple sculptures', image: 'Css/images/Pic1.jpg', rating: 4.8, eco: true },
                { name: 'Madurai, Tamil Nadu', description: 'Temple city with Meenakshi', image: 'Css/images/Pic2.png', rating: 4.7, eco: true },
                { name: 'Thanjavur, Tamil Nadu', description: 'Brihadeeswara Temple heritage', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: true },
                { name: 'Mamallapuram, Tamil Nadu', description: 'Ancient port city sculptures', image: 'Css/images/Pic2.png', rating: 4.5, eco: true },
                { name: 'Pattadakal, Karnataka', description: 'Chalukyan temple architecture', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: true },
                { name: 'Aihole, Karnataka', description: 'Cradle of Indian architecture', image: 'Css/images/Pic2.png', rating: 4.3, eco: true },
                { name: 'Badami, Karnataka', description: 'Cave temples of Chalukyas', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: true },
                { name: 'Belur, Karnataka', description: 'Hoysala temple architecture', image: 'Css/images/Pic2.png', rating: 4.5, eco: true },
                { name: 'Halebidu, Karnataka', description: 'Ancient Hoysala capital', image: 'Css/images/Pic1.jpg', rating: 4.4, eco: true },
                { name: 'Sravanabelagola, Karnataka', description: 'Giant Jain statue heritage', image: 'Css/images/Pic2.png', rating: 4.3, eco: true },
                { name: 'Puducherry', description: 'French colonial heritage', image: 'Css/images/Pic1.jpg', rating: 4.6, eco: true },
                { name: 'Kochi, Kerala', description: 'Portuguese and Dutch heritage', image: 'Css/images/Pic2.png', rating: 4.5, eco: true }
            ]
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadDestinations('states');
        this.setupSearchFunctionality();
        this.setupAnimations();
    }
    
    setupEventListeners() {
        // Filter tab clicks
        this.filterTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const category = e.target.closest('.filter-tab').getAttribute('data-category');
                this.switchCategory(category);
            });
        });
        
        // View more button
        if (this.viewMoreBtn) {
            this.viewMoreBtn.addEventListener('click', () => {
                this.loadMoreDestinations();
            });
        }
    }
    
    setupSearchFunctionality() {
        // Use existing search input from HTML
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');
        
        if (!searchInput || !searchBtn) {
            console.warn('Search elements not found');
            return;
        }
        
        // Search functionality
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.searchDestinations(e.target.value);
            }, 300);
        });
        
        searchBtn.addEventListener('click', () => {
            this.searchDestinations(searchInput.value);
        });
        
        // Also support Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchDestinations(searchInput.value);
            }
        });
    }
    
    setupAnimations() {
        // Add stagger animation to destination cards
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });
        
        // Observe destination cards
        document.querySelectorAll('.destination-card').forEach(card => {
            observer.observe(card);
        });
    }
    
    switchCategory(category) {
        if (this.currentCategory === category) return;
        
        // Update active tab
        this.filterTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-category') === category) {
                tab.classList.add('active');
            }
        });
        
        this.currentCategory = category;
        this.visibleCount = 6; // Reset to 6 items
        
        // Clear search
        const searchInput = document.getElementById('destination-search');
        if (searchInput) searchInput.value = '';
        
        // Load destinations with animation
        this.loadDestinations(category, true);
    }
    
    loadDestinations(category, animate = false) {
        const destinations = this.destinationsData[category] || [];
        const visibleDestinations = destinations.slice(0, this.visibleCount);
        
        if (animate) {
            this.animateOut(() => {
                this.renderDestinations(visibleDestinations);
                this.animateIn();
            });
        } else {
            this.renderDestinations(visibleDestinations);
        }
        
        this.updateViewMoreButton(destinations.length);
    }
    
    renderDestinations(destinations) {
        this.destinationsGrid.innerHTML = '';
        
        destinations.forEach((destination, index) => {
            const card = this.createDestinationCard(destination, index);
            this.destinationsGrid.appendChild(card);
        });
    }
    
    createDestinationCard(destination, index) {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="destination-image-container">
                <img src="${destination.image}" alt="${destination.name}" class="destination-image" loading="lazy">
                <div class="destination-overlay">
                    <div class="destination-rating">
                        <span class="stars">${'★'.repeat(Math.floor(destination.rating))}${'☆'.repeat(5 - Math.floor(destination.rating))}</span>
                        <span class="rating-number">${destination.rating}</span>
                    </div>
                    ${destination.eco ? '<div class="eco-badge">🌱 Eco-Friendly</div>' : ''}
                </div>
            </div>
            <div class="destination-content">
                <h3 class="destination-name">${destination.name}</h3>
                <p class="destination-description">${destination.description}</p>
                <div class="destination-actions">
                    <button class="btn-primary btn-sm" onclick="window.exploreManager.showDestinationDetails('${destination.name}')">
                        <i class="fas fa-eye"></i>
                        <span>Explore</span>
                    </button>
                    <button class="btn-secondary btn-sm wishlist-add-btn" data-destination='${JSON.stringify(destination)}'>
                        <i class="fas fa-heart"></i>
                        <span>Add to Wishlist</span>
                    </button>
                </div>
            </div>
        `;
        
        // Add wishlist button functionality
        const wishlistBtn = card.querySelector('.wishlist-add-btn');
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dest = JSON.parse(e.currentTarget.getAttribute('data-destination'));
                if (window.wishlistManager) {
                    const added = window.wishlistManager.addToWishlist({
                        id: index,
                        name: dest.name,
                        location: this.currentCategory,
                        image: dest.image,
                        rating: dest.rating
                    });
                    
                    if (added) {
                        wishlistBtn.innerHTML = '<i class="fas fa-check"></i><span>Added!</span>';
                        wishlistBtn.style.background = 'var(--success-color)';
                        setTimeout(() => {
                            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i><span>Add to Wishlist</span>';
                            wishlistBtn.style.background = '';
                        }, 2000);
                    }
                }
            });
        }
        
        // Add click event
        card.addEventListener('click', (e) => {
            if (!e.target.closest('button')) {
                this.showDestinationDetails(destination);
            }
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.classList.add('hover-lift');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hover-lift');
        });
        
        return card;
    }
    
    showDestinationDetails(destinationName) {
        // Find the destination object by name
        const allDestinations = Object.values(this.destinationsData).flat();
        const destination = allDestinations.find(dest => dest.name === destinationName);
        
        if (!destination) {
            console.error('Destination not found:', destinationName);
            return;
        }
        
        // Create modal for destination details
        const modal = document.createElement('div');
        modal.className = 'modal destination-modal active';
        modal.innerHTML = `
            <div class="modal-content destination-details">
                <div class="modal-header">
                    <h2 class="modal-title">${destination.name}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="destination-detail-image">
                        <img src="${destination.image}" alt="${destination.name}">
                        ${destination.eco ? '<div class="eco-badge-large">🌱 Eco-Friendly Destination</div>' : ''}
                    </div>
                    <div class="destination-detail-content">
                        <p class="destination-detail-description">${destination.description}</p>
                        <div class="destination-rating-detail">
                            <span class="stars">${'★'.repeat(Math.floor(destination.rating))}${'☆'.repeat(5 - Math.floor(destination.rating))}</span>
                            <span class="rating-number">${destination.rating}/5.0</span>
                        </div>
                        <div class="destination-features">
                            <div class="feature-tag">🏞️ Scenic Views</div>
                            <div class="feature-tag">📸 Photo Spot</div>
                            <div class="feature-tag">🎒 Adventure</div>
                            ${destination.eco ? '<div class="feature-tag eco-tag">🌱 Eco-Friendly</div>' : ''}
                        </div>
                        <div class="destination-actions-detail">
                            <button class="btn-primary">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Plan Visit</span>
                            </button>
                            <button class="btn-secondary">
                                <i class="fas fa-share"></i>
                                <span>Share</span>
                            </button>
                            <button class="btn-outline">
                                <i class="fas fa-users"></i>
                                <span>Find Local Buddy</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
    
    loadMoreDestinations() {
        const destinations = this.destinationsData[this.currentCategory] || [];
        this.visibleCount += 6; // Load 6 more items
        
        if (this.visibleCount >= destinations.length) {
            this.viewMoreBtn.style.display = 'none';
        }
        
        this.loadDestinations(this.currentCategory);
    }
    
    updateViewMoreButton(totalCount) {
        if (!this.viewMoreBtn) return;
        
        if (this.visibleCount >= totalCount) {
            this.viewMoreBtn.style.display = 'none';
        } else {
            this.viewMoreBtn.style.display = 'block';
            this.viewMoreBtn.innerHTML = `
                <span class="btn-text">View More (${totalCount - this.visibleCount} remaining)</span>
                <i class="fas fa-arrow-down"></i>
            `;
        }
    }
    
    searchDestinations(query) {
        if (!query.trim()) {
            this.loadDestinations(this.currentCategory);
            return;
        }
        
        const destinations = this.destinationsData[this.currentCategory] || [];
        const filteredDestinations = destinations.filter(dest => 
            dest.name.toLowerCase().includes(query.toLowerCase()) ||
            dest.description.toLowerCase().includes(query.toLowerCase())
        );
        
        this.renderDestinations(filteredDestinations.slice(0, this.visibleCount));
        this.updateViewMoreButton(filteredDestinations.length);
    }
    
    // Method for enhanced search manager integration
    filterDestinations(query, filters = []) {
        const destinations = this.destinationsData[this.currentCategory] || [];
        let filtered = destinations;
        
        // Apply text search
        if (query && query.trim()) {
            filtered = filtered.filter(dest => 
                dest.name.toLowerCase().includes(query.toLowerCase()) ||
                dest.description.toLowerCase().includes(query.toLowerCase())
            );
        }
        
        // Apply filters
        if (filters.length > 0) {
            filtered = filtered.filter(dest => {
                if (filters.includes('eco-friendly')) {
                    return dest.eco === true;
                }
                return true;
            });
        }
        
        this.renderDestinations(filtered.slice(0, this.visibleCount));
        this.updateViewMoreButton(filtered.length);
    }
    
    animateOut(callback) {
        const cards = this.destinationsGrid.children;
        Array.from(cards).forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-out');
            }, index * 50);
        });
        
        setTimeout(callback, cards.length * 50 + 200);
    }
    
    animateIn() {
        const cards = this.destinationsGrid.children;
        Array.from(cards).forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in-up');
            }, index * 100);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.exploreManager = new ExploreManager();
    window.explore = window.exploreManager; // Alias for compatibility
});

// Export for use in other modules
window.ExploreManager = ExploreManager;