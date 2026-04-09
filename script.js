// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and sections
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Smooth scroll to top of section
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Form handling
    const loginForm = document.querySelector('#login .auth-form');
    const signupForm = document.querySelector('#signup .auth-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }

    // Button click handlers
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Skip if it's a form submit button
            if (this.type === 'submit') return;
            
            // Add ripple effect
            createRipple(e, this);
            
            // Handle specific button actions
            handleButtonClick(this);
        });
    });

    // Add scroll animations
    window.addEventListener('scroll', handleScroll);
    
    // Initialize animations on load
    initializeAnimations();

    // Add direct button click handlers
    function addDirectButtonHandlers() {
        // Farmer section buttons
        const exploreResourcesBtn = document.querySelector('.resource-card:has(h3:contains("Farming Techniques")) .btn-outline');
        const viewSchemesBtn = document.querySelector('.resource-card:has(h3:contains("Government Schemes")) .btn-outline');
        const visitMarketplaceBtn = document.querySelector('.resource-card:has(h3:contains("Marketplace")) .btn-outline');
        const readStoriesBtn = document.querySelector('.resource-card:has(h3:contains("Success Stories")) .btn-outline');
        
        // Public section buttons
        const viewCampaignsBtn = document.querySelector('.public-card:has(h3:contains("Awareness Campaigns")) .btn-outline');
        const browseContentBtn = document.querySelector('.public-card:has(h3:contains("Articles & Videos")) .btn-outline');
        const joinDiscussionBtn = document.querySelector('.public-card:has(h3:contains("Discussion Forums")) .btn-outline');
        const getInvolvedBtn = document.querySelector('.public-card:has(h3:contains("Support Farming")) .btn-outline');
        
        // Add click listeners
        if (exploreResourcesBtn) exploreResourcesBtn.addEventListener('click', loadFarmerResources);
        if (viewSchemesBtn) viewSchemesBtn.addEventListener('click', loadGovernmentSchemes);
        if (visitMarketplaceBtn) visitMarketplaceBtn.addEventListener('click', loadMarketplace);
        if (readStoriesBtn) readStoriesBtn.addEventListener('click', loadSuccessStories);
        
        if (viewCampaignsBtn) viewCampaignsBtn.addEventListener('click', loadAwarenessCampaigns);
        if (browseContentBtn) browseContentBtn.addEventListener('click', loadPublicContent);
        if (joinDiscussionBtn) joinDiscussionBtn.addEventListener('click', loadPublicDiscussions);
        if (getInvolvedBtn) getInvolvedBtn.addEventListener('click', loadVolunteerOpportunities);
    }

    // Alternative simpler approach - add by text content
    function addButtonHandlersByContent() {
        const buttons = document.querySelectorAll('.btn-outline, .btn-primary');
        
        buttons.forEach(button => {
            const buttonText = button.textContent.toLowerCase();
            
            // Remove existing listeners
            button.removeEventListener('click', handleButtonClick);
            
            // Add new direct listeners
            if (buttonText.includes('explore resources')) {
                button.addEventListener('click', loadFarmerResources);
            } else if (buttonText.includes('view schemes')) {
                button.addEventListener('click', loadGovernmentSchemes);
            } else if (buttonText.includes('visit marketplace')) {
                button.addEventListener('click', loadMarketplace);
            } else if (buttonText.includes('read stories')) {
                button.addEventListener('click', loadSuccessStories);
            } else if (buttonText.includes('view campaigns')) {
                button.addEventListener('click', loadAwarenessCampaigns);
            } else if (buttonText.includes('browse content')) {
                button.addEventListener('click', loadPublicContent);
            } else if (buttonText.includes('join discussion')) {
                button.addEventListener('click', loadPublicDiscussions);
            } else if (buttonText.includes('get involved')) {
                button.addEventListener('click', loadVolunteerOpportunities);
            }
        });
    }

    // Initialize button handlers
    addButtonHandlersByContent();
});

// Login handler
function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (!username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate login (in real app, this would be an API call)
    console.log('Login attempt:', { username, password });
    
    // Show success message
    showNotification('Login successful! Redirecting...', 'success');
    
    // Simulate redirect after 2 seconds
    setTimeout(() => {
        // Redirect to appropriate page based on user type
        showSection('home');
    }, 2000);
}

// Signup handler
function handleSignup() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const username = document.getElementById('new-username').value;
    const password = document.getElementById('new-password').value;
    
    if (!fullname || !email || !username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate signup (in real app, this would be an API call)
    console.log('Signup attempt:', { fullname, email, username, password });
    
    // Show success message
    showNotification('Account created successfully! Please login.', 'success');
    
    // Clear form
    document.querySelector('#signup .auth-form').reset();
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
        showSection('login');
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    const targetLink = document.querySelector(`[href="#${sectionId}"]`);
    
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// API configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Load farmer resources
async function loadFarmerResources() {
    showNotification('Loading farming resources...', 'info');
    
    // Sample data for demonstration
    const sampleResources = [
        {
            title: 'Organic Farming Basics',
            type: 'guide',
            category: 'organic-farming',
            description: 'Learn the fundamentals of organic farming including soil preparation, natural pest control, and certification requirements.',
            metrics: { views: 1250, likes: 89 },
            publishedAt: new Date('2024-01-15'),
            author: { name: 'Dr. Sarah Johnson' }
        },
        {
            title: 'Drip Irrigation Systems',
            type: 'tutorial',
            category: 'irrigation',
            description: 'Complete guide to installing and maintaining drip irrigation systems for water-efficient farming.',
            metrics: { views: 980, likes: 67 },
            publishedAt: new Date('2024-01-20'),
            author: { name: 'Mike Chen' }
        },
        {
            title: 'Integrated Pest Management',
            type: 'article',
            category: 'pest-control',
            description: 'Sustainable pest management techniques that reduce chemical usage while protecting crop yields.',
            metrics: { views: 1450, likes: 112 },
            publishedAt: new Date('2024-01-25'),
            author: { name: 'Dr. Raj Kumar' }
        }
    ];
    
    setTimeout(() => {
        displayResourcesModal(sampleResources, 'Farming Techniques & Resources');
    }, 500);
}

// Load government schemes
async function loadGovernmentSchemes() {
    showNotification('Loading government schemes...', 'info');
    
    // Sample schemes data
    const sampleSchemes = [
        {
            title: 'Pradhan Mantri Krishi Sinchai Yojana (PMKSY)',
            type: 'scheme',
            category: 'irrigation',
            description: 'Central government scheme for providing end-to-end solutions in irrigation supply chain, water sources, distribution, and farm level applications.',
            metrics: { views: 2100, likes: 156 },
            publishedAt: new Date('2024-01-10'),
            author: { name: 'Agriculture Ministry' }
        },
        {
            title: 'Soil Health Card Scheme',
            type: 'scheme',
            category: 'soil-health',
            description: 'Government initiative to provide farmers with soil health cards containing information on soil nutrient status and recommendations for fertilizer application.',
            metrics: { views: 1890, likes: 134 },
            publishedAt: new Date('2024-01-12'),
            author: { name: 'Department of Agriculture' }
        },
        {
            title: 'National Mission on Natural Farming',
            type: 'scheme',
            category: 'organic-farming',
            description: 'Promotion of chemical-free farming through traditional practices and indigenous knowledge to improve soil health and ecosystem.',
            metrics: { views: 1650, likes: 98 },
            publishedAt: new Date('2024-01-18'),
            author: { name: 'Natural Farming Mission' }
        }
    ];
    
    setTimeout(() => {
        displayResourcesModal(sampleSchemes, 'Government Schemes & Subsidies');
    }, 500);
}

// Load marketplace
async function loadMarketplace() {
    showNotification('Loading marketplace...', 'info');
    
    // Sample marketplace data
    const sampleListings = [
        {
            title: 'Premium Organic Tomatoes',
            type: 'product',
            category: 'crops',
            description: 'Fresh, pesticide-free organic tomatoes grown with natural farming methods. Perfect for direct consumption and processing.',
            price: { currency: 'INR', amount: 45, unit: 'kg' },
            location: { city: 'Pune', state: 'Maharashtra' },
            metrics: { views: 890 },
            createdAt: new Date('2024-01-22'),
            seller: { name: 'Green Valley Farm' }
        },
        {
            title: 'Modern Drip Irrigation Kit',
            type: 'equipment',
            category: 'irrigation',
            description: 'Complete drip irrigation system with pipes, filters, and connectors. Suitable for 1-2 acre farms.',
            price: { currency: 'INR', amount: 15000, unit: 'set' },
            location: { city: 'Bangalore', state: 'Karnataka' },
            metrics: { views: 567 },
            createdAt: new Date('2024-01-20'),
            seller: { name: 'AgriTech Solutions' }
        },
        {
            title: 'Farm Consultation Service',
            type: 'service',
            category: 'consulting',
            description: 'Expert agricultural consultation for crop selection, soil management, and sustainable farming practices.',
            price: { currency: 'INR', amount: 800, unit: 'hour' },
            location: { city: 'Delhi', state: 'Delhi' },
            metrics: { views: 445 },
            createdAt: new Date('2024-01-25'),
            seller: { name: 'Dr. Agricultural Experts' }
        }
    ];
    
    setTimeout(() => {
        displayMarketplaceModal(sampleListings, 'Marketplace');
    }, 500);
}

// Load success stories
async function loadSuccessStories() {
    showNotification('Loading success stories...', 'info');
    
    // Sample success stories
    const sampleStories = [
        {
            title: 'From Small Farm to Organic Empire',
            type: 'success-story',
            category: 'organic-farming',
            description: 'How Ramesh Kumar transformed his 2-acre farm into a thriving organic farming business serving multiple cities.',
            metrics: { views: 3200, likes: 267 },
            publishedAt: new Date('2024-01-08'),
            author: { name: 'Success Stories Team' }
        },
        {
            title: 'Women Farmers Leading the Way',
            type: 'success-story',
            category: 'empowerment',
            description: 'The inspiring journey of a women-led farming cooperative that changed the future of their village.',
            metrics: { views: 2890, likes: 234 },
            publishedAt: new Date('2024-01-14'),
            author: { name: 'Women in Agriculture' }
        },
        {
            title: 'Technology Transforms Traditional Farming',
            type: 'success-story',
            category: 'technology',
            description: 'How mobile apps and modern equipment helped a young farmer increase productivity by 300%.',
            metrics: { views: 3560, likes: 289 },
            publishedAt: new Date('2024-01-19'),
            author: { name: 'AgriTech Success' }
        }
    ];
    
    setTimeout(() => {
        displayResourcesModal(sampleStories, 'Success Stories');
    }, 500);
}

// Load awareness campaigns
async function loadAwarenessCampaigns() {
    console.log('loadAwarenessCampaigns called!');
    showNotification('Loading awareness campaigns...', 'info');
    
    // Sample campaigns
    const sampleCampaigns = [
        {
            title: 'Save Soil, Save Future',
            type: 'campaign',
            category: 'soil-health',
            description: 'National campaign to promote soil conservation and sustainable farming practices for future generations.',
            metrics: { views: 4500, likes: 389 },
            publishedAt: new Date('2024-01-05'),
            author: { name: 'Soil Conservation Initiative' }
        },
        {
            title: 'Water Smart Farming',
            type: 'campaign',
            category: 'irrigation',
            description: 'Awareness program about water-efficient farming techniques and the importance of water conservation in agriculture.',
            metrics: { views: 3780, likes: 298 },
            publishedAt: new Date('2024-01-11'),
            author: { name: 'Water Conservation Authority' }
        },
        {
            title: 'Go Organic Movement',
            type: 'campaign',
            category: 'organic-farming',
            description: 'Campaign promoting organic farming practices and their benefits for health, environment, and farmer income.',
            metrics: { views: 5200, likes: 445 },
            publishedAt: new Date('2024-01-16'),
            author: { name: 'Organic Farming Association' }
        }
    ];
    
    console.log('About to display modal with campaigns:', sampleCampaigns);
    setTimeout(() => {
        displayResourcesModal(sampleCampaigns, 'Awareness Campaigns');
    }, 500);
}

// Load public content
async function loadPublicContent() {
    showNotification('Loading content...', 'info');
    
    // Sample public content
    const sampleContent = [
        {
            title: 'Modern Farming Equipment Guide',
            type: 'article',
            category: 'technology',
            description: 'Comprehensive guide to modern farming equipment, from tractors to drones, and how they can improve farm productivity.',
            metrics: { views: 2340, likes: 178 },
            publishedAt: new Date('2024-01-21'),
            author: { name: 'AgriTech Magazine' }
        },
        {
            title: 'Sustainable Agriculture Practices',
            type: 'video',
            category: 'sustainability',
            description: 'Video tutorial on sustainable farming practices that help maintain soil health and reduce environmental impact.',
            metrics: { views: 3120, likes: 256 },
            publishedAt: new Date('2024-01-23'),
            author: { name: 'Sustainable Farming TV' }
        },
        {
            title: 'Crop Rotation Benefits',
            type: 'guide',
            category: 'crop-management',
            description: 'Learn how crop rotation can improve soil fertility, reduce pests, and increase overall farm productivity.',
            metrics: { views: 1890, likes: 145 },
            publishedAt: new Date('2024-01-26'),
            author: { name: 'Crop Management Institute' }
        }
    ];
    
    setTimeout(() => {
        displayResourcesModal(sampleContent, 'Articles & Videos');
    }, 500);
}

// Load public discussions
async function loadPublicDiscussions() {
    showNotification('Loading discussions...', 'info');
    
    // Sample discussions
    const sampleDiscussions = [
        {
            title: 'Best practices for tomato cultivation in summer',
            category: 'crop-issues',
            type: 'question',
            description: 'Looking for advice on growing tomatoes during the hot summer months. What varieties work best and how to protect them from heat?',
            views: 567,
            messageCount: 23,
            upvoteCount: 45,
            lastActivity: new Date('2024-01-27'),
            author: { name: 'New Farmer Raj' }
        },
        {
            title: 'Natural pest control methods for organic farms',
            category: 'pest-control',
            type: 'discussion',
            description: 'Let\'s share effective natural pest control methods that work well for organic farming without using chemicals.',
            views: 890,
            messageCount: 67,
            upvoteCount: 89,
            lastActivity: new Date('2024-01-28'),
            author: { name: 'Organic Expert Priya' }
        },
        {
            title: 'Government subsidy for solar water pumps',
            category: 'government-schemes',
            type: 'discussion',
            description: 'Information about the latest government subsidies available for installing solar water pumps in agricultural fields.',
            views: 1234,
            messageCount: 45,
            upvoteCount: 112,
            lastActivity: new Date('2024-01-29'),
            author: { name: 'Scheme Helper Amit' }
        }
    ];
    
    setTimeout(() => {
        displayDiscussionsModal(sampleDiscussions, 'Discussion Forums');
    }, 500);
}

// Load volunteer opportunities
function loadVolunteerOpportunities() {
    const opportunities = [
        {
            title: 'Farm Volunteer Program',
            description: 'Help local farmers with daily activities and learn sustainable farming practices.',
            location: 'Multiple locations',
            duration: '1-3 months'
        },
        {
            title: 'Agricultural Education',
            description: 'Teach farming techniques to rural communities and schools.',
            location: 'Rural areas',
            duration: '6 months'
        },
        {
            title: 'Research Assistant',
            description: 'Assist in agricultural research projects and data collection.',
            location: 'Research centers',
            duration: '3-6 months'
        }
    ];
    
    displayVolunteerModal(opportunities, 'Volunteer & Support Opportunities');
}

// Display resources in modal
function displayResourcesModal(resources, title) {
    console.log('displayResourcesModal called with:', resources, title);
    
    const modal = createModal(title);
    console.log('Modal created:', modal);
    
    if (resources.length === 0) {
        modal.content.innerHTML = '<p>No resources available at the moment.</p>';
    } else {
        const resourcesHtml = resources.map(resource => `
            <div class="modal-item">
                <h3>${resource.title}</h3>
                <p><strong>Type:</strong> ${resource.type}</p>
                <p><strong>Category:</strong> ${resource.category}</p>
                <p>${resource.description || resource.content?.substring(0, 150) + '...'}</p>
                <div class="modal-item-meta">
                    <span><i class="fas fa-eye"></i> ${resource.metrics?.views || 0}</span>
                    <span><i class="fas fa-heart"></i> ${resource.metrics?.likes || 0}</span>
                    <span><i class="fas fa-calendar"></i> ${new Date(resource.publishedAt || resource.createdAt).toLocaleDateString()}</span>
                </div>
                ${resource.author ? `<p class="modal-author">By: ${resource.author.name || 'Anonymous'}</p>` : ''}
            </div>
        `).join('');
        
        modal.content.innerHTML = `<div class="modal-items">${resourcesHtml}</div>`;
        console.log('Modal content set');
    }
    
    console.log('About to show modal');
    showModal(modal);
}

// Display marketplace in modal
function displayMarketplaceModal(listings, title) {
    const modal = createModal(title);
    
    if (listings.length === 0) {
        modal.content.innerHTML = '<p>No marketplace listings available at the moment.</p>';
    } else {
        const listingsHtml = listings.map(listing => `
            <div class="modal-item">
                <h3>${listing.title}</h3>
                <p><strong>Type:</strong> ${listing.type}</p>
                <p><strong>Category:</strong> ${listing.category}</p>
                <p><strong>Price:</strong> ${listing.price.currency} ${listing.price.amount}/${listing.price.unit}</p>
                <p><strong>Location:</strong> ${listing.location.city}, ${listing.location.state}</p>
                <p>${listing.description}</p>
                <div class="modal-item-meta">
                    <span><i class="fas fa-eye"></i> ${listing.metrics?.views || 0}</span>
                    <span><i class="fas fa-calendar"></i> ${new Date(listing.createdAt).toLocaleDateString()}</span>
                </div>
                ${listing.seller ? `<p class="modal-author">Seller: ${listing.seller.name || 'Anonymous'}</p>` : ''}
            </div>
        `).join('');
        
        modal.content.innerHTML = `<div class="modal-items">${listingsHtml}</div>`;
    }
    
    showModal(modal);
}

// Display discussions in modal
function displayDiscussionsModal(discussions, title) {
    const modal = createModal(title);
    
    if (discussions.length === 0) {
        modal.content.innerHTML = '<p>No discussions available at the moment.</p>';
    } else {
        const discussionsHtml = discussions.map(discussion => `
            <div class="modal-item">
                <h3>${discussion.title}</h3>
                <p><strong>Category:</strong> ${discussion.category}</p>
                <p><strong>Type:</strong> ${discussion.type}</p>
                <p>${discussion.description}</p>
                <div class="modal-item-meta">
                    <span><i class="fas fa-eye"></i> ${discussion.views || 0}</span>
                    <span><i class="fas fa-comment"></i> ${discussion.messageCount || 0}</span>
                    <span><i class="fas fa-arrow-up"></i> ${discussion.upvoteCount || 0}</span>
                    <span><i class="fas fa-calendar"></i> ${new Date(discussion.lastActivity || discussion.createdAt).toLocaleDateString()}</span>
                </div>
                ${discussion.author ? `<p class="modal-author">By: ${discussion.author.name || 'Anonymous'}</p>` : ''}
            </div>
        `).join('');
        
        modal.content.innerHTML = `<div class="modal-items">${discussionsHtml}</div>`;
    }
    
    showModal(modal);
}

// Display volunteer opportunities in modal
function displayVolunteerModal(opportunities, title) {
    const modal = createModal(title);
    
    const opportunitiesHtml = opportunities.map(opportunity => `
        <div class="modal-item">
            <h3>${opportunity.title}</h3>
            <p>${opportunity.description}</p>
            <div class="modal-item-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${opportunity.location}</span>
                <span><i class="fas fa-clock"></i> ${opportunity.duration}</span>
            </div>
            <button class="btn btn-primary" onclick="showNotification('Application form coming soon!', 'info')">Apply Now</button>
        </div>
    `).join('');
    
    modal.content.innerHTML = `<div class="modal-items">${opportunitiesHtml}</div>`;
    showModal(modal);
}

// Create modal structure
function createModal(title) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-container">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-content"></div>
        </div>
    `;
    
    return {
        element: modal,
        content: modal.querySelector('.modal-content'),
        close: modal.querySelector('.modal-close'),
        overlay: modal.querySelector('.modal-overlay')
    };
}

// Show modal
function showModal(modal) {
    console.log('showModal called with:', modal);
    document.body.appendChild(modal.element);
    console.log('Modal added to body');
    
    // Add modal styles if not already present
    if (!document.querySelector('#modal-styles')) {
        console.log('Adding modal styles');
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            .modal-container {
                position: relative;
                background: white;
                border-radius: 15px;
                max-width: 800px;
                max-height: 80vh;
                width: 90%;
                overflow: hidden;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                animation: modalSlideIn 0.3s ease-out;
            }
            .modal-header {
                background: linear-gradient(135deg, #2ecc71, #27ae60);
                color: white;
                padding: 1.5rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .modal-header h2 {
                margin: 0;
                font-size: 1.5rem;
            }
            .modal-close {
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                padding: 0;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            .modal-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            .modal-content {
                padding: 2rem;
                max-height: 60vh;
                overflow-y: auto;
            }
            .modal-items {
                display: grid;
                gap: 1.5rem;
            }
            .modal-item {
                background: #ecf0f1;
                padding: 1.5rem;
                border-radius: 10px;
                border-left: 4px solid #2ecc71;
            }
            .modal-item h3 {
                color: #2ecc71;
                margin: 0 0 1rem 0;
            }
            .modal-item-meta {
                display: flex;
                gap: 1rem;
                margin: 1rem 0;
                flex-wrap: wrap;
            }
            .modal-item-meta span {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                color: #7f8c8d;
                font-size: 0.9rem;
            }
            .modal-author {
                color: #7f8c8d;
                font-style: italic;
                margin: 1rem 0 0 0;
            }
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px) scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
            @media (max-width: 768px) {
                .modal-container {
                    width: 95%;
                    max-height: 90vh;
                }
                .modal-header {
                    padding: 1rem;
                }
                .modal-header h2 {
                    font-size: 1.2rem;
                }
                .modal-content {
                    padding: 1rem;
                }
                .modal-item-meta {
                    flex-direction: column;
                    gap: 0.5rem;
                }
            }
        `;
        document.head.appendChild(style);
        console.log('Modal styles added');
    }
    
    // Close modal handlers
    const closeModal = () => {
        console.log('Closing modal');
        modal.element.remove();
    };
    
    modal.close.addEventListener('click', closeModal);
    modal.overlay.addEventListener('click', closeModal);
    console.log('Modal close handlers added');
    
    // Escape key to close
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
    console.log('Escape key handler added');
    
    console.log('Modal should now be visible');
}

// Handle button clicks
function handleButtonClick(button) {
    const buttonText = button.textContent.toLowerCase();
    const card = button.closest('.resource-card, .expert-card, .public-card, .admin-card');
    const cardTitle = card ? card.querySelector('h3').textContent.toLowerCase() : '';
    
    // Handle different button actions
    if (buttonText.includes('explore resources') || cardTitle.includes('farming techniques')) {
        loadFarmerResources();
    } else if (buttonText.includes('view schemes') || cardTitle.includes('government schemes')) {
        loadGovernmentSchemes();
    } else if (buttonText.includes('visit marketplace') || cardTitle.includes('marketplace')) {
        loadMarketplace();
    } else if (buttonText.includes('read stories') || cardTitle.includes('success stories')) {
        loadSuccessStories();
    } else if (buttonText.includes('create content') || cardTitle.includes('tutorials & guides')) {
        showNotification('Please login to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('schedule session') || cardTitle.includes('q&a sessions')) {
        showNotification('Please login to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('share expertise') || cardTitle.includes('crop-specific solutions')) {
        showNotification('Please login to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('become mentor') || cardTitle.includes('mentorship')) {
        showNotification('Please login to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('view campaigns') || cardTitle.includes('awareness campaigns')) {
        loadAwarenessCampaigns();
    } else if (buttonText.includes('browse content') || cardTitle.includes('articles & videos')) {
        loadPublicContent();
    } else if (buttonText.includes('join discussion') || cardTitle.includes('discussion forums')) {
        loadPublicDiscussions();
    } else if (buttonText.includes('get involved') || cardTitle.includes('support farming')) {
        loadVolunteerOpportunities();
    } else if (buttonText.includes('manage content') || cardTitle.includes('content management')) {
        showNotification('Please login as admin to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('view users') || cardTitle.includes('user oversight')) {
        showNotification('Please login as admin to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('review data') || cardTitle.includes('data accuracy')) {
        showNotification('Please login as admin to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('review applications') || cardTitle.includes('registrations')) {
        showNotification('Please login as admin to access this feature', 'info');
        setTimeout(() => showSection('login'), 1000);
    } else if (buttonText.includes('for farmers')) {
        showSection('farmer');
    } else if (buttonText.includes('for public')) {
        showSection('public');
    }
}

// Create ripple effect
function createRipple(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Add ripple styles if not already present
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            .btn {
                position: relative;
                overflow: hidden;
            }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
                max-width: 300px;
            }
            .notification.success {
                background: #27ae60;
            }
            .notification.error {
                background: #e74c3c;
            }
            .notification.info {
                background: #3498db;
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Handle scroll animations
function handleScroll() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-image');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Add fade-in animation to elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all cards and feature elements
    document.querySelectorAll('.resource-card, .expert-card, .public-card, .admin-card, .feature-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialize animations
function initializeAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.resource-card, .expert-card, .public-card, .admin-card, .feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
}

// Add smooth page transitions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        e.preventDefault();
        
        // Add fade out effect
        document.body.style.opacity = '0.8';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            // Navigation is handled by the main event listener
            document.body.style.opacity = '1';
        }, 300);
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'Escape' to go to home
    if (e.key === 'Escape') {
        showSection('home');
    }
    
    // Press '1-6' to navigate to sections
    if (e.key >= '1' && e.key <= '6') {
        const sections = ['home', 'farmer', 'expert', 'public', 'admin', 'login'];
        const index = parseInt(e.key) - 1;
        if (sections[index]) {
            showSection(sections[index]);
        }
    }
});

// Add search functionality (placeholder)
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search resources...';
    searchInput.className = 'search-input';
    
    // Add search styles
    const searchStyles = document.createElement('style');
    searchStyles.textContent = `
        .search-input {
            padding: 0.5rem 1rem;
            border: 2px solid var(--primary-color);
            border-radius: 25px;
            margin-left: auto;
            margin-right: 1rem;
            width: 200px;
            transition: var(--transition);
        }
        .search-input:focus {
            outline: none;
            width: 250px;
            box-shadow: 0 0 10px rgba(46, 204, 113, 0.3);
        }
        @media (max-width: 768px) {
            .search-input {
                display: none;
            }
        }
    `;
    document.head.appendChild(searchStyles);
    
    // Add to navigation
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        navContainer.insertBefore(searchInput, navContainer.lastElementChild);
    }
}

// Initialize search
addSearchFunctionality();
