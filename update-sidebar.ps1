# Script PowerShell untuk memperbarui sidebar di semua file HTML

$sidebarContent = @"
        <ul class="sidebar-menu">
            <!-- Main Navigation -->
            <li class="menu-header">
                <i class="bi bi-house me-2"></i>
                <span>MAIN NAVIGATION</span>
            </li>
            <li class="menu-item">
                <a href="../index.html" class="menu-link" data-page="dashboard">
                    <i class="bi bi-speedometer2"></i>
                    <span>Dashboard</span>
                </a>
            </li>
            
            <!-- UI Elements -->
            <li class="menu-header">
                <i class="bi bi-palette me-2"></i>
                <span>UI ELEMENTS</span>
            </li>
            <li class="menu-item">
                <a href="components.html" class="menu-link" data-page="components">
                    <i class="bi bi-puzzle-fill"></i>
                    <span>Components</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="modals.html" class="menu-link" data-page="modals">
                    <i class="bi bi-window-stack"></i>
                    <span>Modals</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="spinners.html" class="menu-link" data-page="spinners">
                    <i class="bi bi-arrow-repeat"></i>
                    <span>Spinners & Loading</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="icons.html" class="menu-link" data-page="icons">
                    <i class="bi bi-emoji-sunglasses"></i>
                    <span>Icons</span>
                </a>
            </li>
            
            <!-- Forms & Data -->
            <li class="menu-header">
                <i class="bi bi-database me-2"></i>
                <span>FORMS & DATA</span>
            </li>
            <li class="menu-item">
                <a href="forms.html" class="menu-link" data-page="forms">
                    <i class="bi bi-ui-checks-grid"></i>
                    <span>Forms</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="tables.html" class="menu-link" data-page="tables">
                    <i class="bi bi-table"></i>
                    <span>Tables</span>
                </a>
            </li>
            
            <!-- Analytics -->
            <li class="menu-header">
                <i class="bi bi-graph-up me-2"></i>
                <span>ANALYTICS</span>
            </li>
            <li class="menu-item">
                <a href="charts.html" class="menu-link" data-page="charts">
                    <i class="bi bi-bar-chart-fill"></i>
                    <span>Charts</span>
                </a>
            </li>
            
            <!-- System -->
            <li class="menu-header">
                <i class="bi bi-gear-wide me-2"></i>
                <span>SYSTEM</span>
            </li>
            <li class="menu-item">
                <a href="users.html" class="menu-link" data-page="users">
                    <i class="bi bi-people-fill"></i>
                    <span>Users</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="pages.html" class="menu-link" data-page="pages">
                    <i class="bi bi-file-earmark-text-fill"></i>
                    <span>Page Templates</span>
                </a>
            </li>
            <li class="menu-item">
                <a href="settings.html" class="menu-link" data-page="settings">
                    <i class="bi bi-gear-fill"></i>
                    <span>Settings</span>
                </a>
            </li>
        </ul>
"@

# Daftar file yang perlu diperbarui dengan halaman aktif masing-masing
$files = @(
    @{Path="pages/charts.html"; ActivePage="charts"},
    @{Path="pages/icons.html"; ActivePage="icons"},
    @{Path="pages/components.html"; ActivePage="components"},
    @{Path="pages/users.html"; ActivePage="users"},
    @{Path="pages/settings.html"; ActivePage="settings"},
    @{Path="pages/pages.html"; ActivePage="pages"}
)

foreach ($file in $files) {
    $filePath = $file.Path
    $activePage = $file.ActivePage
    
    Write-Host "Updating sidebar in $filePath..."
    
    if (Test-Path $filePath) {
        # Baca konten file
        $content = Get-Content $filePath -Raw -Encoding UTF8
        
        # Update sidebar content dengan menandai halaman aktif
        $updatedSidebarContent = $sidebarContent -replace "data-page=`"$activePage`"", "data-page=`"$activePage`" class=`"menu-link active`""
        $updatedSidebarContent = $updatedSidebarContent -replace "class=`"menu-link`" data-page=`"$activePage`"", "class=`"menu-link active`" data-page=`"$activePage`""
        
        # Replace sidebar content
        $pattern = '<ul class="sidebar-menu">.*?</ul>'
        $updatedContent = $content -replace $pattern, $updatedSidebarContent, "Singleline"
        
        # Tulis kembali ke file
        Set-Content -Path $filePath -Value $updatedContent -Encoding UTF8
        Write-Host "✓ Updated $filePath"
    } else {
        Write-Host "✗ File not found: $filePath"
    }
}

Write-Host "Sidebar update completed!"