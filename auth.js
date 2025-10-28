// Authentication and Login Functionality

class AuthManager {
    constructor() {
        this.loginModal = document.getElementById('login-modal');
        this.loginBtn = document.getElementById('login-btn');
        this.modalClose = document.getElementById('modal-close');
        this.authTabs = document.querySelectorAll('.auth-tab');
        this.loginForm = document.getElementById('login-form');
        this.signupForm = document.getElementById('signup-form');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupFormValidation();
    }
    
    setupEventListeners() {
        // Login button click
        if (this.loginBtn) {
            this.loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLoginModal();
            });
        }
        
        // Modal close
        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => {
                this.hideLoginModal();
            });
        }
        
        // Close modal when clicking outside
        if (this.loginModal) {
            this.loginModal.addEventListener('click', (e) => {
                if (e.target === this.loginModal) {
                    this.hideLoginModal();
                }
            });
        }
        
        // Auth tab switching
        this.authTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchAuthTab(tab.dataset.tab);
            });
        });
        
        // Form submissions
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e);
            });
        }
        
        if (this.signupForm) {
            this.signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup(e);
            });
        }
    }
    
    setupFormValidation() {
        // Real-time validation for email fields
        const emailInputs = document.querySelectorAll('input[type="email"]');
        emailInputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateEmail(input);
            });
        });
        
        // Real-time validation for password fields
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        passwordInputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validatePassword(input);
            });
        });
    }
    
    showLoginModal() {
        if (this.loginModal) {
            this.loginModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Focus on first input
            const firstInput = this.loginModal.querySelector('input');
            if (firstInput) {
                setTimeout(() => firstInput.focus(), 100);
            }
        }
    }
    
    hideLoginModal() {
        if (this.loginModal) {
            this.loginModal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset forms
            this.resetForms();
        }
    }
    
    switchAuthTab(tabName) {
        // Update tab appearance
        this.authTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });
        
        // Show/hide forms
        if (tabName === 'login') {
            this.loginForm.style.display = 'block';
            this.signupForm.style.display = 'none';
        } else {
            this.loginForm.style.display = 'none';
            this.signupForm.style.display = 'block';
        }
    }
    
    handleLogin(e) {
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        
        // Validate inputs
        if (!this.validateEmail(document.getElementById('email'))) return;
        if (!this.validatePassword(document.getElementById('password'))) return;
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
        submitBtn.disabled = true;
        
        // Simulate login process
        setTimeout(() => {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            this.showSuccessMessage('Login successful! Welcome back.');
            
            // Hide modal
            this.hideLoginModal();
            
            // Update login button to show user is logged in
            this.updateLoginButton(true, email);
            
        }, 2000);
    }
    
    handleSignup(e) {
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');
        
        // Validate inputs
        if (!this.validateName(document.getElementById('signup-name'))) return;
        if (!this.validateEmail(document.getElementById('signup-email'))) return;
        if (!this.validatePassword(document.getElementById('signup-password'))) return;
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        submitBtn.disabled = true;
        
        // Simulate signup process
        setTimeout(() => {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            this.showSuccessMessage('Account created successfully! Welcome to EzyExplorer.');
            
            // Hide modal
            this.hideLoginModal();
            
            // Update login button to show user is logged in
            this.updateLoginButton(true, email);
            
        }, 2000);
    }
    
    validateEmail(input) {
        const email = input.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            this.showFieldError(input, 'Email is required');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            this.showFieldError(input, 'Please enter a valid email address');
            return false;
        }
        
        this.clearFieldError(input);
        return true;
    }
    
    validatePassword(input) {
        const password = input.value;
        
        if (!password) {
            this.showFieldError(input, 'Password is required');
            return false;
        }
        
        if (password.length < 6) {
            this.showFieldError(input, 'Password must be at least 6 characters');
            return false;
        }
        
        this.clearFieldError(input);
        return true;
    }
    
    validateName(input) {
        const name = input.value.trim();
        
        if (!name) {
            this.showFieldError(input, 'Name is required');
            return false;
        }
        
        if (name.length < 2) {
            this.showFieldError(input, 'Name must be at least 2 characters');
            return false;
        }
        
        this.clearFieldError(input);
        return true;
    }
    
    showFieldError(input, message) {
        this.clearFieldError(input);
        
        input.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        
        input.parentNode.appendChild(errorDiv);
    }
    
    clearFieldError(input) {
        input.classList.remove('error');
        
        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }
    
    resetForms() {
        // Reset all form inputs
        const inputs = this.loginModal.querySelectorAll('input');
        inputs.forEach(input => {
            input.value = '';
            this.clearFieldError(input);
        });
        
        // Reset to login tab
        this.switchAuthTab('login');
    }
    
    showSuccessMessage(message) {
        // Create success notification
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    updateLoginButton(isLoggedIn, email = '') {
        if (isLoggedIn) {
            this.loginBtn.innerHTML = `
                <i class="fas fa-user-check"></i>
                <span>${email.split('@')[0]}</span>
            `;
            this.loginBtn.onclick = () => {
                this.handleLogout();
            };
        } else {
            this.loginBtn.innerHTML = `
                <i class="fas fa-user"></i>
                <span>Login</span>
            `;
            this.loginBtn.onclick = () => {
                this.showLoginModal();
            };
        }
    }
    
    handleLogout() {
        // Show confirmation
        if (confirm('Are you sure you want to logout?')) {
            this.updateLoginButton(false);
            this.showSuccessMessage('You have been logged out successfully.');
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AuthManager();
});

// Export for use in other modules
window.AuthManager = AuthManager;