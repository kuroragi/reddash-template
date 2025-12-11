# 🚀 RedDash - Free Bootstrap Dashboard Template

![RedDash Preview](assets/images/dashboard-preview.png)

## 📋 Deskripsi

**RedDash** adalah template dashboard Bootstrap 5 yang modern, responsif, dan sepenuhnya gratis. Dengan tema merah yang elegan dan 22+ halaman lengkap, template ini cocok untuk berbagai kebutuhan admin panel, baik untuk proyek personal maupun komersial.

## Fitur Utama

### 🎨 Desain
- **Warna Primary**: Merah (#dc3545) sebagai warna utama
- **Border Radius**: Konsisten di seluruh komponen (0.5rem, 0.75rem, 1rem)
- **No Gradients**: Desain solid tanpa gradasi
- **Responsive**: Mobile-first design yang sempurna di semua perangkat

### 🧩 Komponen
- **Sidebar Navigation**: Sidebar yang dapat di-collapse dengan active state
- **Top Navigation**: Header dengan user dropdown dan toggle sidebar
- **Dashboard**: Halaman utama dengan statistik dan charts
- **Forms**: Berbagai jenis form dengan validasi
- **Tables**: Data tables dengan search, pagination, dan sorting
- **Charts**: Visualisasi data menggunakan ApexCharts
- **Icons**: Koleksi Bootstrap Icons dengan copy-to-clipboard
- **Components**: Showcase komponen UI Bootstrap
- **Users**: Manajemen user dengan CRUD operations
- **Settings**: Halaman pengaturan dengan tabs navigation
- **Pages**: Template halaman-halaman tambahan

### 📊 Charts & Visualizations
- Line Charts
- Area Charts  
- Bar Charts (horizontal & vertical)
- Pie Charts
- Donut Charts
- Mixed Charts
- Radial Bar Charts
- Heatmap Charts
- Candlestick Charts

### 💻 Teknologi
- **Bootstrap 5.3.2**: Framework CSS utama
- **Bootstrap Icons 1.11.1**: Icon library
- **ApexCharts**: Library untuk charts dan grafik
- **Quill Editor**: Rich text editor WYSIWYG
- **Vanilla JavaScript**: Tanpa dependency framework JS
- **CSS Custom Properties**: Variabel CSS untuk easy theming
- **Universal Architecture**: CSS/JS yang dapat digunakan kembali

## Struktur File

```
layouts-dashboard/
├── index.html              # Halaman dashboard utama dengan email & tasks
├── assets/
│   ├── css/
│   │   ├── dashboard.css   # CSS original (deprecated)
│   │   └── universal.css   # CSS universal untuk semua template ⭐
│   └── js/
│       ├── dashboard.js    # JavaScript original (deprecated)
│       └── universal.js    # JavaScript universal untuk semua template ⭐
└── pages/
    ├── forms.html          # Halaman forms dengan rich text editor
    ├── tables.html         # Halaman tables  
    ├── charts.html         # Halaman charts
    ├── icons.html          # Halaman icons
    ├── components.html     # Halaman UI components
    ├── users.html          # Halaman user management
    ├── settings.html       # Halaman settings
    └── pages.html          # Template pages
```

## Cara Penggunaan

### 1. Setup Dasar
1. Download atau clone template ini
2. Buka `index.html` di browser untuk melihat dashboard
3. Semua file sudah siap pakai dengan CDN links

### 2. Arsitektur Universal 🎯
Template ini menggunakan `universal.css` dan `universal.js` yang dapat digunakan kembali:

```html
<!-- Gunakan file universal untuk semua template -->
<link rel="stylesheet" href="../assets/css/universal.css">
<script src="../assets/js/universal.js"></script>
```

### 3. Fitur Dashboard Terbaru ✨
- **Email Management**: Inbox dengan preview dan compose
- **Task Management**: Todo list dengan progress tracking  
- **Notifications**: Real-time notification center
- **Quick Actions**: Shortcut buttons untuk aksi cepat
- **Rich Text Editor**: Quill editor untuk form input
- **Interactive Elements**: Hover effects dan smooth animations

### 4. Kustomisasi Warna
Ubah CSS variables di `assets/css/universal.css`:

```css
:root {
    --bs-primary: #your-color;
    --red-600: #your-color;
    /* ... other color variables */
}
```

### 3. Menambah Halaman Baru
1. Copy struktur dari halaman existing di folder `pages/`
2. Ubah content di dalam `.content-wrapper`
3. Update active state di sidebar navigation
4. Tambahkan ke menu sidebar di semua file

### 4. Kustomisasi Sidebar
Edit menu di bagian `.sidebar-menu` pada setiap file HTML:

```html
<li class="menu-item">
    <a href="your-page.html" class="menu-link" data-page="your-page">
        <i class="bi bi-your-icon"></i>
        <span>Your Menu</span>
    </a>
</li>
```

## Fitur JavaScript

### Sidebar Navigation
- Auto collapse/expand
- Active state management
- Mobile responsive dengan overlay
- URL-based active menu detection

### Charts Integration
- ApexCharts initialization
- Responsive chart sizing
- Multiple chart types
- Customizable colors matching theme

### Interactive Components
- Form validation
- Table search dan filtering
- Icon copy-to-clipboard
- Toast notifications
- Modal popups

## Responsive Breakpoints

- **Mobile**: < 768px (sidebar overlay)
- **Tablet**: 768px - 1024px (sidebar auto-collapse)
- **Desktop**: > 1024px (full sidebar)

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Kustomisasi Lanjutan

### Mengganti Theme
1. Update CSS variables untuk colors
2. Ganti icon di sidebar sesuai kebutuhan  
3. Sesuaikan spacing dan typography
4. Update chart colors di JavaScript

### Menambah Charts
```javascript
// Contoh menambah chart baru
const newChart = new ApexCharts(document.querySelector("#newChart"), {
    series: [/* your data */],
    chart: {
        type: 'line',
        height: 300
    },
    colors: ['#dc3545'], // gunakan theme color
    // ... other options
});
newChart.render();
```

### Form Validation
Template sudah include Bootstrap validation, tinggal tambahkan:

```html
<form class="needs-validation" novalidate>
    <!-- form fields dengan required attribute -->
</form>
```

## Tips Pengembangan

1. **Konsistensi**: Gunakan class dan pattern yang sama di semua halaman
2. **Performance**: Lazy load charts yang tidak terlihat
3. **Accessibility**: Tambahkan proper ARIA labels
4. **SEO**: Update title dan meta description per halaman
5. **Security**: Validasi input di server-side

## Lisensi
Template ini bebas digunakan untuk proyek personal maupun komersial.

## Support
Untuk pertanyaan atau issues, silakan buat issue di repository atau hubungi developer.

---

**Dibuat dengan ❤️ menggunakan Bootstrap dan ApexCharts**