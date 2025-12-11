// Simple Sidebar Toggle Test
console.log('Testing sidebar toggle...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - setting up sidebar toggle');
    
    // Find elements
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    console.log('Toggle button:', toggleBtn);
    console.log('Sidebar element:', sidebar);
    
    if (toggleBtn && sidebar) {
        console.log('Elements found - adding click handler');
        
        toggleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('CLICK DETECTED!');
            console.log('Window width:', window.innerWidth);
            
            if (window.innerWidth > 768) {
                console.log('Desktop mode toggle');
                sidebar.classList.toggle('collapsed');
                const mainContent = document.querySelector('.main-content');
                if (mainContent) {
                    mainContent.classList.toggle('collapsed');
                }
            } else {
                console.log('Mobile mode toggle');
                sidebar.classList.toggle('show');
                
                // Simple overlay for mobile
                if (sidebar.classList.contains('show')) {
                    let overlay = document.createElement('div');
                    overlay.className = 'sidebar-overlay';
                    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:999;';
                    document.body.appendChild(overlay);
                    
                    overlay.onclick = function() {
                        sidebar.classList.remove('show');
                        overlay.remove();
                    };
                } else {
                    const overlay = document.querySelector('.sidebar-overlay');
                    if (overlay) overlay.remove();
                }
            }
        });
        
        console.log('Click handler added successfully');
    } else {
        console.error('Required elements not found!');
        console.error('Toggle button exists:', !!toggleBtn);
        console.error('Sidebar exists:', !!sidebar);
    }
});