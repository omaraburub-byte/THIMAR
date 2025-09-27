// Sample data for crops and plants
const cropsData = [
    { id: 1, name: "Tomatoes", type: "vegetable", rarity: "common", description: "Widely cultivated in greenhouses across Jordan" },
    { id: 2, name: "Olives", type: "fruit", rarity: "common", description: "Traditional crop with significant cultural importance" },
    { id: 3, name: "Cucumbers", type: "vegetable", rarity: "common", description: "Common greenhouse vegetable with high yield" },
    { id: 4, name: "Wheat", type: "grain", rarity: "common", description: "Staple crop but limited by water availability" },
    { id: 5, name: "Medicinal Sage", type: "medicinal", rarity: "rare", description: "Native medicinal plant with limited cultivation" },
    { id: 6, name: "Dates", type: "fruit", rarity: "common", description: "Thrives in Jordan's climate, especially in the Jordan Valley" },
    { id: 7, name: "Za'atar", type: "medicinal", rarity: "rare", description: "Wild thyme used in traditional cuisine and medicine" },
    { id: 8, name: "Grapes", type: "fruit", rarity: "common", description: "Grown in specific regions with suitable microclimates" }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the index page with splash screen
    const splashScreen = document.getElementById('splash-screen');
    
    if (splashScreen) {
        // Simulate splash screen loading only on index page
        const loadingProgress = document.querySelector('.loading-progress');
        
        let progress = 0;
        const loadingInterval = setInterval(() => {
            progress += 5;
            loadingProgress.style.width = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(loadingInterval);
                setTimeout(() => {
                    splashScreen.style.opacity = '0';
                    setTimeout(() => {
                        splashScreen.style.display = 'none';
                        initializeApp();
                    }, 800);
                }, 500);
            }
        }, 100);
    } else {
        // On other pages, initialize immediately
        initializeApp();
    }
});

function initializeApp() {
    // Initialize charts if they exist on the page
    if (document.getElementById('agricultureChart')) initCharts();
    
    // Initialize crops grid if it exists on the page
    if (document.querySelector('.crops-grid')) renderCropsGrid();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize GSAP animations if available
    if (typeof gsap !== 'undefined') {
        initAnimations();
    }
    
    // Initialize scroll progress
    initScrollProgress();
    
    // Update active nav link based on current page
    updateActiveNav();
}

function initCharts() {
    // Agriculture Types Chart
    if (document.getElementById('agricultureChart')) {
        const agricultureCtx = document.getElementById('agricultureChart').getContext('2d');
        new Chart(agricultureCtx, {
            type: 'doughnut',
            data: {
                labels: ['Field Crops', 'Vegetables', 'Fruits', 'Greenhouse', 'Livestock'],
                datasets: [{
                    data: [25, 30, 20, 15, 10],
                    backgroundColor: [
                        '#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#d1fae5'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark'),
                            font: {
                                size: 14
                            }
                        }
                    }
                }
            }
        });
    }

    // Land Use Chart
    if (document.getElementById('landUseChart')) {
        const landUseCtx = document.getElementById('landUseChart').getContext('2d');
        new Chart(landUseCtx, {
            type: 'bar',
            data: {
                labels: ['Irrigated Land', 'Rain-fed Land', 'Greenhouse Area', 'Uncultivated Land'],
                datasets: [{
                    label: 'Percentage of Total Land',
                    data: [12, 18, 5, 65],
                    backgroundColor: '#10b981',
                    borderWidth: 0,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            color: getComputedStyle(document.body).getPropertyValue('--glass-border')
                        }
                    },
                    x: {
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Irrigation Chart
    if (document.getElementById('irrigationChart')) {
        const irrigationCtx = document.getElementById('irrigationChart').getContext('2d');
        new Chart(irrigationCtx, {
            type: 'pie',
            data: {
                labels: ['Drip Irrigation', 'Sprinkler', 'Surface Irrigation', 'Other'],
                datasets: [{
                    data: [65, 20, 10, 5],
                    backgroundColor: [
                        '#10b981', '#34d399', '#6ee7b7', '#a7f3d0'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark'),
                            font: {
                                size: 14
                            }
                        }
                    }
                }
            }
        });
    }

    // Vertical Farming Chart
    if (document.getElementById('verticalFarmingChart')) {
        const verticalCtx = document.getElementById('verticalFarmingChart').getContext('2d');
        new Chart(verticalCtx, {
            type: 'line',
            data: {
                labels: ['2015', '2017', '2019', '2021', '2023'],
                datasets: [{
                    label: 'Vertical Farming Projects',
                    data: [2, 5, 12, 25, 40],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            color: getComputedStyle(document.body).getPropertyValue('--glass-border')
                        }
                    },
                    x: {
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Diseases Chart
    if (document.getElementById('diseasesChart')) {
        const diseasesCtx = document.getElementById('diseasesChart').getContext('2d');
        new Chart(diseasesCtx, {
            type: 'bar',
            data: {
                labels: ['Fungal', 'Bacterial', 'Viral', 'Pest Damage', 'Nutritional'],
                datasets: [{
                    label: 'Incidence Rate (%)',
                    data: [35, 20, 15, 25, 5],
                    backgroundColor: [
                        '#10b981', '#34d399', '#6ee7b7', '#a7f3d0', '#d1fae5'
                    ],
                    borderWidth: 0,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 40,
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            color: getComputedStyle(document.body).getPropertyValue('--glass-border')
                        }
                    },
                    x: {
                        ticks: {
                            color: getComputedStyle(document.body).getPropertyValue('--dark')
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

function renderCropsGrid(filteredCrops = cropsData) {
    const cropsGrid = document.querySelector('.crops-grid');
    if (!cropsGrid) return;
    
    cropsGrid.innerHTML = '';
    
    filteredCrops.forEach(crop => {
        const cropCard = document.createElement('div');
        cropCard.className = 'crop-card';
        cropCard.innerHTML = `
            <h4 class="crop-name">${crop.name}</h4>
            <span class="crop-type">${crop.type}</span>
            <span class="crop-rarity ${crop.rarity}">${crop.rarity}</span>
            <p class="card-content">${crop.description}</p>
        `;
        cropsGrid.appendChild(cropCard);
    });
}

function updateActiveNav() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function initEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
            
            // Update charts if they exist
            setTimeout(initCharts, 100);
        });
    }

    // Search and filter functionality
    const searchBox = document.querySelector('.search-box');
    const filterSelects = document.querySelectorAll('.filter-select');
    
    if (searchBox) {
        const filterCrops = () => {
            const searchTerm = searchBox.value.toLowerCase();
            const typeFilter = filterSelects[0]?.value || 'all';
            const rarityFilter = filterSelects[1]?.value || 'all';
            
            const filtered = cropsData.filter(crop => {
                const matchesSearch = crop.name.toLowerCase().includes(searchTerm) || 
                                     crop.description.toLowerCase().includes(searchTerm);
                const matchesType = typeFilter === 'all' || crop.type === typeFilter;
                const matchesRarity = rarityFilter === 'all' || crop.rarity === rarityFilter;
                
                return matchesSearch && matchesType && matchesRarity;
            });
            
            renderCropsGrid(filtered);
        };
        
        searchBox.addEventListener('input', filterCrops);
        filterSelects.forEach(select => {
            if (select) {
                select.addEventListener('change', filterCrops);
            }
        });
    }

    // Form submission
    const form = document.getElementById('suggestion-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your suggestion! We appreciate your input on Jordan\'s food security.');
            form.reset();
        });
    }
}

function initAnimations() {
    if (typeof gsap === 'undefined') return;
    
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate sections on scroll
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Animate glass cards
    gsap.utils.toArray('.glass-card').forEach(card => {
        gsap.from(card, {
            opacity: 0,
            scale: 0.9,
            duration: 0.8,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Floating animation for glow elements
    const glowElements = document.querySelectorAll('.glow');
    if (glowElements.length > 0) {
        gsap.to('.glow', {
            y: 20,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });
    }
}

function initScrollProgress() {
    // Reading progress bar in navigation
    window.addEventListener('scroll', () => {
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset;
        const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
        
        const progressBar = document.querySelector('.nav-progress-bar');
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    });
    
}