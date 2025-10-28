// Nexus Reality Prototype Application JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initNavigation();
    initCharts();
    initROICalculator();
    initModals();
    initDemoInteractions();
    
    // Add dynamic interactions for better UX
    setTimeout(() => {
        animateStats();
        addCardHoverEffects();
        initTooltips();
    }, 500);
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Update active section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetSection).classList.add('active');
            
            // Smooth scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Initialize charts using Chart.js
function initCharts() {
    initPerformanceChart();
    initRevenueChart();
}

function initPerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [
                {
                    label: 'Traditional Learning',
                    data: [45, 52, 48, 55, 51, 58],
                    borderColor: '#B4413C',
                    backgroundColor: 'rgba(180, 65, 60, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'VR Learning',
                    data: [65, 78, 85, 88, 92, 95],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Student Performance Comparison'
                },
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Performance Score (%)'
                    }
                }
            }
        }
    });
}

function initRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['B2B Institutional', 'Corporate Training', 'B2C Hub Access', 'Digital Subscriptions'],
            datasets: [{
                data: [70, 20, 8, 2],
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Revenue Streams Distribution'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ROI Calculator functionality
function initROICalculator() {
    const studentCountInput = document.getElementById('studentCount');
    const deploymentModelSelect = document.getElementById('deploymentModel');
    
    if (!studentCountInput || !deploymentModelSelect) return;
    
    function updateCalculations() {
        const studentCount = parseInt(studentCountInput.value) || 500;
        const deploymentModel = deploymentModelSelect.value;
        
        let monthlyCost, perStudentCost, annualSavings, roiTimeline;
        
        if (deploymentModel === 'hub') {
            // Hub model calculations
            if (studentCount <= 500) {
                monthlyCost = 150000;
            } else if (studentCount <= 1000) {
                monthlyCost = 200000;
            } else {
                monthlyCost = Math.min(200000 + Math.floor((studentCount - 1000) / 500) * 50000, 400000);
            }
            
            perStudentCost = Math.round(monthlyCost / studentCount);
            
            // Calculate savings vs traditional methods
            const traditionalCostPerStudent = 1500; // Monthly cost for traditional methods
            const ourCostPerStudent = perStudentCost;
            const monthlySavingsPerStudent = traditionalCostPerStudent - ourCostPerStudent;
            annualSavings = monthlySavingsPerStudent * studentCount * 12;
            
            roiTimeline = '4-6 months';
            
        } else {
            // Mobile AR model calculations
            perStudentCost = 350; // Per student per month
            monthlyCost = perStudentCost * studentCount;
            
            // Calculate savings vs traditional methods
            const traditionalCostPerStudent = 800; // Monthly cost for traditional methods (mobile/rural)
            const ourCostPerStudent = perStudentCost;
            const monthlySavingsPerStudent = traditionalCostPerStudent - ourCostPerStudent;
            annualSavings = monthlySavingsPerStudent * studentCount * 12;
            
            roiTimeline = '2-3 months';
        }
        
        // Update display
        document.getElementById('monthlyCost').textContent = `₹${monthlyCost.toLocaleString('en-IN')}`;
        document.getElementById('perStudentCost').textContent = `₹${perStudentCost}`;
        document.getElementById('annualSavings').textContent = `₹${annualSavings.toLocaleString('en-IN')}`;
        document.getElementById('roiTimeline').textContent = roiTimeline;
    }
    
    studentCountInput.addEventListener('input', updateCalculations);
    deploymentModelSelect.addEventListener('change', updateCalculations);
    
    // Initial calculation
    updateCalculations();
    
    // Model selection buttons
    const modelButtons = document.querySelectorAll('.select-model');
    modelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const model = this.getAttribute('data-model');
            deploymentModelSelect.value = model;
            updateCalculations();
        });
    });
}

// Modal functionality
function initModals() {
    const modal = document.getElementById('demoModal');
    const ctaButton = document.querySelector('.cta-button');
    const closeButton = document.querySelector('.modal-close');
    
    if (!modal || !ctaButton) return;
    
    // Open modal
    ctaButton.addEventListener('click', function() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        startDemoSimulation();
    });
    
    // Close modal
    if (closeButton) {
        closeButton.addEventListener('click', function() {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ESC key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Demo simulation functionality
function startDemoSimulation() {
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    const interactionPoints = document.querySelectorAll('.point');
    
    if (!progressFill || !progressText) return;
    
    let progress = 45;
    let currentPoint = 0;
    
    const simulationInterval = setInterval(() => {
        progress += Math.random() * 5;
        if (progress > 100) {
            progress = 100;
            clearInterval(simulationInterval);
        }
        
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${Math.round(progress)}% Complete`;
        
        // Update interaction points
        const pointIndex = Math.floor((progress / 100) * interactionPoints.length);
        if (pointIndex !== currentPoint && pointIndex < interactionPoints.length) {
            if (interactionPoints[currentPoint]) {
                interactionPoints[currentPoint].classList.remove('active');
            }
            if (interactionPoints[pointIndex]) {
                interactionPoints[pointIndex].classList.add('active');
            }
            currentPoint = pointIndex;
        }
    }, 1000);
}

// Demo interactions
function initDemoInteractions() {
    // VR Demo buttons
    const demoBtns = document.querySelectorAll('.demo-btn');
    demoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            demoBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Simulate different demo states
            const demoText = document.querySelector('.demo-text');
            if (demoText) {
                const btnText = this.textContent;
                if (btnText.includes('Start')) {
                    demoText.textContent = 'Walking inside a beating human heart...';
                } else if (btnText.includes('Pause')) {
                    demoText.textContent = 'VR session paused. Taking a healthy break.';
                } else if (btnText.includes('AR Mode')) {
                    demoText.textContent = 'Switched to mobile AR mode for accessibility.';
                }
            }
        });
    });
    
    // CTA buttons functionality
    const ctaButtons = document.querySelectorAll('.btn');
    ctaButtons.forEach(btn => {
        if (btn.textContent.includes('Schedule Demo')) {
            btn.addEventListener('click', function() {
                alert('Demo scheduled! Our team will contact you within 24 hours.');
            });
        }
        
        if (btn.textContent.includes('Download Pitch Deck')) {
            btn.addEventListener('click', function() {
                alert('Pitch deck download started! Check your downloads folder.');
            });
        }
    });
}

// Utility function to scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navLink = document.querySelector(`[data-section="${sectionId}"]`);
    
    if (section && navLink) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        navLink.classList.add('active');
        
        // Update sections
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        section.classList.add('active');
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Fixed animation function to ensure consistent values
function animateStats() {
    // Define the fixed final values for consistency
    const statValues = {
        '85%': 85,
        '₹200': 200,
        '100x': 100,
        '₹2,14,050 crores': 214050,
        '₹4,840 crores': 4840,
        '26 crore': 26
    };
    
    const statElements = document.querySelectorAll('.stat-number, .market-value');
    
    statElements.forEach(stat => {
        const originalText = stat.textContent.trim();
        
        // Find matching value in our fixed values
        let targetValue = null;
        let finalText = originalText;
        
        for (const [key, value] of Object.entries(statValues)) {
            if (originalText === key) {
                targetValue = value;
                finalText = key;
                break;
            }
        }
        
        if (targetValue) {
            let current = 0;
            const increment = targetValue / 40; // 40 steps for smooth animation
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= targetValue) {
                    current = targetValue;
                    stat.textContent = finalText; // Set to exact final text
                    clearInterval(timer);
                } else {
                    // Update with partial value but keep original format
                    const percentage = current / targetValue;
                    if (finalText.includes('%')) {
                        stat.textContent = `${Math.floor(current)}%`;
                    } else if (finalText.includes('₹')) {
                        if (finalText.includes('crores')) {
                            stat.textContent = `₹${Math.floor(current).toLocaleString('en-IN')} crores`;
                        } else {
                            stat.textContent = `₹${Math.floor(current)}`;
                        }
                    } else if (finalText.includes('x')) {
                        stat.textContent = `${Math.floor(current)}x`;
                    } else if (finalText.includes('crore')) {
                        stat.textContent = `${Math.floor(current)} crore`;
                    }
                }
            }, 50);
        }
    });
}

function addCardHoverEffects() {
    const cards = document.querySelectorAll('.card, .demo-card, .market-card, .deployment-card, .safety-feature');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function initTooltips() {
    const safetyFeatures = document.querySelectorAll('.safety-feature');
    
    safetyFeatures.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            
            // Create tooltip (simple implementation)
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.innerHTML = `<strong>${title}</strong><br>${description}`;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--color-charcoal-800);
                color: var(--color-cream-50);
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                max-width: 200px;
                z-index: 1000;
                pointer-events: none;
                box-shadow: var(--shadow-lg);
            `;
            
            document.body.appendChild(tooltip);
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
            
            this._tooltip = tooltip;
        });
        
        feature.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                document.body.removeChild(this._tooltip);
                this._tooltip = null;
            }
        });
    });
}

// Expose utility functions globally
window.scrollToSection = scrollToSection;