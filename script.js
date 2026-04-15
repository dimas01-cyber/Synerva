// ==========================================
// 1. CONFIGURATION & STATE
// ==========================================

// Inisialisasi EmailJS (jika public key belum di set, script akan tetap lanjut ke fallback)
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; 
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

let currentLang = 'ID';
const pricePerUnit = 550000;

// Kamus Translasi Penuh (Bilingual)
const dict = {
    // Navigasi
    'nav_home': { ID: 'Beranda', EN: 'Home' },
    'nav_about': { ID: 'Tentang Kami', EN: 'About Us' },
    'nav_products': { ID: 'Produk', EN: 'Products' },
    'nav_testi': { ID: 'Testimoni', EN: 'Testimonials' },
    'nav_faq': { ID: 'FAQ', EN: 'FAQ' },
    'nav_contact': { ID: 'Hubungi Kami', EN: 'Contact Us' },
    
    // Home
    'home_vision': { ID: '"Innovating the Future Together"', EN: '"Innovating the Future Together"' },
    'home_mission': { ID: 'Mempelopori solusi energi terbarukan di sektor pertanian off-grid. Mendefinisikan ulang kemajuan melalui efisiensi dengan menyelaraskan energi alam dan teknologi mutakhir.', EN: 'Pioneering renewable energy solutions in the off-grid agricultural sector.<br>Redefining progress through efficiency by aligning natural energy and cutting-edge technology.' },
    'home_btn': { ID: 'Eksplorasi Netra', EN: 'Explore Netra' },
    
    // Profil Synerva Extended
    'prof_title': { ID: 'Tentang Synerva', EN: 'About Synerva' },
    'prof_p1': { ID: 'Synerva Corporation adalah inovator teknologi energi terbarukan untuk pertanian off-grid. Kami memadukan energi bersih, pengendalian hama alami, dan riset presisi untuk menghadirkan ekosistem pertanian cerdas yang mandiri energi, bebas emisi, dan berdampak nyata bagi kesejahteraan masyarakat.', EN: 'Synerva Corporation is an innovator of renewable energy technology for off-grid agriculture. We integrate clean energy, natural pest control, and precision research to deliver smart agricultural ecosystems that are energy-independent, emission-free, and create tangible impacts on community welfare.' },
    
    // About Us
    'about_title': { ID: 'Tentang Kami', EN: 'About Us' },
    'about_desc': { ID: 'Struktur Organisasi kami yang saling bersinergi membawa masa depan teknologi ke sektor agrikultur.', EN: 'Our synergized organizational structure brings the future of technology to the agriculture sector.' },
    
    'prod_title': { ID: 'Produk Unggulan: Netra', EN: 'Flagship Product: Netra' },
    'prod_sub': { ID: 'Harga: Rp 550.000 / Unit', EN: 'Price: IDR 550,000 / Unit' },
    'prod_desc': { ID: 'Upgrade cara bertani kamu dengan NETRA.<br><br>Solusi pintar yang hemat energi, ramah lingkungan, dan bekerja otomatis untuk hasil panen terbaik.', EN: 'Upgrade your farming method with NETRA.<br><br>A smart solution that is energy-efficient, eco-friendly, and works automatically for the best harvest results.' },
    
    // Accordion Titles
    'acc_key': { ID: 'Fitur Utama', EN: 'Key Features' },
    'acc_safe': { ID: 'Fitur Keamanan', EN: 'Safety Features' },
    'acc_how': { ID: 'Cara Penggunaan', EN: 'How to Use' },
    
    // Accordion Key Features
    'k_1_t': { ID: 'Inovasi Energi Ganda', EN: 'Dual Energy Innovation' },
    'k_1_d': { ID: 'Didukung energi matahari & tanah, NETRA bekerja tanpa henti bahkan di kondisi cuaca tidak menentu.', EN: 'Powered by solar & earth energy, NETRA works relentlessly even in unpredictable weather.' },
    'k_2_t': { ID: 'Perlindungan Malam Pintar', EN: 'Smart Night Protection' },
    'k_2_d': { ID: 'Aktif otomatis di malam hari, menarik dan mengendalikan hama saat mereka paling aktif.', EN: 'Automatically active at night, attracting and controlling pests when they are most active.' },
    'k_3_t': { ID: '100% Ramah Lingkungan', EN: '100% Eco-Friendly' },
    'k_3_d': { ID: 'Tanpa bahan kimia, menjaga kualitas tanah dan hasil panen tetap alami.', EN: 'Chemical-free, keeping soil quality and crops purely natural.' },
    'k_4_t': { ID: 'Dibuat untuk Area Sawah Nyata', EN: 'Built for Real Fields' },
    'k_4_d': { ID: 'Tahan air, lumpur, dan kondisi ekstrem â€” dirancang khusus untuk lingkungan pertanian nyata.', EN: 'Waterproof, mud-proof, and handles extreme conditions â€” specially designed for real agricultural environments.' },
    'k_5_t': { ID: 'Sistem Hemat Energi', EN: 'Energy Efficient System' },
    'k_5_d': { ID: 'Teknologi hemat energi dengan performa maksimal.', EN: 'Energy-saving technology with maximum performance.' },
    
    // Accordion Safety
    's_1_t': { ID: 'Teknologi Tegangan Rendah', EN: 'Low Voltage Technology' },
    's_1_d': { ID: 'Aman digunakan di sekitar manusia dan hewan ternak.', EN: 'Safe to use around humans and livestock.' },
    's_2_t': { ID: 'Perlindungan Bebas Kimia', EN: 'Chemical-Free Protection' },
    's_2_d': { ID: 'Tidak merusak ekosistem, ideal untuk pertanian berkelanjutan.', EN: 'Does not damage the ecosystem, ideal for sustainable agriculture.' },
    's_3_t': { ID: 'Tahan Segala Cuaca', EN: 'All-Weather Resistant' },
    's_3_d': { ID: 'Tetap optimal dalam hujan, panas, maupun kondisi lembap.', EN: 'Operates optimally in rain, heat, and humid conditions.' },
    's_4_t': { ID: 'Desain Stabil & Aman', EN: 'Stable & Secure Design' },
    's_4_d': { ID: 'Kokoh dan stabil di berbagai jenis lahan.', EN: 'Sturdy and stable across various land types.' },

    // Accordion How to use
    'h_1_t': { ID: '1. Pasang & Tancapkan', EN: '1. Plant & Install' },
    'h_1_d': { ID: 'Letakkan NETRA di area lahan yang terbuka.', EN: 'Place NETRA in an open field area.' },
    'h_2_t': { ID: '2. Biarkan Mengisi Energi', EN: '2. Let It Charge' },
    'h_2_d': { ID: 'Panel surya bekerja otomatis di siang hari.', EN: 'Solar panels work automatically during the day.' },
    'h_3_t': { ID: '3. Aktif di Waktu Tepat', EN: '3. Active at the Right Time' },
    'h_3_d': { ID: 'Sistem menyala otomatis saat malam tanpa perlu pengaturan manual.', EN: 'The system turns on automatically at night without manual settings.' },
    'h_4_t': { ID: '4. Nikmati Hasilnya', EN: '4. Enjoy the Results' },
    'h_4_d': { ID: 'Hama berkurang, tanaman lebih terlindungi, tanpa usaha tambahan.', EN: 'Fewer pests, more protected plants, with zero additional effort.' },

    'btn_demo': { ID: 'Demo Product 3D', EN: '3D Product Demo' },
    'btn_order': { ID: 'Pesan Produk', EN: 'Order Product' },
    
    // 3D Viewer
    'view_title': { ID: 'Demo Product (3D Model)', EN: '3D Model Demo' },
    'view_desc': { ID: 'Silakan putar model produk interaktif di bawah ini.', EN: 'Please rotate the interactive product model below.' },
    'viewer_load': { ID: 'Memuat komponen 3D...', EN: 'Loading 3D components...' },
    'btn_back': { ID: 'Kembali ke Produk', EN: 'Back to Product' },
    
    // Form Pesanan
    'order_title': { ID: 'Form Pemesanan', EN: 'Order Form' },
    'lbl_name': { ID: 'Nama Lengkap', EN: 'Full Name' },
    'ph_name': { ID: 'Sebutkan nama lengkap', EN: 'State your full name' },
    'lbl_addr': { ID: 'Alamat Pengiriman', EN: 'Delivery Address' },
    'ph_addr': { ID: 'Masukkan alamat lengkap tujuan', EN: 'Enter complete destination address' },
    'lbl_phone': { ID: 'No. Telepon', EN: 'Phone Number' },
    'ph_phone': { ID: 'Contoh: 08123456789', EN: 'Example: 08123456789' },
    'err_phone': { ID: 'Nomor telepon hanya boleh berisi angka.', EN: 'Phone numbers can only contain digits.' },
    'lbl_email': { ID: 'Email', EN: 'Email Address' },
    'ph_email': { ID: 'contoh@email.com', EN: 'example@email.com' },
    'err_email': { ID: 'Email harus mengandung karakter @.', EN: 'Email must contain @ character.' },
    'lbl_qty': { ID: 'Jumlah Pesanan (Unit)', EN: 'Order Quantity (Units)' },
    'lbl_total': { ID: 'Total Pembayaran: ', EN: 'Total Payment: ' },
    'lbl_notes': { ID: 'Catatan Tambahan', EN: 'Additional Notes' },
    'ph_notes': { ID: 'Catatan opsional', EN: 'Optional notes' },
    'btn_submit': { ID: 'Submit Pesanan (Kirim Email)', EN: 'Submit Order (Send Email)' },
    
    // Order History / Keranjang
    'history_title': { ID: 'Riwayat Pesanan Anda', EN: 'Your Order History' },
    'history_desc': { ID: 'Di bawah ini adalah daftar Riwayat Pesanan Anda dari perangkat ini. Silakan pantau status pesanan.', EN: 'Below is a list of your Order History from this device. Please monitor your order status.' },
    'th_id': { ID: 'ID', EN: 'ID' },
    'th_date': { ID: 'Tanggal', EN: 'Date' },
    'th_name': { ID: 'Nama', EN: 'Name' },
    'th_qty': { ID: 'Qty', EN: 'Qty' },
    'th_total': { ID: 'Total', EN: 'Total' },
    'th_status': { ID: 'Status', EN: 'Status' },
    'th_action': { ID: 'Aksi', EN: 'Action' },
    
    // Popup Status
    'toast_update': { ID: 'Pembaruan Status Pesanan!', EN: 'Order Status Update!' },
    
    // Testimonial
    'testi_title': { ID: 'Testimoni', EN: 'Testimonials' },
    'testi_form_title': { ID: 'Beri Testimoni', EN: 'Leave a Testimonial' },
    'lbl_name_testi': { ID: 'Nama Anda', EN: 'Your Name' },
    'ph_name_testi': { ID: 'Sebutkan nama Anda', EN: 'State your name' },
    'lbl_content': { ID: 'Isi Testimoni', EN: 'Testimonial Content' },
    'ph_content': { ID: 'Bagaimana pengalaman Anda menggunakan layanan kami?', EN: 'How was your experience using our service?' },
    'btn_send_testi': { ID: 'Kirim Testimoni', EN: 'Send Testimonial' },
    
    // FAQ
    'faq_title': { ID: 'Pertanyaan Umum (FAQ)', EN: 'Frequently Asked Questions (FAQ)' },
    'faq_q1': { ID: 'Apa itu Netra?', EN: 'What is Netra?' },
    'faq_a1': { ID: 'Netra adalah perangkap serangga bertenaga energi hybrid mandiri (off-grid) yang dirancang untuk pertanian modern mengatasi masalah hama tanpa bahan kimia.', EN: 'Netra is an off-grid hybrid solar-powered insect trap designed for modern agriculture to solve pest problems without chemicals.' },
    'faq_q2': { ID: 'Bagaimana cara kerjanya?', EN: 'How does it work?' },
    'faq_a2': { ID: 'Netra mengumpulkan energi melalui panel surya pada siang hari, dan secara otomatis mengaktifkan sinar UV di malam hari untuk memancing hama turun.', EN: 'Netra harvests energy via solar panels during the day, and automatically activates UV light at night to attract pests.' },
    'faq_q3': { ID: 'Apakah butuh sumber listrik mandiri?', EN: 'Does it need an independent power source?' },
    'faq_a3': { ID: 'Sama sekali tidak. Netra berjalan 100% menggunakan energi alami sehingga menghindari ketergantungan dari jaringan kota.', EN: 'Not at all. Netra runs 100% on natural energy, avoiding dependence on city grids.' },
    'faq_q4': { ID: 'Apakah alat ini aman lingkungan?', EN: 'Is this device eco-friendly?' },
    'faq_a4': { ID: 'Sangat. Dengan menghilangkan perlunya pestisida zat kimia, hasil lahan bumi dan udara kita dijaga dari residu kontaminator jangka panjang.', EN: 'Very much so. By eliminating the need for chemical pesticides, our soil and air are protected from long-term residue contamination.' },
    
    // Admin Panel
    // Admin Panel & Auth
    'admin_access': { ID: 'Akses Admin', EN: 'Admin Access' },
    'login_title': { ID: 'Masuk (Login)', EN: 'Log in' },
    'no_account': { ID: 'Belum punya akun?', EN: 'Do not have an account?' },
    'nav_reg': { ID: 'Daftar', EN: 'Register' },
    'reg_title': { ID: 'Pendaftaran Akun', EN: 'Account Registration' },
    'err_reg': { ID: 'Email sudah terdaftar!', EN: 'Email already registered!' },
    'has_account': { ID: 'Sudah punya akun?', EN: 'Already have an account?' },
    'err_login': { ID: 'Email atau Password salah!', EN: 'Invalid Email or Password!' },
    'admin_dash': { ID: 'Dashboard Admin', EN: 'Admin Dashboard' },
    'admin_stats_title': { ID: 'Statistik & Data Pengguna', EN: 'Statistics & User Data' },
    'admin_order_title': { ID: 'Kelola Data Pesanan', EN: 'Manage Order Data' },
    'admin_testi_title': { ID: 'Kelola Data Testimoni', EN: 'Manage Testimonial Data' },
    
    // Contact Us
    'contact_title': { ID: 'Hubungi Kami', EN: 'Contact Us' },
    'contact_desc': { ID: 'Tanyakan kepada ahli kami atau jalin korespondensi lanjutan langsung sekarang juga.', EN: 'Ask our experts or establish further correspondence right now.' },
    'c_loc_1': { ID: 'Berbasis di Kawasan Industri Jababeka, Cikarang', EN: 'Based in Jababeka Industrial Area, Cikarang' },
    'c_loc_2': { ID: 'Dikembangkan di President University', EN: 'Developed at President University' },
    'btn_maps': { ID: 'Lihat di Google Maps', EN: 'View on Google Maps' },
    
    // Footer
    'footer_desc': { ID: 'Perusahaan teknologi energi terbarukan dan pertanian berkelanjutan yang berfokus pada efisiensi dan inovasi harmoni alam.', EN: 'Renewable energy and sustainable agriculture technology company focusing on efficiency and nature harmony innovation.' },
    'footer_nav': { ID: 'Navigasi Cepat', EN: 'Quick Navigation' },
    'footer_contact': { ID: 'Kontak', EN: 'Contact' },
    'footer_social': { ID: 'Media Sosial', EN: 'Social Media' },
    'footer_loc': { ID: 'Jababeka, Cikarang, Indonesia', EN: 'Jababeka, Cikarang, Indonesia' },
    'nav_orders_footer': { ID: 'Pesanan Saya', EN: 'My Orders' },
    
    // Umum Modal
    'btn_ok': { ID: 'OK', EN: 'OK' }
};

// ==========================================
// 2. SPA NAVIGATION & CORE UI
// ==========================================

function navigate(sectionId) {
    // Override manual: unmark ALL sections thoroughly
    document.querySelectorAll('.spa-section').forEach(sec => {
        sec.classList.remove('active');
        sec.style.display = 'none'; // Force hide
    });
    
    // Show target section
    const target = document.getElementById(sectionId);
    if(target) {
        target.classList.add('active');
        target.style.display = 'block'; // Force reveal
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Nav-link highlighting active mapping
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active-link');
        const trigger = link.getAttribute('onclick');
        if(trigger && trigger.includes(sectionId)) {
            link.classList.add('active-link');
        }
    });

    // Auto-close menu in mobile mode
    document.querySelector('.nav-links').classList.remove('active');

    // Authentication Route Guards
    const currentUser = JSON.parse(sessionStorage.getItem('synerva_current_user'));
    
    if (sectionId === 'order' && !currentUser) {
        showToast(currentLang === 'ID' ? 'Silakan login terlebih dahulu untuk memesan!' : 'Please login first to order!');
        return navigate('login');
    }
    if (sectionId === 'order-history' && !currentUser) {
        return navigate('login');
    }
    if (sectionId === 'admin-dashboard' && (!currentUser || currentUser.role !== 'admin')) {
        showToast(currentLang === 'ID' ? 'Akses ditolak.' : 'Access denied.');
        return navigate('home');
    }

    // Section Specific Logics
    if(sectionId === 'admin-dashboard') loadAdminData();
    if(sectionId === 'order-history') loadPublicHistory();
}

function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// ==========================================
// 3. THEME & LANGUAGE SWITCHER
// ==========================================

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#themeToggle i');
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('synerva_theme', isDark ? 'dark' : 'light');
}

function toggleLanguage() {
    currentLang = currentLang === 'ID' ? 'EN' : 'ID';
    document.getElementById('langToggle').innerText = currentLang;
    
    // Map Element InnerHTML 
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(dict[key]) el.innerHTML = dict[key][currentLang];
    });

    // Map Element Placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if(dict[key]) el.placeholder = dict[key][currentLang];
    });

    calculateTotal(); 
    loadTestimonials(); // Refreshes string templates
}

// Initial Setup
document.addEventListener("DOMContentLoaded", () => {

    // Visitor Tracking
    if (!sessionStorage.getItem('synerva_visited')) {
        sessionStorage.setItem('synerva_visited', 'true');
        const d = new Date();
        const today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
        let visitors = JSON.parse(localStorage.getItem('synerva_visitors')) || {};
        visitors[today] = (visitors[today] || 0) + 1;
        localStorage.setItem('synerva_visitors', JSON.stringify(visitors));
    }

    // Initialize Database for Users
    let usersDb = JSON.parse(localStorage.getItem('synerva_users'));
    if (!usersDb) {
        usersDb = [{
            id: "USR-001", name: "Admin Utama", email: "admin@synerva.com", password: "admin", role: "admin"
        }];
        localStorage.setItem('synerva_users', JSON.stringify(usersDb));
    }

    // Restore Theme
    if(localStorage.getItem('synerva_theme') === 'dark') {
        document.body.classList.add('dark-mode');
        document.querySelector('#themeToggle i').className = 'fa-solid fa-sun';
    }
    // Assure language mapping on boot
    currentLang = 'EN';
    toggleLanguage(); // Flips to ID cleanly rendering HTML+Placeholder
    
    updateAuthUI();
    loadTestimonials();
    if (JSON.parse(sessionStorage.getItem('synerva_current_user'))) {
        loadPublicHistory();
    }
});

// ==========================================
// 4. CUSTOM MODAL & TOAST(Pop up)
// ==========================================

function showModal(title, desc, type = 'success') {
    const modal = document.getElementById('customModal');
    const icon = document.getElementById('modalIcon');
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    
    if(type === 'success') {
        icon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
        icon.style.color = 'var(--primary-color)';
    } else {
        icon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>';
        icon.style.color = '#ff3b3b';
    }
    modal.classList.add('show');
}
function closeModal() {
    document.getElementById('customModal').classList.remove('show');
}

function showToast(msg) {
    const toast = document.getElementById('toastPopup');
    document.getElementById('toastMsg').innerText = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4500); // Popup for 4.5 seconds
}

// ==========================================
// 5. FORM VALIDATIONS & CALCULATIONS
// ==========================================

function calculateTotal() {
    const qty = parseInt(document.getElementById('orderQuantity').value) || 0;
    const total = qty * pricePerUnit;
    const formatted = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(total);
    document.getElementById('totalPriceCalc').innerText = formatted;
}

function validatePhone() {
    const input = document.getElementById('orderPhone');
    const err = document.getElementById('phoneError');
    if(/[^0-9]/.test(input.value) && input.value !== "") {
        input.classList.add('input-error');
        err.style.display = 'block'; return false;
    } else {
        input.classList.remove('input-error');
        err.style.display = 'none'; return true;
    }
}

function validateEmail() {
    const input = document.getElementById('orderEmail');
    const err = document.getElementById('emailError');
    if(!input.value.includes('@') && input.value !== "") {
        input.classList.add('input-error');
        err.style.display = 'block'; return false;
    } else {
        input.classList.remove('input-error');
        err.style.display = 'none'; return true;
    }
}

// ==========================================
// 6. FORM SUBMISSIONS
// ==========================================

function handleOrderSubmit(e) {
    e.preventDefault();
    if(!validatePhone() || !validateEmail()) {
        showModal('Error!', currentLang === 'ID' ? 'Mohon periksa kembali input formulir Anda.' : 'Please re-verify your form inputs.', 'error');
        return;
    }
    const btn = document.getElementById('btnSubmitOrder');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    const name = document.getElementById('orderName').value;
    const address = document.getElementById('orderAddress').value;
    const phone = document.getElementById('orderPhone').value;
    const email = document.getElementById('orderEmail').value;
    const qty = document.getElementById('orderQuantity').value;
    const notes = document.getElementById('orderNotes').value;
    const totalRaw = qty * pricePerUnit;

    const currentUser = JSON.parse(sessionStorage.getItem('synerva_current_user'));

    const newOrder = {
        id: "ORD-" + Math.floor(Math.random()*90000 + 10000),
        user_id: currentUser ? currentUser.id : "GUEST",
        date: new Date().toLocaleString('id-ID'),
        name, address, phone, email, qty, notes, 
        total: totalRaw, status: 'Menunggu Pembayaran'
    };

    let orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
    orders.push(newOrder);
    localStorage.setItem('synerva_orders', JSON.stringify(orders));

    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            to_name: name, 
            to_email: email, 
            order_id: newOrder.id, 
            subject: "Pesanan Berhasil Diterima",
            message: `Pesanan Anda sejumlah ${qty} Unit Netra ke alamat "${address}" telah berhasil kami catat. Kami akan segera memproses informasi pembayaran Anda.`,
            status: "Menunggu Pembayaran",
            reply_to: "synervacorporation@gmail.com"
        }).then(() => finishOrder(e, btn), () => finishOrder(e, btn));
    } else {
        setTimeout(() => finishOrder(e, btn), 600);
    }
}

function finishOrder(e, btn) {
    btn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> ${currentLang === 'ID' ? 'Submit Pesanan (Kirim Email)' : 'Submit Order (Send Email)'}`;
    btn.disabled = false; e.target.reset(); calculateTotal(); 
    
    showModal(currentLang === 'ID' ? 'Pesanan Berhasil!' : 'Order Placed!', 
              currentLang === 'ID' ? 'Status pesanan Anda sedang "Diproses". Silakan pantau di layar Riwayat Pesanan.' : 'Your order is "Processing". Please monitor it in the Order History.', 
              'success');
    navigate('order-history');
}

function handleTestiSubmit(e) {
    e.preventDefault();
    const newTesti = {
        id: Date.now(), date: new Date().toLocaleDateString('id-ID'),
        name: document.getElementById('testiName').value, 
        content: document.getElementById('testiContent').value
    };

    let testisOnDb = JSON.parse(localStorage.getItem('synerva_testis')) || [];
    testisOnDb.push(newTesti);
    localStorage.setItem('synerva_testis', JSON.stringify(testisOnDb));

    showModal('Berhasil!', currentLang === 'ID' ? 'Testimoni Anda berhasil dikirim.' : 'Your testimonial was submitted successfully.', 'success');
    e.target.reset(); loadTestimonials(); navigate('home');
}

// ==========================================
// 7. ORDER HISTORY & VIRTUAL POP-UP
// ==========================================

function loadPublicHistory() {
    let orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
    const tBody = document.getElementById('publicHistoryTableBody');
    tBody.innerHTML = '';
    
    const currentUser = JSON.parse(sessionStorage.getItem('synerva_current_user'));
    if (!currentUser) return;

    // Secured: Filter strictly to user_id
    orders = orders.filter(o => o.user_id === currentUser.id);

    if(orders.length === 0) {
        tBody.innerHTML = `<tr><td colspan="6" class="text-center font-bold">${currentLang === 'ID' ? 'Belum ada riwayat pesanan.' : 'No order history.'}</td></tr>`;
    } else {
        // Reverse array explicitly
        const revOrders = [...orders].reverse();
        revOrders.forEach(o => {
            const formattedTotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(o.total);
            let badgeClass = 'badge-proses';
            if(o.status === 'Dikirim') badgeClass = 'badge-kirim';
            if(o.status === 'Selesai') badgeClass = 'badge-selesai';
            
            let actionBtn = '-';
            if(o.status === 'Menunggu Pembayaran') {
                actionBtn = `<button class="btn btn-primary shadow-subtle" style="padding: 5px 12px; font-size: 0.8rem; border-radius: 6px;" onclick="openPaymentModal('${o.id}', ${o.total})"><i class="fa-solid fa-wallet"></i> Bayar</button>`;
                badgeClass = 'badge-menunggu';
            }

            tBody.innerHTML += `
                <tr>
                    <td class="font-bold">${o.id}</td>
                    <td>${o.date}</td>
                    <td>${o.name}</td>
                    <td>${o.qty}</td>
                    <td class="text-primary font-bold">${formattedTotal}</td>
                    <td><span class="badge ${badgeClass}">${o.status}</span></td>
                    <td>${actionBtn}</td>
                </tr>
            `;
        });
    }
}

// ==========================================
// 7.5. PAYMENT MODAL SECURE LOGIC
// ==========================================

let activePaymentOrderId = null;

function openPaymentModal(orderId, total) {
    activePaymentOrderId = orderId;
    const overlay = document.getElementById('paymentModalOverlay');
    
    // Set Values
    document.getElementById('paymentTotalAmount').innerText = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(total);
    document.getElementById('paymentOrderId').innerText = `ID: ${orderId}`;
    
    // Default QRIS tab
    switchPaymentTab('qris');
    
    // Display
    overlay.classList.add('show');
}

function closePaymentModal() {
    activePaymentOrderId = null;
    document.getElementById('paymentModalOverlay').classList.remove('show');
    
    // Reset confirmation button state
    const btnConfirm = document.getElementById('btnConfirmPay');
    btnConfirm.disabled = false;
    btnConfirm.innerHTML = `<i class="fa-solid fa-check"></i> <span data-i18n="pay_confirm">${currentLang === 'ID' ? 'Saya Sudah Bayar' : 'I Have Paid'}</span>`;
}

function switchPaymentTab(tabId) {
    // Reset Buttons
    document.querySelectorAll('.pay-tab').forEach(btn => btn.classList.remove('active'));
    document.getElementById('tab-btn-' + tabId).classList.add('active');
    
    // Reset Content
    document.querySelectorAll('.pay-content').forEach(content => content.classList.remove('active'));
    document.getElementById('pay-content-' + tabId).classList.add('active');
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(currentLang === 'ID' ? 'No. Rekening Disalin!' : 'Account Number Copied!');
    });
}

function confirmPayment() {
    if(!activePaymentOrderId) return;
    
    const btnConfirm = document.getElementById('btnConfirmPay');
    btnConfirm.disabled = true;
    btnConfirm.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Memproses...`;

    // Simulate Network Delay 1.5 seconds purely for premium UX
    setTimeout(() => {
        let orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
        orders = orders.map(o => {
            if(String(o.id) === String(activePaymentOrderId)) {
                o.status = 'Diproses'; // Update Status
            }
            return o;
        });
        localStorage.setItem('synerva_orders', JSON.stringify(orders));
        
        closePaymentModal();
        showModal('Pembayaran Terkonfirmasi', currentLang === 'ID' ? 'Terima kasih, pembayaran Anda telah kami terima dan pesanan akan segera diproses.' : 'Thank you, your payment is received and processing will begin shortly.', 'success');
        
        loadPublicHistory();
    }, 1500);
}

// ==========================================
// 8. TESTIMONIAL DISPLAY
// ==========================================

function loadTestimonials() {
    let testisOnDb = JSON.parse(localStorage.getItem('synerva_testis')) || [];
    const container = document.getElementById('testimonialContainer');
    let html = `
        <div class="testimonial-card hover-scale">
            <div class="quote-icon"><i class="fa-solid fa-quote-right"></i></div>
            <p class="testi-text">"${currentLang === 'ID' ? 'Netra sangat membantu pertanian saya. Hama berkurang pesat tanpa pestisida!' : 'Netra dramatically helped my farm. Pests reduced massively without pesticides!'}"</p>
            <h5 class="testi-author">- Budi, ${currentLang === 'ID' ? 'Petani Padi' : 'Rice Farmer'}</h5>
        </div>
    `;

    testisOnDb.forEach(t => {
        html += `<div class="testimonial-card hover-scale"><div class="quote-icon"><i class="fa-solid fa-quote-right"></i></div>
                 <p class="testi-text">"${t.content}"</p><h5 class="testi-author">- ${t.name}</h5></div>`;
    });
    container.innerHTML = html;
}

// ==========================================
// 9. AUTHENTICATION & ADMIN SYSTEM 
// ==========================================

function updateAuthUI() {
    const currentUser = JSON.parse(sessionStorage.getItem('synerva_current_user'));
    
    const guestViews = document.querySelectorAll('.auth-view');
    const userViews = document.querySelectorAll('.user-view');
    const adminViews = document.querySelectorAll('.admin-view');
    
    if (!currentUser) {
        guestViews.forEach(el => el.style.display = 'inline-block');
        userViews.forEach(el => el.style.display = 'none');
        adminViews.forEach(el => el.style.display = 'none');
    } else {
        guestViews.forEach(el => el.style.display = 'none');
        userViews.forEach(el => el.style.display = 'inline-block');
        if (currentUser.role === 'admin') {
            adminViews.forEach(el => el.style.display = 'inline-block');
        } else {
            adminViews.forEach(el => el.style.display = 'none');
        }
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;
    
    if (user === 'GROUP3MEMBER' && pass === 'ECOSURV') {
        document.getElementById('adminLoginError').style.display = 'none';
        
        // Mocking an admin session
        const adminSession = {
            id: "OWNER-001",
            name: "Owner Perusahaan",
            email: "owner@synerva.com",
            role: "admin"
        };
        sessionStorage.setItem('synerva_current_user', JSON.stringify(adminSession));
        
        e.target.reset();
        updateAuthUI();
        navigate('admin-dashboard');
        showToast(currentLang === 'ID' ? 'Akses diterima, Owner!' : 'Access granted, Owner!');
    } else {
        document.getElementById('adminLoginError').style.display = 'block';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    
    const users = JSON.parse(localStorage.getItem('synerva_users')) || [];
    const found = users.find(u => u.email === email && u.password === pass);
    
    if (found) {
        document.getElementById('loginError').style.display = 'none';
        sessionStorage.setItem('synerva_current_user', JSON.stringify(found));
        e.target.reset();
        updateAuthUI();
        navigate('home');
        showToast(currentLang === 'ID' ? `Selamat datang, ${found.name}!` : `Welcome back, ${found.name}!`);
    } else {
        document.getElementById('loginError').style.display = 'block';
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;
    
    let users = JSON.parse(localStorage.getItem('synerva_users')) || [];
    if (users.some(u => u.email === email)) {
        document.getElementById('regError').style.display = 'block';
        return;
    }
    
    const newUser = {
        id: "USR-" + Math.floor(Math.random()*90000 + 10000),
        name, email, password: pass, role: "user"
    };
    
    users.push(newUser);
    localStorage.setItem('synerva_users', JSON.stringify(users));
    
    document.getElementById('regError').style.display = 'none';
    sessionStorage.setItem('synerva_current_user', JSON.stringify(newUser));
    e.target.reset();
    updateAuthUI();
    navigate('home');
    showModal('Berhasil!', currentLang === 'ID' ? 'Pendaftaran berhasil. Selamat datang!' : 'Registration successful. Welcome!', 'success');
}

function logoutUser() {
    sessionStorage.removeItem('synerva_current_user');
    updateAuthUI();
    navigate('home');
    showToast(currentLang === 'ID' ? 'Anda telah logout.' : 'You have been logged out.');
}

function loadAdminData() {
    const currentUser = JSON.parse(sessionStorage.getItem('synerva_current_user'));
    if(!currentUser || currentUser.role !== 'admin') return navigate('login');

    const users = JSON.parse(localStorage.getItem('synerva_users')) || [];
    const visitors = JSON.parse(localStorage.getItem('synerva_visitors')) || {};

    const statsContainer = document.getElementById('statsContainer');
    if (statsContainer) {
        let visitorRows = '';
        const sortedDates = Object.keys(visitors).sort().reverse();
        sortedDates.forEach(date => {
            visitorRows += "<tr><td><i class='fa-solid fa-calendar-day text-primary' style='width:25px;'></i> " + date + "</td><td class='font-bold'>" + visitors[date] + " Pengunjung</td></tr>";
        });
        
        let userRows = '';
        const normalUsers = users.filter(u => u.role !== 'admin');
        normalUsers.forEach(u => {
            userRows += `<tr><td>${u.id || '-'}</td><td><strong>${u.name}</strong></td><td><small>${u.email}</small></td></tr>`;
        });
        
        const totalVisits = Object.values(visitors).reduce((a,b)=>a+b, 0);
        statsContainer.innerHTML = "            <div class='custom-grid' style='display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; margin-bottom:2rem;'>                <div class='p-4 border rounded-xl shadow-sm text-center bg-white hover-scale' style='border-top:4px solid var(--primary-color);'>                    <h4 class='text-dark mb-2' style='font-size:1.1rem; text-transform:uppercase; letter-spacing:1px;'><i class='fa-solid fa-users text-primary'></i> Total Pengguna</h4>                    <span class='font-bold text-primary' style='font-size:3rem; line-height:1;'>" + normalUsers.length + "</span>                </div>                <div class='p-4 border rounded-xl shadow-sm text-center bg-white hover-scale' style='border-top:4px solid var(--primary-color);'>                    <h4 class='text-dark mb-2' style='font-size:1.1rem; text-transform:uppercase; letter-spacing:1px;'><i class='fa-solid fa-eye text-primary'></i> Total Kunjungan</h4>                    <span class='font-bold text-primary' style='font-size:3rem; line-height:1;'>" + totalVisits + "</span>                </div>            </div>" +
        "<details style='margin-bottom:2rem; background:#fff; padding:1rem; border-radius:8px; border:1px solid #ddd; box-shadow:0 4px 6px rgba(0,0,0,0.05);'><summary style='cursor:pointer; font-weight:bold; font-size:1.1rem; color:var(--primary-color); outline:none; display:flex; align-items:center; gap:0.5rem;'><i class='fa-solid fa-address-book'></i> Tampilkan Data Pengguna Terdaftar (" + normalUsers.length + " Profil) ▼</summary><div class='table-responsive mt-4 mb-0'><table class='data-table admin-table' style='width:100%;'><thead style='background:var(--primary-color); color:white;'><tr><th>User ID</th><th>Nama</th><th>Email</th></tr></thead><tbody>" + (userRows || "<tr><td colspan='3' class='text-center'>Belum ada data pengguna.</td></tr>") + "</tbody></table></div></details>" +
        "<h4 class='mb-3 text-dark font-bold'><i class='fa-solid fa-chart-line text-primary'></i> Riwayat Kunjungan Harian</h4>            <table class='data-table admin-table' style='width:100%;'>                <thead style='background:var(--primary-color); color:white;'><tr><th>Tanggal</th><th>Jumlah Kunjungan</th></tr></thead>                <tbody>" + (visitorRows || "<tr><td colspan='2' class='text-center'>Belum ada data kunjungan hari ini.</td></tr>") + "</tbody>            </table>";
    }

    const orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
    const ordBody = document.getElementById('orderTableBody'); ordBody.innerHTML = '';
    
    if(orders.length === 0) {
        ordBody.innerHTML = '<tr><td colspan="6" class="text-center">Database pesanan kosong.</td></tr>';
    } else {
        const revOrders = [...orders].reverse();
        revOrders.forEach(o => {
            const fTotal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(o.total);
            ordBody.innerHTML += `
                <tr>
                    <td class="font-bold">${o.id}</td>
                    <td style="font-size:0.9rem;">${o.date}</td>
                    <td><strong>${o.name}</strong><br><small>${o.phone}</small><br><small>${o.email}</small></td>
                    <td><span class="text-primary font-bold">${o.qty} Unit</span><br>${fTotal}</td>
                    <td>
                        <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)" ${o.status === 'Menunggu Pembayaran' ? 'disabled title="Belum dibayar, status tidak dapat diubah kecuali dihapus"' : ''}>
                            ${o.status === 'Menunggu Pembayaran' ? '<option value="Menunggu Pembayaran" selected>Menunggu Pembayaran</option>' : ''}
                            <option value="Diproses" ${o.status === 'Diproses'? 'selected':''}>Diproses</option>
                            <option value="Dikirim" ${o.status === 'Dikirim'? 'selected':''}>Dikirim</option>
                            <option value="Selesai" ${o.status === 'Selesai'? 'selected':''}>Selesai</option>
                        </select>
                    </td>
                    <td>
                        <button class="btn btn-outline" style="padding: 5px 10px; font-size: 0.8rem; background:#ff4c4c; color:white; border:none;" onclick="deleteOrder('${o.id}')">
                            <i class="fa-solid fa-trash"></i> Hapus
                        </button>
                    </td>
                </tr>`;
        });
    }

    const testis = JSON.parse(localStorage.getItem('synerva_testis')) || [];
    const tBody = document.getElementById('testiTableBody'); tBody.innerHTML = '';
    if(testis.length === 0) {
        tBody.innerHTML = '<tr><td colspan="5" class="text-center">Belum ada testimoni.</td></tr>';
    } else {
        testis.forEach(t => {
            tBody.innerHTML += `
                <tr><td>${t.id}</td><td>${t.date}</td><td>${t.name}</td><td style="max-width: 300px;">${t.content}</td>
                <td><button class="btn" style="padding: 5px 10px; font-size: 0.8rem; background:#ff4c4c; color:white; border:none;" onclick="deleteTesti(${t.id})">
                <i class="fa-solid fa-trash"></i> Hapus</button></td></tr>`;
        });
    }
}

function updateOrderStatus(id, newStatus) {
    let orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
    let targetOrder = null;
    orders = orders.map(o => { 
        if(String(o.id) === String(id)) {
            o.status = newStatus; 
            targetOrder = o;
        }
        return o; 
    });
    localStorage.setItem('synerva_orders', JSON.stringify(orders));
    
    // Tampilkan Toast Notifikasi di Layar
    showToast(currentLang === 'ID' ? `Pesanan ${id} kini berstatus: ${newStatus}!` : `Order ${id} is now: ${newStatus}!`);

    // Kirim notifikasi Email jika EmailJS Active
    if (targetOrder && typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        let msg = "";
        if (newStatus === "Diproses") msg = "Pembayaran Anda telah kami verifikasi. Saat ini pesanan sedang disiapkan di fasilitas kami.";
        if (newStatus === "Dikirim") msg = "Pesanan Anda telah diserahkan kepada kurir pengiriman dan sedang dalam perjalanan menuju tujuan Anda.";
        if (newStatus === "Selesai") msg = "Pesanan telah dikonfirmasi selesai. Terima kasih telah berbelanja produk Netra kami!";
        
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            to_name: targetOrder.name,
            to_email: targetOrder.email,
            order_id: targetOrder.id,
            subject: `Pembaruan Status Pesanan: ${newStatus}`,
            message: msg,
            status: newStatus,
            reply_to: "synervacorporation@gmail.com"
        }).catch(err => console.error("EmailJS Error: ", err));
    }
}

function deleteOrder(id) {
    if(confirm('Apakah Anda yakin ingin menghapus pesanan ini secara permanen?')) {
        let orders = JSON.parse(localStorage.getItem('synerva_orders')) || [];
        // Important: cast to String to ensure strict equality check succeeds securely!
        orders = orders.filter(o => String(o.id) !== String(id));
        localStorage.setItem('synerva_orders', JSON.stringify(orders));
        loadAdminData();
    }
}

function deleteTesti(idNumber) {
    if(confirm('Hapus testimoni ini?')) {
        let testis = JSON.parse(localStorage.getItem('synerva_testis')) || [];
        testis = testis.filter(t => parseInt(t.id) !== parseInt(idNumber));
        localStorage.setItem('synerva_testis', JSON.stringify(testis));
        loadTestimonials(); loadAdminData();
    }
}

// ==========================================
// 10. FAQ ACCORDION
// ==========================================
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement; const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
        if(!isActive) item.classList.add('active');
    });
});

// ==========================================
// 11. CONTACT CONFIRMATIONS
// ==========================================
function confirmWhatsapp(e) {
    if(!confirm(currentLang === 'ID' ? "Buka tautan eksternal ke WhatsApp Chat?" : "Open external link to WhatsApp Chat?")) e.preventDefault();
}

// ==========================================
// 12. 3D VIEWER LOGIC 
// ==========================================
// Note: 3D Viewer is now handled entirely by Google's <model-viewer> web component in HTML.
// No extra JavaScript initialization is required.


