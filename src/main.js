// Embedded Mock Data directly for complete 3-file pure JS compliance with User Request
const MOCK_SELLERS = [
  {
    id: "seller_1",
    name: "Raudh Rama",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    university: "UB / Suhat",
    rating: 4.9,
    responseRate: "98%"
  },
  {
    id: "seller_2",
    name: "Budi Kos",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    university: "UM / Sigura-gura",
    rating: 4.7,
    responseRate: "92%"
  },
  {
    id: "seller_3",
    name: "Kiki Kame",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    university: "UB / Dieng",
    rating: 4.8,
    responseRate: "100%"
  },
  {
    id: "seller_4",
    name: "Diky Dinoyo",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    university: "UMM / Dinoyo",
    rating: 4.6,
    responseRate: "89%"
  }
];

const MOCK_PRODUCTS = [
  {
    id: "prod_1",
    title: "Kasur Single Foam Super Comfort",
    price: 350000,
    category: "Furniture",
    condition: "Bekas - Kondisi Baik",
    location: "UB / Suhat",
    description: "Dijual kasur single ukuran 90x200cm karena sudah mau lulus. Busa masih tebal dan tidak kempes, hanya dipakai 1.5 tahun. Bersih, selalu pakai sprei berkualitas. Free bantal kapuk jika tidak nego!",
    seller: MOCK_SELLERS[0],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_2",
    title: "Meja Belajar Kayu Minimalis Lipat",
    price: 120000,
    category: "Furniture",
    condition: "Bekas - Seperti Baru",
    location: "UM / Sigura-gura",
    description: "Meja belajar portable kayu pinus solid, kaki besi kokoh bisa dilipat. Sangat hemat ruang untuk ukuran kamar kos minimalis. Ringan dibawa pas pindahan kos.",
    seller: MOCK_SELLERS[1],
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_3",
    title: "Rice Cooker Cosmos 0.8L Hemat Listrik",
    price: 185000,
    category: "Kitchenware",
    condition: "Bekas - Kondisi Baik",
    location: "UB / Suhat",
    description: "Rice cooker mini kapasitas 0.8 liter, muat buat 1-3 orang kos. Konsumsi listrik ramah di kantong cuma 300W saat memasak. Panci teflon anti lengket masih mulus tanpa baret parah.",
    seller: MOCK_SELLERS[0],
    images: [
      "https://images.unsplash.com/photo-1544224010-2143c829e50f?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_4",
    title: "Lampu Belajar LED Ring Light Fleksibel",
    price: 65000,
    category: "Electronics",
    condition: "Baru",
    location: "UB / Dieng",
    description: "Lampu meja belajar dengan kabel USB, kecerahan bisa diatur 3 tingkat (cool, warm, natural). Leher fleksibel bisa ditekuk 360 derajat sesuai kebutuhan. Kondisi baru, salah beli warna.",
    seller: MOCK_SELLERS[2],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_5",
    title: "Kursi Kerja Ergonomis Jaring",
    price: 240000,
    category: "Furniture",
    condition: "Bekas - Cukup Baik",
    location: "UMM / Dinoyo",
    description: "Kursi jaring dengan penopang pinggang. Hidrolik untuk naik turun masih lancar jaya, roda bisa berputar halus. Ada sedikit noda kosmetik pemakaian wajar, tapi fungsional 100%.",
    seller: MOCK_SELLERS[3],
    images: [
      "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_6",
    title: "Kipas Angin Berdiri Miyako 16 Inch",
    price: 150000,
    category: "Electronics",
    condition: "Bekas - Kondisi Baik",
    location: "UM / Sigura-gura",
    description: "Kipas berdiri ukuran besar 16 inch biar kosan gak sumpek. Angin super kencang, 3 speed level. Putaran swing kanan-kiri normal, suara motor halus tidak berisik di malam hari.",
    seller: MOCK_SELLERS[1],
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_7",
    title: "Kompor Gas Portable + Gas Kaleng Penuh",
    price: 95000,
    category: "Kitchenware",
    condition: "Bekas - Sangat Baik",
    location: "UB / Dieng",
    description: "Cocok buat yang mau masak mie instan atau shabu-shabu di kosan. Kompor portable merk Progas, aman dengan case jinjing plastik. Dapat bonus 1 kaleng gas baru siap pakai.",
    seller: MOCK_SELLERS[2],
    images: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
    ]
  },
  {
    id: "prod_8",
    title: "Buku Paket Desain Grafis & UI/UX Dasar",
    price: 50000,
    category: "Books",
    condition: "Bekas - Kondisi B-aja",
    location: "UMM / Dinoyo",
    description: "Buku teori dasar UI/UX dan prinsip layout visual. Sangat berguna buat mahasiswa DKV atau Ilmu Komputer Malang. Tidak ada coretan parah, bersampul plastik rapi.",
    seller: MOCK_SELLERS[3],
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600"
    ]
  }
];

const MOCK_CHATS = [
  {
    id: "chat_1",
    product: MOCK_PRODUCTS[0],
    partner: MOCK_SELLERS[0],
    messages: [
      {
        id: "m1",
        senderId: "me",
        text: "Halo Kak Raudh! Kasur foamnya masih ada? Bisa dinego dikit kah harganya?",
        timestamp: "09:12 WIB",
        isOutgoing: true
      },
      {
        id: "m2",
        senderId: "seller_1",
        text: "Halo! Masih ada kok Kak. Waduh kalau nego tipis-tipis boleh lah Kak, mau dilepas berapa emangnya?",
        timestamp: "09:30 WIB",
        isOutgoing: false
      },
      {
        id: "m3",
        senderId: "me",
        text: "Kalau Rp 320.000 gimana Kak? Nanti sore langsung saya ambil ke kosan Kakak di Suhat dekat Patung Pesawat.",
        timestamp: "09:35 WIB",
        isOutgoing: true
      },
      {
        id: "m4",
        senderId: "seller_1",
        text: "Boleh deh Kak, pas banget saya lagi packing barang juga. Lokasi kos nanti saya share-loc ya, panggil aja di gerbang.",
        timestamp: "09:42 WIB",
        isOutgoing: false
      }
    ]
  },
  {
    id: "chat_2",
    product: MOCK_PRODUCTS[1],
    partner: MOCK_SELLERS[1],
    messages: [
      {
        id: "m5",
        senderId: "seller_2",
        text: "Gimana Kak Meja Lipatnya jadi diambil? Udah ada yang nawar juga nih.",
        timestamp: "Kemarin, 15:00 WIB",
        isOutgoing: false
      },
      {
        id: "m6",
        senderId: "me",
        text: "Iya Kak Budi, jadi! Tapi boleh minta detail foto bagian engsel lipatnya gak Kak? Mau mastiin gak berkarat.",
        timestamp: "Kemarin, 15:10 WIB",
        isOutgoing: true
      },
      {
        id: "m7",
        senderId: "seller_2",
        text: "Lancar jaya Kak engselnya stainless steel anti karat. Bentar ya pas pulang kos saya fotokan.",
        timestamp: "Kemarin, 15:15 WIB",
        isOutgoing: false
      }
    ]
  }
];

// Application State Variables
let products = [...MOCK_PRODUCTS];
let chatSessions = JSON.parse(JSON.stringify(MOCK_CHATS)); // deep copy to let conversations grow

let activeScreen = "landing"; // "landing" | "auth" | "detail" | "jual" | "chat"
let searchQuery = "";
let selectedCategory = "All";
let selectedProduct = products[0] || MOCK_PRODUCTS[0];
let selectedSessionId = "chat_1";

let isLoggedIn = true; // default logged in for seamless demoing!
let userEmail = "andiiinnnm@gmail.com";

const currentUserObj = {
  id: "me_seller",
  name: "Andini Fitri",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  university: "UB / Ketawanggede",
  rating: 5.0,
  responseRate: "100%"
};

// Formatting utilities
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}

// Defensive overlay wrapper for Lucide Icons
function safeCreateIcons() {
  try {
    if (typeof lucide !== 'undefined' && lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  } catch (err) {
    console.warn("Lucide could not render icons in this context:", err);
  }
}

// Visual State Router manager
function setActiveScreen(screenName) {
  activeScreen = screenName;

  // Toggle CSS hidden tags for our views
  document.getElementById('landing-screen').classList.add('hidden');
  document.getElementById('detail-screen').classList.add('hidden');
  document.getElementById('jual-screen').classList.add('hidden');
  document.getElementById('chat-screen').classList.add('hidden');
  document.getElementById('auth-screen').classList.add('hidden');

  const mainHeader = document.getElementById('main-header');
  const mainContentFlow = document.getElementById('main-content-flow');
  const appFooter = document.getElementById('application-footer');

  // Offset paddings on secondary portals
  if (screenName === "auth") {
    if (mainHeader) mainHeader.classList.add('hidden');
    if (appFooter) appFooter.classList.add('hidden');
    if (mainContentFlow) mainContentFlow.className = "flex-1 w-full mx-auto";
  } else {
    if (mainHeader) mainHeader.classList.remove('hidden');
    if (appFooter) appFooter.classList.remove('hidden');
    if (mainContentFlow) mainContentFlow.className = "flex-1 w-full mx-auto pt-[88px] md:pt-[96px]";
  }

  // Render on show
  if (screenName === "landing") {
    document.getElementById('landing-screen').classList.remove('hidden');
  } else if (screenName === "detail") {
    document.getElementById('detail-screen').classList.remove('hidden');
  } else if (screenName === "jual") {
    document.getElementById('jual-screen').classList.remove('hidden');
  } else if (screenName === "chat") {
    document.getElementById('chat-screen').classList.remove('hidden');
  } else if (screenName === "auth") {
    document.getElementById('auth-screen').classList.remove('hidden');
  }

  // Keep navigation active states visually synced
  const beliBtn = document.getElementById('nav-beli-btn');
  const chatBtn = document.getElementById('nav-chat-btn');
  const jualBtn = document.getElementById('nav-jual-btn');

  if (beliBtn) {
    if (screenName === "landing") {
      beliBtn.className = "font-sans font-bold text-sm tracking-wide uppercase transition-colors text-brand-primary underline underline-offset-8 decoration-2 cursor-pointer";
    } else {
      beliBtn.className = "font-sans font-bold text-sm tracking-wide uppercase transition-colors text-gray-600 hover:text-brand-primary cursor-pointer";
    }
  }

  if (chatBtn) {
    if (screenName === "chat") {
      chatBtn.className = "relative flex items-center gap-1.5 font-sans font-bold text-sm tracking-wide uppercase transition-colors text-brand-primary underline underline-offset-8 decoration-2 cursor-pointer";
    } else {
      chatBtn.className = "relative flex items-center gap-1.5 font-sans font-bold text-sm tracking-wide uppercase transition-colors text-gray-600 hover:text-brand-primary cursor-pointer";
    }
  }

  // Smooth scroll
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------------------------------------------
// 2. PRODUCT EXPLORATION RENDERING (LANDING)
// ---------------------------------------------
function renderProducts() {
  const container = document.getElementById('product-grid');
  if (!container) return;

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Items indicator
  const indicator = document.getElementById('items-found-indicator');
  if (indicator) {
    indicator.textContent = `${filtered.length} Items ditemukan`;
  }

  // Subtitle contexts
  const titleContext = document.getElementById('feed-title-context');
  const subtitleContext = document.getElementById('feed-subtitle-context');
  if (titleContext && subtitleContext) {
    if (searchQuery) {
      titleContext.textContent = "Hasil Pencarian";
      subtitleContext.textContent = `Hasil pencarian untuk "${searchQuery}"`;
    } else {
      titleContext.textContent = "Eksplorasi Barang Kos Terbaru";
      subtitleContext.textContent = "Menampilkan barang segar di kosan sekitar Universitas di Malang";
    }
  }

  if (filtered.length === 0) {
    container.className = "block w-full";
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center p-12 bg-white rounded-none border border-brand-border text-center">
        <div class="p-4 bg-brand-bg border border-brand-border rounded-none text-brand-primary mb-4">
          <i data-lucide="sofa" class="h-8 w-8"></i>
        </div>
        <h3 class="font-display font-semibold text-lg text-brand-primary mb-2">Barang Kos Tidak Ditemukan</h3>
        <p class="font-sans text-sm text-gray-500 max-w-sm mb-4">
          Maaf, pencarian atau filter kategori saat ini tidak menemukan kecocokan barang di Malang.
        </p>
        <button
          id="reset-filter-btn"
          class="text-xs bg-brand-primary text-white px-4 py-2 rounded-none font-display font-bold uppercase tracking-wide cursor-pointer"
        >
          Reset Semua Filter
        </button>
      </div>
    `;
    
    const resetFilterBtn = document.getElementById('reset-filter-btn');
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        selectedCategory = "All";
        searchQuery = "";
        const searchInput = document.getElementById('navbar-search-input');
        if (searchInput) searchInput.value = "";
        updateSearchClearBtn();
        renderCategories();
        renderProducts();
      });
    }

    safeCreateIcons();
    return;
  }

  container.className = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6";
  container.innerHTML = filtered.map((prod) => {
    const formattedPrice = formatRupiah(prod.price);
    const firstName = (prod.seller && prod.seller.name) ? prod.seller.name.split(" ")[0] : "Penjual";
    const shortCondition = (prod.condition) ? prod.condition.split(" -")[0] : "Bekas";
    return `
      <div
        class="product-card group cursor-pointer rounded-none border border-brand-border bg-white overflow-hidden hover:border-brand-primary transition-all duration-300 flex flex-col animate-fade-in"
        data-id="${prod.id}"
        id="product-card-${prod.id}"
      >
        <!-- Image Placeholder -->
        <div class="relative h-48 bg-brand-bg overflow-hidden flex items-center justify-center border-b border-brand-border">
          <img
            src="${prod.images[0]}"
            alt="${prod.title}"
            class="w-full h-full object-cover transition-transform duration-300"
            onerror="this.src='https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600'"
          />
          <span class="absolute top-3 left-3 text-[9px] font-sans font-bold bg-[#FFF8EC] text-brand-primary border border-brand-border px-2.5 py-0.5 rounded-none uppercase tracking-wider">
            ${prod.category}
          </span>
          <div class="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>

        <!-- Info Block -->
        <div class="p-4 flex flex-col flex-grow justify-between gap-3">
          <div class="space-y-1">
            <div class="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-secondary font-sans leading-none">
              <i data-lucide="map-pin" class="h-3 w-3 text-brand-secondary shrink-0"></i>
              <span class="truncate">${prod.location}</span>
            </div>
            <h3 class="font-sans font-bold text-[14px] text-gray-800 line-clamp-2 leading-tight group-hover:text-brand-primary transition-colors">
              ${prod.title}
            </h3>
          </div>

          <div class="space-y-2.5 pt-2 border-t border-brand-border/40">
            <div class="font-display text-base font-bold text-brand-primary">
              ${formattedPrice}
            </div>

            <div class="h-8 relative overflow-hidden">
              <div class="absolute inset-0 flex items-center justify-center transform translate-y-0 group-hover:-translate-y-full transition-transform duration-300">
                <span class="font-sans text-[11px] text-gray-400">Oleh ${firstName} • ${shortCondition}</span>
              </div>
              <div class="absolute inset-0 flex items-center justify-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span class="w-full text-center block rounded-none border border-brand-primary bg-brand-primary/5 py-1 text-xs font-display font-bold uppercase tracking-wider text-brand-primary">
                  Hubungi Penjual
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Click selectors
  container.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const found = products.find((p) => p.id === id);
      if (found) {
        handleSelectProduct(found);
      }
    });
  });

  safeCreateIcons();
}

function renderCategories() {
  const container = document.getElementById('categories-grid-container');
  if (!container) return;

  const cats = [
    { name: "All", label: "Semua Barang", icon: "grid" },
    { name: "Furniture", label: "Furniture", icon: "sofa" },
    { name: "Electronics", label: "Electronics", icon: "laptop" },
    { name: "Kitchenware", label: "Kitchenware", icon: "chef-hat" },
    { name: "Books", label: "Books", icon: "book-open" },
  ];

  container.innerHTML = cats.map((cat) => {
    const isActive = selectedCategory === cat.name;
    const btnCls = isActive
      ? "flex items-center gap-3 px-4 py-3.5 rounded-none border transition-all text-left bg-brand-primary text-[#FFF8EC] border-brand-primary group cursor-pointer"
      : "flex items-center gap-3 px-4 py-3.5 rounded-none border transition-all text-left bg-white border-brand-border hover:border-brand-primary group cursor-pointer";
    
    const iconWrapperCls = isActive
      ? "p-2 rounded-none transition-transform group-hover:scale-105 bg-white/20 text-[#FFF8EC]"
      : "p-2 rounded-none transition-transform group-hover:scale-105 bg-brand-bg text-brand-primary border border-brand-border";

    const titleCls = isActive
      ? "font-display text-xs font-bold uppercase tracking-wide leading-tight text-[#FFF8EC]"
      : "font-display text-xs font-bold uppercase tracking-wide leading-tight text-gray-800";

    const subtitleCls = isActive
      ? "font-sans text-[10px] mt-0.5 text-white/80"
      : "font-sans text-[10px] mt-0.5 text-gray-400";

    return `
      <button
        class="cat-select-btn ${btnCls}"
        data-name="${cat.name}"
        id="cat-btn-${cat.name}"
      >
        <div class="${iconWrapperCls}">
          <i data-lucide="${cat.icon}" class="h-5 w-5"></i>
        </div>
        <div>
          <div class="${titleCls}">
            ${cat.label}
          </div>
          <div class="${subtitleCls}">
            Peralatan Kos
          </div>
        </div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.cat-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.getAttribute('data-name');
      renderCategories();
      renderProducts();
    });
  });

  safeCreateIcons();
}

// ---------------------------------------------
// 3. PRODUCT DETAIL PAGE
// ---------------------------------------------
let detailImageIndex = 0;

function handleSelectProduct(product) {
  selectedProduct = product;
  detailImageIndex = 0;
  setActiveScreen("detail");
  renderDetailScreen();
}

function renderDetailScreen() {
  const prod = selectedProduct;
  if (!prod) return;

  // Set visual images
  const mainImage = document.getElementById('detail-main-image');
  if (mainImage) {
    mainImage.src = prod.images[detailImageIndex] || "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600";
  }

  // Set typography descriptors
  document.getElementById('detail-category-badge').textContent = prod.category;
  document.getElementById('detail-condition-badge').textContent = prod.condition;
  document.getElementById('detail-title').textContent = prod.title;
  document.getElementById('detail-price').textContent = formatRupiah(prod.price);
  document.getElementById('detail-location-text').textContent = prod.location;
  document.getElementById('detail-category-text').textContent = prod.category;
  document.getElementById('detail-description').textContent = prod.description;

  // Seller specifications
  document.getElementById('detail-seller-avatar').src = prod.seller.avatar;
  document.getElementById('detail-seller-name').textContent = prod.seller.name;
  document.getElementById('detail-seller-univ').textContent = prod.seller.university;
  document.getElementById('detail-seller-rating').textContent = prod.seller.rating.toFixed(1);
  document.getElementById('detail-seller-response').textContent = `Membalas ${prod.seller.responseRate}`;

  const ownBadge = document.getElementById('detail-seller-own-badge');
  if (ownBadge) {
    if (prod.seller.id === currentUserObj.id) {
      ownBadge.classList.remove('hidden');
    } else {
      ownBadge.classList.add('hidden');
    }
  }

  // Render Thumbnails row
  const thumbRow = document.getElementById('detail-thumbnails-row');
  if (thumbRow) {
    if (prod.images.length > 1) {
      thumbRow.classList.remove('hidden');
      thumbRow.innerHTML = prod.images.map((img, idx) => {
        const isSelected = detailImageIndex === idx;
        const borderCls = isSelected 
          ? "border-brand-primary scale-105" 
          : "border-brand-border hover:border-brand-secondary";
        return `
          <button
            class="detail-thumb-btn w-18 h-14 rounded-none overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${borderCls}"
            data-index="${idx}"
            id="thumb-btn-${idx}"
          >
            <img
              src="${img}"
              alt="${prod.title} view ${idx + 1}"
              class="w-full h-full object-cover"
              onerror="this.src='https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600'"
            />
          </button>
        `;
      }).join('');

      thumbRow.querySelectorAll('.detail-thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          detailImageIndex = parseInt(btn.getAttribute('data-index'), 10);
          renderDetailScreen();
        });
      });
    } else {
      thumbRow.classList.add('hidden');
    }
  }

  // Dynamic Contact CTA Block
  const ctaArea = document.getElementById('detail-cta-area');
  if (ctaArea) {
    if (prod.seller.id === currentUserObj.id) {
      ctaArea.innerHTML = `
        <div class="space-y-3 pt-1 text-left">
          <div class="p-3 bg-brand-secondary/20 border border-brand-primary/30 text-brand-primary text-xs font-sans font-bold leading-relaxed">
            📢 Ini adalah iklan yang Anda pasang. Anda bisa memantau penawaran masuk dari pembeli lain secara langsung lewat kotak pesan.
          </div>
          <button
            type="button"
            id="detail-view-messages-cta"
            class="w-full h-11 border-2 border-brand-primary text-brand-primary hover:bg-[#546B41]/10 bg-white font-display text-xs font-bold uppercase tracking-wider rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <i data-lucide="sparkles" class="h-4 w-4 shrink-0"></i>
            <span>Buka Kotak Pesan Masuk</span>
          </button>
        </div>
      `;

      document.getElementById('detail-view-messages-cta').addEventListener('click', () => {
        handleInitiateChat(prod);
      });
    } else {
      ctaArea.innerHTML = `
        <button
          id="detail-chat-cta"
          class="w-full h-12 bg-brand-primary hover:bg-[#435733] text-[#FFF8EC] font-display text-xs font-bold uppercase tracking-wider rounded-none transition-all duration-200 flex items-center justify-center gap-2 shadow-none active:scale-[0.98] cursor-pointer"
        >
          <i data-lucide="send" class="h-4 w-4 shrink-0"></i>
          <span>Chat Penjual</span>
        </button>
      `;

      document.getElementById('detail-chat-cta').addEventListener('click', () => {
        handleInitiateChat(prod);
      });
    }
  }

  safeCreateIcons();
}

// ---------------------------------------------
// 4. CHAT INTERACTIVE WINDOW (NEGO, CHIPS & ATTACHMENTS)
// ---------------------------------------------
function handleInitiateChat(product) {
  if (!isLoggedIn) {
    setActiveScreen("auth");
    setAuthNotification("error", "Kamu harus log in dengan email mahasiswa agar bisa menghubungi penjual.");
    return;
  }

  const isOwner = product.seller.id === currentUserObj.id;
  const partner = isOwner ? MOCK_SELLERS[0] : product.seller;

  // Attempt to load existing stream
  const existingSession = chatSessions.find(
    (session) => session.product.id === product.id && session.partner.id === partner.id
  );

  if (existingSession) {
    selectedSessionId = existingSession.id;
  } else {
    // Generate new session trace
    const newSessionId = "chat_session_" + Date.now();
    let initialMessages = [];
    
    if (isOwner) {
      initialMessages = [
        {
          id: "msg_init_" + Date.now(),
          senderId: partner.id,
          text: `Halo Kak ${currentUserObj.name}! Saya tertarik sekali dengan "${product.title}" dari iklan Kakak ini. Apakah barangnya masih murni fungsional dan boleh dinego tipis Kak?`,
          timestamp: "Baru saja",
          isOutgoing: false
        }
      ];
    } else {
      initialMessages = [
        {
          id: "msg_init_" + Date.now(),
          senderId: "me",
          text: `Halo Kak ${partner.name}! Saya tertarik dengan "${product.title}" seharga Rp ${product.price.toLocaleString("id-ID")}. Masih ada kah barangnya?`,
          timestamp: "Sekarang",
          isOutgoing: true
        }
      ];
    }

    const newSession = {
      id: newSessionId,
      product: product,
      partner: partner,
      messages: initialMessages
    };

    chatSessions = [newSession, ...chatSessions];
    selectedSessionId = newSessionId;
  }

  setActiveScreen("chat");
  renderChatScreen();
  showMobilePane("chat");
}

function renderChatScreen() {
  if (!isLoggedIn) {
    document.getElementById('chat-no-auth').classList.remove('hidden');
    document.getElementById('chat-interactive-container').classList.add('hidden');
    return;
  } else {
    document.getElementById('chat-no-auth').classList.add('hidden');
    document.getElementById('chat-interactive-container').classList.remove('hidden');
  }

  renderChatSidebar();
  renderActiveChatPane();
}

function renderChatSidebar() {
  const container = document.getElementById('chat-session-list');
  if (!container) return;

  container.innerHTML = chatSessions.map((session) => {
    const isSelected = session.id === selectedSessionId;
    const lastMsg = session.messages[session.messages.length - 1];
    const author = session.partner;
    const isActiveCls = isSelected ? "bg-[#DCCCAC]/30 font-semibold" : "bg-white hover:bg-[#FFF8EC]/40";
    
    const highlightBar = isSelected 
      ? `<span class="absolute left-0 top-0 bottom-0 w-[4px] bg-[#546B41]"></span>` 
      : "";

    const lastText = lastMsg ? lastMsg.text : "Belum ada pesan";
    const lastTime = (lastMsg && lastMsg.timestamp) ? lastMsg.timestamp.split(" ")[0] : "";

    return `
      <div
        class="chat-tab-item p-4 flex items-center justify-between cursor-pointer transition-colors relative group ${isActiveCls}"
        data-id="${session.id}"
        id="chat-tab-${session.id}"
      >
        ${highlightBar}
        <div class="flex items-center gap-3 w-full overflow-hidden">
          <div class="relative shrink-0">
            <img
              src="${author.avatar}"
              alt="${author.name}"
              class="w-11 h-11 rounded-none object-cover border border-brand-border"
            />
            <span class="absolute bottom-0 right-0 h-3 w-3 rounded-none bg-green-500 border border-white"></span>
          </div>

          <div class="font-sans text-xs w-full overflow-hidden text-left">
            <div class="flex justify-between items-center mb-0.5">
              <span class="font-bold text-gray-800 text-[13px] truncate">${author.name}</span>
              <span class="text-[9px] text-gray-400 font-medium shrink-0">
                ${lastTime}
              </span>
            </div>
            <div class="text-brand-primary font-bold text-[11px] truncate mb-0.5">
              ${session.product.title}
            </div>
            <div class="text-gray-500 truncate text-[11px] font-medium pr-4">
              ${lastText}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.chat-tab-item').forEach((item) => {
    item.addEventListener('click', () => {
      selectedSessionId = item.getAttribute('data-id');
      renderChatScreen();
      showMobilePane("chat");
    });
  });

  safeCreateIcons();
}

function renderActiveChatPane() {
  const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
  if (!activeSession) {
    document.getElementById('active-chat-pane').classList.add('hidden');
    return;
  } else {
    document.getElementById('active-chat-pane').classList.remove('hidden');
  }

  // Set avatar profiles
  document.getElementById('chat-partner-avatar').src = activeSession.partner.avatar;
  document.getElementById('chat-partner-name').textContent = activeSession.partner.name;
  document.getElementById('chat-partner-univ').textContent = activeSession.partner.university;

  // Mini summary
  document.getElementById('chat-product-image').src = activeSession.product.images[0];
  document.getElementById('chat-product-title').textContent = activeSession.product.title;
  document.getElementById('chat-product-price').textContent = formatRupiah(activeSession.product.price);

  // Messages Loop render
  const messagesContainer = document.getElementById('chat-messages-container');
  if (messagesContainer) {
    messagesContainer.innerHTML = activeSession.messages.map((msg) => {
      const isOutgoing = msg.isOutgoing;
      const justify = isOutgoing ? "justify-end" : "justify-start";
      const bubble = isOutgoing
        ? "bg-brand-secondary/30 border-brand-primary text-[#2D3A22] font-semibold"
        : "bg-white border-brand-border text-gray-800";
      
      const doubleCheck = isOutgoing
        ? `<i data-lucide="check-check" class="h-3 w-3 text-brand-primary ml-1.5 inline-block align-middle"></i>`
        : "";

      return `
        <div class="flex w-full ${justify} animate-fade-in">
          <div class="max-w-[70%] space-y-1">
            <div class="p-3.5 rounded-none border leading-relaxed text-sm text-left ${bubble}">
              ${msg.text}
            </div>
            <div class="flex items-center gap-1 text-[9px] text-gray-400 ${isOutgoing ? "justify-end" : "justify-start"}">
              <span>${msg.timestamp}</span>
              ${doubleCheck}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Smooth scrolls
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Quick suggestion prompts
  const suggestionsBox = document.getElementById('quick-suggestions-btn-box');
  if (suggestionsBox) {
    const suggestions = [
      "Apakah barang masih mulus Kak?",
      "Bisa COD sore ini dekat kampus?",
      "Kelengkapannya ada apa saja ya?",
      "Boleh tawar pasnya berapa Kak?"
    ];

    suggestionsBox.innerHTML = suggestions.map((suggestion) => {
      return `
        <button
          type="button"
          class="chat-suggest-btn px-2.5 py-1 bg-white border border-brand-border text-gray-700 hover:border-brand-primary hover:text-brand-primary hover:bg-brand-secondary/10 transition-all whitespace-nowrap active:scale-[0.98] cursor-pointer"
          data-text="${suggestion}"
        >
          💬 ${suggestion}
        </button>
      `;
    }).join('');

    suggestionsBox.querySelectorAll('.chat-suggest-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const txt = btn.getAttribute('data-text');
        handleSendMessage(activeSession.id, txt, true);

        // Simulated replies
        setTimeout(() => {
          let reply = "Iya Kak, siap!";
          if (txt.includes("mulus")) {
            reply = "Mulus banget Kak, sesuai foto, pemakaian pribadi selalu dirawat.";
          } else if (txt.includes("COD")) {
            reply = "Bisa banget Kak, senggang saya sore ini jam 4 ke atas. Ketemu di depan gerbang UB ya.";
          } else if (txt.includes("Kelengkapan")) {
            reply = "Sesuai deskripsi Kak, semua aksesoris original bawaan pabrik masih lengkap kap.";
          } else if (txt.includes("tawar")) {
            reply = "Wah tipis saja ya Kak, harganya sudah murah meriah khusus mahasiswa.";
          }
          handleSendMessage(activeSession.id, reply, false);
        }, 1200);
      });
    });
  }

  safeCreateIcons();
}

function handleSendMessage(sessionId, text, isOutgoing) {
  const session = chatSessions.find((s) => s.id === sessionId);
  if (!session) return;

  const timestamp = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit"
  }) + " WIB";

  const newMsg = {
    id: "msg_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
    senderId: isOutgoing ? "me" : session.partner.id,
    text,
    timestamp,
    isOutgoing
  };

  session.messages.push(newMsg);

  renderChatSidebar();
  renderActiveChatPane();
}

function showMobilePane(pane) {
  const sidebar = document.getElementById('chat-sidebar');
  const activePane = document.getElementById('active-chat-pane');
  if (pane === "list") {
    sidebar.classList.remove('hidden', 'md:flex');
    sidebar.classList.add('flex');
    activePane.classList.remove('flex');
    activePane.classList.add('hidden', 'md:flex');
  } else {
    sidebar.classList.remove('flex');
    sidebar.classList.add('hidden', 'md:flex');
    activePane.classList.remove('hidden', 'md:flex');
    activePane.classList.add('flex');
  }
}

// ---------------------------------------------
// 5. JUAL PORTAL / BUKA LAPAK PORTAL
// ---------------------------------------------
let jualUploadedImages = [];

function setupJualPortal() {
  const uploadBtns = document.querySelectorAll('.sim-pic-btn');
  const statusBar = document.getElementById('uploaded-files-status-bar');
  const thumbnailsMini = document.getElementById('uploaded-thumbnails-mini');
  const clearBtn = document.getElementById('uploaded-clear-btn');
  const descTextarea = document.getElementById('input-deskripsi-barang');
  const textCounter = document.getElementById('char-counter');
  const form = document.getElementById('jual-listing-form');
  const errorBanner = document.getElementById('jual-error-banner');

  if (descTextarea && textCounter) {
    descTextarea.addEventListener('input', () => {
      textCounter.textContent = `${descTextarea.value.length} karakter`;
    });
  }

  // Previews mock loaders logic
  uploadBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgUrl = btn.getAttribute('data-sim-img');
      
      if (jualUploadedImages.length >= 3) {
        if (errorBanner) {
          errorBanner.textContent = "⚠️ Maksimal 3 foto untuk wireframe ini!";
          errorBanner.classList.remove('hidden');
        }
        return;
      }

      jualUploadedImages.push(imgUrl);
      if (errorBanner) errorBanner.classList.add('hidden');
      renderJualUploadedPreviews();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      jualUploadedImages = [];
      renderJualUploadedPreviews();
    });
  }

  function renderJualUploadedPreviews() {
    if (jualUploadedImages.length > 0) {
      if (statusBar) statusBar.classList.remove('hidden');
      if (thumbnailsMini) {
        thumbnailsMini.innerHTML = jualUploadedImages.map((url) => {
          return `
            <div class="w-12 h-10 rounded-none border border-brand-border overflow-hidden shrink-0">
              <img src="${url}" alt="upload preview" class="w-full h-full object-cover">
            </div>
          `;
        }).join('');
      }
    } else {
      if (statusBar) statusBar.classList.add('hidden');
      if (thumbnailsMini) thumbnailsMini.innerHTML = "";
    }
  }

  // Setup radio condition card actions
  const condGroup = document.getElementById('radio-conditions-group');
  if (condGroup) {
    const labels = condGroup.querySelectorAll('.condition-pill-label');
    labels.forEach((label) => {
      label.addEventListener('click', () => {
        labels.forEach((l) => {
          l.className = "condition-pill-label flex items-center gap-3 px-3.5 py-2.5 rounded-none border cursor-pointer bg-white border-brand-border text-gray-700 hover:bg-gray-50";
        });
        label.className = "condition-pill-label flex items-center gap-3 px-3.5 py-2.5 rounded-none border cursor-pointer bg-[#546B41]/10 border-brand-primary text-brand-primary font-bold";
        label.querySelector('input').checked = true;
      });
    });
  }

  // Handle Form submit
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (errorBanner) errorBanner.classList.add('hidden');

      const titleVal = document.getElementById('input-nama-barang').value.trim();
      const catVal = document.getElementById('input-kategori-barang').value;
      const priceStr = document.getElementById('input-harga-barang').value.replace(/\D/g, "");
      const descVal = descTextarea ? descTextarea.value.trim() : "";

      const checkedCondNode = condGroup ? condGroup.querySelector('input[name="conditionGroup"]:checked') : null;
      const condVal = checkedCondNode ? checkedCondNode.value : "Bekas - Kondisi Baik";

      if (!titleVal) {
        if (errorBanner) {
          errorBanner.textContent = "⚠️ Nama barang wajib diisi!";
          errorBanner.classList.remove('hidden');
        }
        return;
      }

      const parsedPrice = parseInt(priceStr, 10);
      if (isNaN(parsedPrice) || parsedPrice <= 0) {
        if (errorBanner) {
          errorBanner.textContent = "⚠️ Harga barang wajib diisi dengan angka nominal valid!";
          errorBanner.classList.remove('hidden');
        }
        return;
      }

      if (!descVal || descVal.length < 15) {
        if (errorBanner) {
          errorBanner.textContent = "⚠️ Deskripsi barang minimal 15 karakter agar pembeli paham!";
          errorBanner.classList.remove('hidden');
        }
        return;
      }

      const finalImages = jualUploadedImages.length > 0 
        ? [...jualUploadedImages] 
        : ["https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600"]; //fallback

      const newProduct = {
        id: "prod_user_" + Date.now(),
        title: titleVal,
        price: parsedPrice,
        category: catVal,
        condition: condVal,
        location: currentUserObj.university,
        description: descVal,
        seller: currentUserObj,
        images: finalImages
      };

      // Push product to array
      products = [newProduct, ...products];

      // Form success state transition
      document.getElementById('jual-form-view').classList.add('hidden');
      const succView = document.getElementById('jual-success-view');
      if (succView) succView.classList.remove('hidden');

      // Clear layout values
      form.reset();
      jualUploadedImages = [];
      renderJualUploadedPreviews();
      if (textCounter) textCounter.textContent = "0 karakter";

      // Re-render radio defaults
      if (condGroup) {
        const labels = condGroup.querySelectorAll('.condition-pill-label');
        labels.forEach((l, idx) => {
          if (idx === 0) {
            l.className = "condition-pill-label flex items-center gap-3 px-3.5 py-2.5 rounded-none border cursor-pointer bg-[#546B41]/10 border-brand-primary text-brand-primary font-bold";
            l.querySelector('input').checked = true;
          } else {
            l.className = "condition-pill-label flex items-center gap-3 px-3.5 py-2.5 rounded-none border cursor-pointer bg-white border-brand-border text-gray-700 hover:bg-gray-50";
          }
        });
      }

      setTimeout(() => {
        if (succView) succView.classList.add('hidden');
        document.getElementById('jual-form-view').classList.remove('hidden');
        setActiveScreen("landing");
        renderProducts();
      }, 1500);

    });
  }
}

// ---------------------------------------------
// 6. AUTHENTICATION PAGES CONTROLLER
// ---------------------------------------------
function setAuthNotification(type, message) {
  const alertBox = document.getElementById('auth-toast-alert');
  const alertEmoji = document.getElementById('alert-type-emoji');
  const alertText = document.getElementById('alert-toast-message');

  if (!alertBox) return;

  if (type === "success") {
    alertBox.className = "mb-6 p-4 rounded-none border text-sm font-sans flex items-center gap-3 animate-fade-in bg-[#546B41]/10 text-brand-primary border-brand-primary/30 shadow-none";
    if (alertEmoji) alertEmoji.textContent = "🍂";
  } else {
    alertBox.className = "mb-6 p-4 rounded-none border text-sm font-sans flex items-center gap-3 animate-fade-in bg-red-50 text-red-700 border-red-200 shadow-none";
    if (alertEmoji) alertEmoji.textContent = "❌";
  }

  if (alertText) alertText.textContent = message;
  alertBox.classList.remove('hidden');
}

function clearAuthNotification() {
  const alertBox = document.getElementById('auth-toast-alert');
  if (alertBox) {
    alertBox.classList.add('hidden');
  }
}

function handleLoginSuccess(email) {
  isLoggedIn = true;
  userEmail = email;
  renderAuthBadge();
  setActiveScreen("landing");
}

function handleLogout() {
  isLoggedIn = false;
  userEmail = "";
  renderAuthBadge();
  setActiveScreen("landing");
}

function renderAuthBadge() {
  const container = document.getElementById('auth-state-area');
  if (!container) return;

  if (isLoggedIn) {
    const emailPrefix = (userEmail) ? userEmail.split("@")[0] : "Anak Kos";
    const firstLetter = (userEmail || "A").charAt(0).toUpperCase();

    container.innerHTML = `
      <div class="flex items-center gap-3" id="user-logged-in-badge">
        <div class="flex flex-col items-end">
          <span class="text-[10px] uppercase font-bold font-sans text-brand-secondary">Anak Kos</span>
          <span class="text-xs font-sans font-bold text-brand-primary max-w-[124px] truncate" title="${userEmail}">
            ${emailPrefix}
          </span>
        </div>
        <div
          id="logout-avatar-btn"
          class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-brand-border bg-[#FFF8EC] text-brand-primary hover:bg-[#DCCCAC]/30 font-display font-bold text-sm"
          title="Keluar / Logout"
        >
          ${firstLetter}
        </div>
      </div>
    `;

    document.getElementById('logout-avatar-btn').addEventListener('click', () => {
      handleLogout();
    });

  } else {
    container.innerHTML = `
      <button
        id="nav-login-btn"
        class="flex items-center gap-1.5 font-sans font-bold text-sm tracking-wide uppercase transition-colors text-gray-600 hover:text-brand-primary cursor-pointer border-0 bg-transparent outline-none"
      >
        <i data-lucide="log-in" class="h-4 w-4"></i>
        Masuk
      </button>
    `;

    document.getElementById('nav-login-btn').addEventListener('click', () => {
      setActiveScreen("auth");
    });
  }

  safeCreateIcons();
}

function setupAuthListeners() {
  const toggleLogin = document.getElementById('toggle-login-tab');
  const toggleRegister = document.getElementById('toggle-register-tab');
  const loginForm = document.getElementById('login-form');
  const rForm = document.getElementById('register-form');
  const authTitle = document.getElementById('auth-form-title');
  const authSubtitle = document.getElementById('auth-form-subtitle');

  if (!toggleLogin || !toggleRegister) return;

  toggleLogin.addEventListener('click', () => {
    toggleLogin.className = "py-4 font-display text-base font-bold transition-all text-center border-r border-brand-border bg-[#FFF8EC] text-brand-primary border-b-4 border-b-brand-primary cursor-pointer";
    toggleRegister.className = "py-4 font-display text-base font-bold transition-all text-center bg-white text-gray-400 hover:text-gray-600 cursor-pointer";
    loginForm.classList.remove('hidden');
    rForm.classList.add('hidden');
    authTitle.textContent = "Selamat Datang";
    authSubtitle.textContent = "Masuk untuk membeli, memasang iklan, atau berkirim pesan ke penjual";
    clearAuthNotification();
  });

  toggleRegister.addEventListener('click', () => {
    toggleRegister.className = "py-4 font-display text-base font-bold transition-all text-center bg-[#FFF8EC] text-brand-primary border-b-4 border-b-brand-primary cursor-pointer";
    toggleLogin.className = "py-4 font-display text-base font-bold transition-all text-center border-r border-brand-border bg-white text-gray-400 hover:text-gray-600 cursor-pointer";
    rForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    authTitle.textContent = "Gabung ReKos";
    authSubtitle.textContent = "Mulai sirkulasi barang ramah lingkungan dengan akun mahasiswa Malang";
    clearAuthNotification();
  });

  // Toggle hyperlinks inside forms
  document.getElementById('link-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    toggleRegister.click();
  });

  document.getElementById('link-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    toggleLogin.click();
  });

  // Login execution
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email-input').value.trim();
    const pass = document.getElementById('login-password-input').value;

    if (!email || !pass) {
      setAuthNotification("error", "Mohon isi semua kolom untuk masuk!");
      return;
    }

    setAuthNotification("success", `Selamat datang kembali! Berhasil masuk sebagai ${email}`);
    setTimeout(() => {
      handleLoginSuccess(email);
    }, 1200);
  });

  // Registration execution
  rForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name-input').value.trim();
    const univ = document.getElementById('register-univ-input').value.trim();
    const email = document.getElementById('register-email-input').value.trim();
    const pass = document.getElementById('register-password-input').value;

    if (!name || !univ || !email || !pass) {
      setAuthNotification("error", "Mohon isi semua kolom registrasi!");
      return;
    }

    setAuthNotification("success", `Akun berhasil dibuat! Selamat menjelajah, ${name}`);
    setTimeout(() => {
      handleLoginSuccess(email);
    }, 1200);
  });

  // Forget kata sandi Dialog
  document.getElementById('forgot-password-btn').addEventListener('click', () => {
    const emailVal = document.getElementById('login-email-input').value.trim() || "andiiinnnm@gmail.com";
    setAuthNotification("success", `Instruksi pemulihan kata sandi ReKos telah dikirim ke email: ${emailVal}`);
  });

  // SSO integrations
  document.getElementById('google-signin-btn').addEventListener('click', () => {
    setAuthNotification("success", "Sukses tersinkronisasi via Akun Google Universitas / Pribadi!");
    setTimeout(() => {
      handleLoginSuccess("andiiinnnm@gmail.com");
    }, 1200);
  });

  document.getElementById('facebook-signin-btn').addEventListener('click', () => {
    setAuthNotification("success", "Sukses masuk menggunakan akun Facebook!");
    setTimeout(() => {
      handleLoginSuccess("andini.fb@facebook.com");
    }, 1200);
  });

  document.getElementById('apple-signin-btn').addEventListener('click', () => {
    setAuthNotification("success", "Sukses masuk menggunakan Apple ID!");
    setTimeout(() => {
      handleLoginSuccess("andini.apple@icloud.com");
    }, 1200);
  });

  document.getElementById('phone-otp-signin-btn').addEventListener('click', () => {
    const phoneNum = prompt("Masukkan nomor WhatsApp / HP Anda untuk masuk:");
    if (phoneNum) {
      setAuthNotification("success", `Kode verifikasi OTP berhasil dikirim ke nomor ${phoneNum}!`);
      setTimeout(() => {
        handleLoginSuccess("user.hp@rekos.id");
      }, 1200);
    }
  });

  // Skip header links
  document.getElementById('auth-back-to-home').addEventListener('click', () => {
    setActiveScreen("landing");
  });
}

// ---------------------------------------------
// 7. HEADER SEARCHBAR & BUTTON GLOBAL ROUTING LISTENERS
// ---------------------------------------------
function setupGlobalNavigation() {
  // Logo
  const logo = document.getElementById('rekos-logo-container');
  if (logo) {
    logo.addEventListener('click', () => {
      searchQuery = "";
      const searchInput = document.getElementById('navbar-search-input');
      if (searchInput) searchInput.value = "";
      updateSearchClearBtn();
      selectedCategory = "All";
      renderCategories();
      renderProducts();
      setActiveScreen("landing");
    });
  }

  // Header navigation links
  document.getElementById('nav-beli-btn').addEventListener('click', () => {
    setActiveScreen("landing");
    renderCategories();
    renderProducts();
  });

  document.getElementById('nav-jual-btn').addEventListener('click', () => {
    if (!isLoggedIn) {
      setActiveScreen("auth");
    } else {
      setActiveScreen("jual");
    }
  });

  document.getElementById('nav-chat-btn').addEventListener('click', () => {
    if (!isLoggedIn) {
      setActiveScreen("auth");
    } else {
      setActiveScreen("chat");
      renderChatScreen();
    }
  });

  // Hero section explore actions
  const exploreBtn = document.getElementById('hero-explore-btn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', (e) => {
      // smooth scrolls locally instead of screen jumps if possible
      const feed = document.getElementById('feed-top');
      if (feed) {
        e.preventDefault();
        feed.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Searching actions
  const searchInput = document.getElementById('navbar-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const searchForm = document.getElementById('search-form');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateSearchClearBtn();
      if (activeScreen !== "landing") {
        setActiveScreen("landing");
      }
      renderProducts();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      updateSearchClearBtn();
      renderProducts();
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (activeScreen !== "landing") {
        setActiveScreen("landing");
        renderProducts();
      }
    });
  }

  // Jual Back CTA Cancellation links
  document.getElementById('jual-back-btn').addEventListener('click', () => {
    setActiveScreen("landing");
  });

  document.getElementById('jual-cancel-btn').addEventListener('click', () => {
    setActiveScreen("landing");
  });

  // Detail Page back button
  document.getElementById('detail-back-btn').addEventListener('click', () => {
    setActiveScreen("landing");
  });

  // Chat Page back details for non-auth
  document.getElementById('chat-goto-auth-btn').addEventListener('click', () => {
    setActiveScreen("auth");
  });
}

function updateSearchClearBtn() {
  const searchClearBtn = document.getElementById('search-clear-btn');
  if (searchClearBtn) {
    if (searchQuery) {
      searchClearBtn.classList.remove('hidden');
    } else {
      searchClearBtn.classList.add('hidden');
    }
  }
}

// ---------------------------------------------
// 8. CHAT INTERFACE AUX PANELS & FORM ACTIONS
// ---------------------------------------------
function setupChatAuxListeners() {
  const plusTrigger = document.getElementById('chat-plus-trigger');
  const plusMenu = document.getElementById('chat-plus-menu');
  const plusIconTurn = document.getElementById('plus-icon-turn');
  const radarIndicator = document.getElementById('attachment-radar-indicator');

  if (plusTrigger && plusMenu) {
    plusTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = plusMenu.classList.contains('hidden');
      if (isHidden) {
        plusMenu.classList.remove('hidden');
        if (plusIconTurn) plusIconTurn.classList.add('rotate-45');
        if (radarIndicator) radarIndicator.classList.add('hidden');
      } else {
        plusMenu.classList.add('hidden');
        if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');
      }
    });

    // Close on click out
    document.addEventListener('click', () => {
      if (!plusMenu.classList.contains('hidden')) {
        plusMenu.classList.add('hidden');
        if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');
      }
    });

    plusMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  const closeAttachmentBtn = document.getElementById('close-attachment-menu');
  if (closeAttachmentBtn && plusMenu) {
    closeAttachmentBtn.addEventListener('click', () => {
      plusMenu.classList.add('hidden');
      if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');
    });
  }

  // Tawar-menawar attachments
  const photoBtn = document.getElementById('attachment-photo-detail-btn');
  if (photoBtn) {
    photoBtn.addEventListener('click', () => {
      const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
      if (!activeSession) return;

      handleSendMessage(activeSession.id, "📸 [Lampiran Foto Baru] Halo Kak, ini foto detail kondisi barang dari sudut dekat, barangnya mulus & bebas minus.", true);
      if (plusMenu) plusMenu.classList.add('hidden');
      if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');

      setTimeout(() => {
        handleSendMessage(activeSession.id, "Bagus banget Kak kondisinya! Sesuai foto ya tidak berdebu juga.", false);
      }, 1200);
    });
  }

  const locBtn = document.getElementById('attachment-location-btn');
  if (locBtn) {
    locBtn.addEventListener('click', () => {
      const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
      if (!activeSession) return;

      handleSendMessage(activeSession.id, "📍 [Lokasi Kos] Jl. Veteran No. 8, Ketawanggede, Kota Malang (Depan gapura dekat Kampus UB)", true);
      if (plusMenu) plusMenu.classList.add('hidden');
      if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');

      setTimeout(() => {
        handleSendMessage(activeSession.id, "Oke sip Kak, dkt bgt deket UB ya, nanti sore jem 4 ketemu disana.", false);
      }, 1200);
    });
  }

  const discBtn = document.getElementById('attachment-discount-btn');
  if (discBtn) {
    discBtn.addEventListener('click', () => {
      const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
      if (!activeSession) return;

      const baseVal = activeSession.product.price;
      const negotiated = Math.floor(baseVal * 0.9 / 5000) * 5000;

      handleSendMessage(activeSession.id, `💸 [Tawar Harga] Kak, kalau boleh dinego diskon 10% jadi Rp ${negotiated.toLocaleString("id-ID")} pas ya? Langsung saya ambil sore ini.`, true);
      if (plusMenu) plusMenu.classList.add('hidden');
      if (plusIconTurn) plusIconTurn.classList.remove('rotate-45');

      setTimeout(() => {
        handleSendMessage(activeSession.id, "Waduh tipis ya kak.. Oke deh asal diambil sore ini juga ya, deal!", false);
      }, 1200);
    });
  }

  // Input Typing Send buttons check
  const inputMsg = document.getElementById('chat-message-input');
  const formSendBtn = document.getElementById('message-send-btn');
  const chatInputForm = document.getElementById('chat-input-form');

  if (inputMsg && formSendBtn) {
    inputMsg.addEventListener('input', () => {
      const length = inputMsg.value.trim().length;
      if (length > 0) {
        formSendBtn.classList.remove('bg-gray-300', 'cursor-not-allowed');
        formSendBtn.classList.add('bg-brand-primary', 'hover:bg-[#435733]', 'cursor-pointer');
        formSendBtn.disabled = false;
      } else {
        formSendBtn.classList.remove('bg-brand-primary', 'hover:bg-[#435733]', 'cursor-pointer');
        formSendBtn.classList.add('bg-gray-300', 'cursor-not-allowed');
        formSendBtn.disabled = true;
      }
    });
  }

  if (chatInputForm) {
    chatInputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
      if (!activeSession) return;

      const txt = inputMsg.value.trim();
      if (!txt) return;

      inputMsg.value = "";
      formSendBtn.classList.remove('bg-brand-primary', 'hover:bg-[#435733]', 'cursor-pointer');
      formSendBtn.classList.add('bg-gray-300', 'cursor-not-allowed');
      formSendBtn.disabled = true;

      handleSendMessage(activeSession.id, txt, true);

      // Automated answers
      setTimeout(() => {
        let reply = "Siap Kak, nanti dikabari lagi ya!";
        const isOwner = activeSession.product.seller.id === "me_seller";

        if (isOwner) {
          const lower = txt.toLowerCase();
          if (lower.includes("alamat") || lower.includes("kos") || lower.includes("lokasi") || lower.includes("veteran") || lower.includes("ub")) {
            reply = "Sip nuhun banget Kak alamat lengkapnya! Deket UB banget ya, gampang dicarinya. Nanti jam 4 sore saya langsung merapat ke depan gerbang kosan kakak.";
          } else if (lower.includes("nego") || lower.includes("harga") || lower.includes("diskon") || lower.includes("deal") || lower.includes("kurang") || lower.includes("murah")) {
            reply = "Alhamdulillah rezeki anak kos! Deal ya Kak harganya segitu, istimewa banget. Nanti sore langsung saya ambil barangnya.";
          } else if (lower.includes("mulus") || lower.includes("kondisi") || lower.includes("lecet") || lower.includes("minus")) {
            reply = "Wah mantap Kak, percaya kok sama kualitas barang mahasiswa UB mah dirawat dengan baik. Deal ya Kak!";
          } else {
            reply = "Wah siap Kak, makasih respons cepatnya ya! Kebetulan saya senggang sore ini jam 4, bisa langsung COD kesana untuk ambil barangnya.";
          }
        } else {
          if (activeSession.product.title.includes("Kasur")) {
            reply = "Boleh Kak, pas sore ngetes langsung aja di kamar kosan. Kosan nomor B9 ya, pagar hitam mampir aja.";
          } else if (activeSession.product.title.includes("Meja")) {
            reply = "Siap, aslinya mulus kok tinggal diangkut aja pake motor bisa kok diikat ditali rapi.";
          } else if (activeSession.product.title.includes("Rice")) {
            reply = "Iya betul Kak 0.8L pas banget buat masak nasi sama sekalian kukusan telur dan sayur.";
          } else {
            reply = "Bisa COD nanti sore jam 5 di depan gerbang kampus UB deket gapura ya Kak!";
          }
        }

        handleSendMessage(activeSession.id, reply, false);
      }, 1500);

    });
  }

  // Price Format listener helper
  const priceInput = document.getElementById('input-harga-barang');
  if (priceInput) {
    priceInput.addEventListener('input', (e) => {
      const v = e.target.value.replace(/\D/g, "");
      e.target.value = v ? Number(v).toLocaleString("id-ID") : "";
    });
  }
}

// ---------------------------------------------
// 9. BOOTSTRAP INITIALIZATION
// ---------------------------------------------
let isAppInitialized = false;

function initApplication() {
  if (isAppInitialized) return;
  isAppInitialized = true;

  try {
    renderAuthBadge();
  } catch (err) {
    console.error("Error inside renderAuthBadge:", err);
  }

  try {
    renderCategories();
  } catch (err) {
    console.error("Error inside renderCategories:", err);
  }

  try {
    renderProducts();
  } catch (err) {
    console.error("Error inside renderProducts:", err);
  }

  try {
    setupJualPortal();
  } catch (err) {
    console.error("Error inside setupJualPortal:", err);
  }

  try {
    setupAuthListeners();
  } catch (err) {
    console.error("Error inside setupAuthListeners:", err);
  }

  try {
    setupGlobalNavigation();
  } catch (err) {
    console.error("Error inside setupGlobalNavigation:", err);
  }

  try {
    setupChatAuxListeners();
  } catch (err) {
    console.error("Error inside setupChatAuxListeners:", err);
  }

  try {
    setActiveScreen("landing");
  } catch (err) {
    console.error("Error inside setActiveScreen:", err);
  }
}

// Start application
document.addEventListener('DOMContentLoaded', () => {
  initApplication();
});

// Standalone execute-first fallbacks
initApplication();
