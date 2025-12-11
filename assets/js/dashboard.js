// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initSidebar();
    initCharts();
    setActiveMenu();
    
    // Sidebar toggle functionality
    function initSidebar() {
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');
        
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', function() {
                if (window.innerWidth > 768) {
                    sidebar.classList.toggle('collapsed');
                    if (sidebar.classList.contains('collapsed')) {
                        mainContent.style.marginLeft = 'var(--sidebar-collapsed-width)';
                    } else {
                        mainContent.style.marginLeft = 'var(--sidebar-width)';
                    }
                } else {
                    sidebar.classList.toggle('show');
                    toggleOverlay();
                }
            });
        }
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768) {
                const isClickInsideSidebar = sidebar.contains(event.target);
                const isClickOnToggle = sidebarToggle && sidebarToggle.contains(event.target);
                
                if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('show')) {
                    sidebar.classList.remove('show');
                    removeOverlay();
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                sidebar.classList.remove('show');
                removeOverlay();
                if (!sidebar.classList.contains('collapsed')) {
                    mainContent.style.marginLeft = 'var(--sidebar-width)';
                }
            } else {
                mainContent.style.marginLeft = '0';
            }
        });
    }
    
    // Toggle overlay for mobile
    function toggleOverlay() {
        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);
        }
        overlay.classList.add('show');
        
        overlay.addEventListener('click', function() {
            document.getElementById('sidebar').classList.remove('show');
            removeOverlay();
        });
    }
    
    function removeOverlay() {
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay) {
            overlay.classList.remove('show');
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 300);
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
                colors: ['#dc3545', '#6c757d'],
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
                    colors: ['#dc3545', '#6c757d'],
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
                colors: ['#dc3545', '#fd7e14', '#ffc107', '#198754', '#0d6efd'],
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
    
    // Call initialization after DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeDashboardFeatures);
    } else {
        initializeDashboardFeatures();
    }
    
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
});