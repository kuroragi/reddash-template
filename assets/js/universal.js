// Dashboard JavaScript
console.log('🚀 Universal.js loading...');

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 DOM loaded - initializing dashboard');
    
    // Small delay to ensure all elements are ready
    setTimeout(() => {
        // Initialize core functions
        initSidebarToggle();
        initCharts();
        setActiveMenu();
        
        // Initialize dashboard features if we're on the main dashboard
        if (document.getElementById('emailList') || document.getElementById('taskList')) {
            console.log('📧 Initializing dashboard features');
            initializeDashboardFeatures();
        }
        
        console.log('✅ All dashboard components initialized');
    }, 50);
});

// Sidebar toggle function with multiple fallback methods
function initSidebarToggle() {
    console.log('🔧 Setting up sidebar toggle...');
    
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (!toggleBtn) {
        console.error('❌ Sidebar toggle button not found!');
        return;
    }
    
    if (!sidebar) {
        console.error('❌ Sidebar element not found!');
        return;
    }
    
    console.log('✅ Sidebar elements found, adding multiple event handlers...');
    
    // Define the toggle function
    function performToggle(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        console.log('🔄 SIDEBAR TOGGLE TRIGGERED!');
        
        const isMobile = window.innerWidth <= 768;
        console.log(`📱 Screen: ${window.innerWidth}px (${isMobile ? 'Mobile' : 'Desktop'})`);
        
        if (isMobile) {
            // Mobile mode: show/hide sidebar with overlay
            const isVisible = sidebar.classList.contains('show');
            
            if (isVisible) {
                sidebar.classList.remove('show');
                removeOverlay();
                console.log('📱 Mobile: Sidebar HIDDEN');
            } else {
                sidebar.classList.add('show');
                createOverlay();
                console.log('📱 Mobile: Sidebar SHOWN');
            }
        } else {
            // Desktop mode: collapse/expand sidebar
            const wasCollapsed = sidebar.classList.contains('collapsed');
            
            sidebar.classList.toggle('collapsed');
            if (mainContent) {
                mainContent.classList.toggle('collapsed');
            }
            
            const isCollapsed = sidebar.classList.contains('collapsed');
            localStorage.setItem('sidebarCollapsed', isCollapsed);
            console.log(`💻 Desktop: Sidebar ${isCollapsed ? 'COLLAPSED' : 'EXPANDED'} (was ${wasCollapsed ? 'collapsed' : 'expanded'})`);
        }
    }
    
    // Method 1: Direct onclick
    toggleBtn.onclick = performToggle;
    
    // Method 2: addEventListener click
    toggleBtn.addEventListener('click', performToggle);
    
    // Method 3: Event delegation on document
    document.addEventListener('click', function(e) {
        if (e.target.closest('#sidebarToggle')) {
            performToggle(e);
        }
    });
    
    // Make toggle function globally available
    window.toggleSidebar = performToggle;
    
    // Restore desktop state on page load
    if (window.innerWidth > 768) {
        const wasCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        if (wasCollapsed && sidebar && mainContent) {
            sidebar.classList.add('collapsed');
            mainContent.classList.add('collapsed');
            console.log('🔄 Restored collapsed state from localStorage');
        }
    }
    
    // Handle window resize events
    window.addEventListener('resize', function() {
        const newWidth = window.innerWidth;
        console.log(`📐 Window resized to ${newWidth}px`);
        
        if (newWidth > 768) {
            // Switch to desktop mode
            sidebar.classList.remove('show');
            removeOverlay();
            console.log('💻 Switched to desktop mode');
        } else {
            // Switch to mobile mode
            sidebar.classList.remove('collapsed');
            if (mainContent) mainContent.classList.remove('collapsed');
            console.log('📱 Switched to mobile mode');
        }
    });
    
    console.log('✅ Sidebar toggle initialized with multiple methods!');
    console.log('🔍 Toggle button type:', toggleBtn.tagName);
    console.log('🔍 Toggle button classes:', toggleBtn.className);
    console.log('🔍 Toggle button onclick:', typeof toggleBtn.onclick);
}

// Simple overlay functions
function createOverlay() {
    removeOverlay(); // Clean up first
    
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:999;opacity:0;transition:opacity 0.3s;';
    
    document.body.appendChild(overlay);
    
    // Animate in
    setTimeout(() => overlay.style.opacity = '1', 10);
    
    // Click to close
    overlay.onclick = function() {
        document.getElementById('sidebar').classList.remove('show');
        removeOverlay();
    };
    
    console.log('📱 Overlay created');
}

function removeOverlay() {
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
        console.log('📱 Overlay removed');
    }
}

    
    // Set active menu based on current page
    function setActiveMenu() {
        const currentPage = getCurrentPageName();
        const menuLinks = document.querySelectorAll('.menu-link');
        
        menuLinks.forEach(link => {
            link.classList.remove('active');
            const pageName = link.getAttribute('data-page');
            if (pageName === currentPage) {
                link.classList.add('active');
            }
        });
    }
    
    // Get current page name from URL
    function getCurrentPageName() {
        const path = window.location.pathname;
        const filename = path.split('/').pop();
        
        if (filename === 'index.html' || filename === '') {
            return 'dashboard';
        }
        
        // Remove .html extension and return
        return filename.replace('.html', '');
    }
    
    // Initialize charts with ApexCharts
    function initCharts() {
        // Sales Chart (Line Chart)
        const salesChartElement = document.getElementById('salesChart');
        if (salesChartElement) {
            const salesOptions = {
                series: [{
                    name: 'Revenue',
                    data: [31000, 40000, 28000, 51000, 42000, 109000, 100000, 125000, 90000, 87000, 134000, 145000]
                }, {
                    name: 'Expenses',
                    data: [11000, 32000, 45000, 32000, 34000, 52000, 41000, 65000, 45000, 47000, 54000, 61000]
                }],
                chart: {
                    height: 300,
                    type: 'line',
                    toolbar: {
                        show: false
                    },
                    zoom: {
                        enabled: false
                    }
                },
                colors: [getComputedStyle(document.documentElement).getPropertyValue('--theme-primary').trim() || '#dc3545', '#6c757d'],
                dataLabels: {
                    enabled: false
                },
                stroke: {
                    curve: 'smooth',
                    width: 3
                },
                grid: {
                    borderColor: '#e7e7e7',
                    row: {
                        colors: ['transparent', 'transparent'],
                        opacity: 0.5
                    }
                },
                markers: {
                    size: 4,
                    colors: [getComputedStyle(document.documentElement).getPropertyValue('--theme-primary').trim() || '#dc3545', '#6c757d'],
                    strokeColors: '#fff',
                    strokeWidth: 2,
                    hover: {
                        size: 7,
                    }
                },
                xaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    axisBorder: {
                        show: false
                    },
                    axisTicks: {
                        show: false
                    }
                },
                yaxis: {
                    labels: {
                        formatter: function (value) {
                            return '$' + (value / 1000) + 'k';
                        }
                    }
                },
                legend: {
                    position: 'top',
                    horizontalAlign: 'right',
                    floating: true,
                    offsetY: -25,
                    offsetX: -5
                },
                tooltip: {
                    y: {
                        formatter: function (value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            };
            
            const salesChart = new ApexCharts(salesChartElement, salesOptions);
            salesChart.render();
            
            // Store chart instance globally for theme updates
            window.salesChart = salesChart;
        }
        
        // Donut Chart (Traffic Sources)
        const donutChartElement = document.getElementById('donutChart');
        if (donutChartElement) {
            const donutOptions = {
                series: [44, 55, 13, 43, 22],
                chart: {
                    type: 'donut',
                    height: 300
                },
                labels: ['Organic Search', 'Direct', 'Social Media', 'Email', 'Referral'],
                colors: [
                    getComputedStyle(document.documentElement).getPropertyValue('--theme-primary').trim() || '#dc3545', 
                    '#fd7e14', 
                    '#ffc107', 
                    '#198754', 
                    '#0d6efd'
                ],
                responsive: [{
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 200
                        },
                        legend: {
                            position: 'bottom'
                        }
                    }
                }],
                legend: {
                    position: 'bottom'
                },
                plotOptions: {
                    pie: {
                        donut: {
                            size: '70%'
                        }
                    }
                },
                tooltip: {
                    y: {
                        formatter: function (value) {
                            return value + '%';
                        }
                    }
                }
            };
            
            const donutChart = new ApexCharts(donutChartElement, donutOptions);
            donutChart.render();
            
            // Store chart instance globally for theme updates
            window.donutChart = donutChart;
        }
    }
    
    // Utility functions
    function showLoading(element) {
        if (element) {
            element.classList.add('loading');
        }
    }
    
    function hideLoading(element) {
        if (element) {
            element.classList.remove('loading');
        }
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add fade-in animation to cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
    
    // Toast notifications (if needed)
    function showToast(message, type = 'info') {
        // Create toast container if it doesn't exist
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
            toastContainer.style.zIndex = '1056';
            document.body.appendChild(toastContainer);
        }
        
        // Create toast element
        const toastId = 'toast-' + Date.now();
        const toastHtml = `
            <div id="${toastId}" class="toast align-items-center text-white bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        
        // Initialize and show toast
        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement, {
            autohide: true,
            delay: 3000
        });
        toast.show();
        
        // Remove toast element after it's hidden
        toastElement.addEventListener('hidden.bs.toast', function () {
            toastElement.remove();
        });
    }
    
    // Email functionality
    function initializeEmailFeatures() {
        const emailItems = document.querySelectorAll('.email-item');
        emailItems.forEach(item => {
            item.addEventListener('click', function() {
                const sender = this.querySelector('h6').textContent;
                const subject = this.querySelector('.text-muted').textContent;
                showToast(`Opening email from ${sender}: ${subject}`, 'info');
            });
        });
        
        // Compose button
        const composeBtn = document.querySelector('.card-header .btn-primary');
        if (composeBtn) {
            composeBtn.addEventListener('click', function() {
                showToast('Opening email composer...', 'info');
            });
        }
    }
    
    // Task functionality
    function initializeTaskFeatures() {
        const taskCheckboxes = document.querySelectorAll('.task-item .form-check-input');
        taskCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const taskTitle = this.parentElement.querySelector('.task-title');
                const taskStatus = this.parentElement.querySelector('small');
                
                if (this.checked) {
                    taskTitle.classList.add('text-decoration-line-through', 'text-muted');
                    taskStatus.textContent = 'Completed';
                    taskStatus.className = 'text-success';
                    showToast('Task marked as completed!', 'success');
                } else {
                    taskTitle.classList.remove('text-decoration-line-through', 'text-muted');
                    taskStatus.textContent = 'Pending';
                    taskStatus.className = 'text-warning';
                    showToast('Task marked as pending', 'warning');
                }
                
                updateTaskProgress();
            });
        });
        
        // Add task button
        const addTaskBtn = document.querySelector('.card-header .btn-outline-primary');
        if (addTaskBtn && addTaskBtn.innerHTML.includes('plus')) {
            addTaskBtn.addEventListener('click', function() {
                const taskName = prompt('Enter task name:');
                if (taskName) {
                    addNewTask(taskName);
                }
            });
        }
    }
    
    function updateTaskProgress() {
        const checkboxes = document.querySelectorAll('.task-item .form-check-input');
        const completed = document.querySelectorAll('.task-item .form-check-input:checked').length;
        const total = checkboxes.length;
        const percentage = (completed / total) * 100;
        
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress').nextElementSibling;
        
        if (progressBar) {
            progressBar.style.width = percentage + '%';
        }
        
        if (progressText) {
            progressText.textContent = `${completed} of ${total} tasks completed`;
        }
    }
    
    function addNewTask(taskName) {
        const taskList = document.querySelector('.task-list');
        const taskHTML = `
            <div class="task-item d-flex align-items-center mb-3">
                <input class="form-check-input me-3" type="checkbox">
                <div class="flex-grow-1">
                    <div class="task-title">${taskName}</div>
                    <small class="text-warning">Pending</small>
                </div>
            </div>
        `;
        
        taskList.insertAdjacentHTML('beforeend', taskHTML);
        
        // Re-initialize task features for new task
        initializeTaskFeatures();
        updateTaskProgress();
        
        showToast(`Task "${taskName}" added successfully!`, 'success');
    }
    
    // Notification functionality
    function initializeNotificationFeatures() {
        const notificationItems = document.querySelectorAll('.notification-item');
        notificationItems.forEach(item => {
            item.addEventListener('click', function() {
                const title = this.querySelector('.notification-title').textContent;
                showToast(`Notification: ${title}`, 'info');
                
                // Mark as read (optional visual feedback)
                this.style.opacity = '0.7';
            });
        });
    }
    
    // Quick Actions functionality
    function initializeQuickActions() {
        const quickActionBtns = document.querySelectorAll('.card .btn.w-100');
        quickActionBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.querySelector('div').textContent;
                
                switch(action) {
                    case 'Add User':
                        showToast('Opening user registration form...', 'info');
                        break;
                    case 'Send Email':
                        showToast('Opening email composer...', 'info');
                        break;
                    case 'New Report':
                        showToast('Creating new report...', 'info');
                        break;
                    case 'Settings':
                        showToast('Opening settings panel...', 'info');
                        break;
                    default:
                        showToast(`Executing: ${action}`, 'info');
                }
            });
        });
    }
    
    // Real-time updates simulation
    function startRealTimeUpdates() {
        // Simulate new email notifications
        setInterval(() => {
            const random = Math.random();
            if (random < 0.1) { // 10% chance every 30 seconds
                showToast('New email received!', 'info');
            }
        }, 30000);
        
        // Update time stamps
        setInterval(() => {
            const timeElements = document.querySelectorAll('.notification-time, .activity-item small');
            // This would normally update real timestamps
        }, 60000);
    }
    
    // Initialize all dashboard features
    function initializeDashboardFeatures() {
        initializeEmailFeatures();
        initializeTaskFeatures();
        initializeNotificationFeatures();
        initializeQuickActions();
        startRealTimeUpdates();
        updateTaskProgress(); // Initial progress calculation
    }
    
    // Dashboard features are now initialized from main DOMContentLoaded
    
    // Export functions for global use
    window.dashboardUtils = {
        showToast,
        showLoading,
        hideLoading,
        setActiveMenu,
        addNewTask,
        updateTaskProgress
    };
    
    console.log('Dashboard initialized successfully');
