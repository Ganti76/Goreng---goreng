// Ganti dengan nomor WhatsApp warungmu.
// Contoh: 081234567890 menjadi 6281234567890
const whatsappNumber = "6285803195199";


// =====================================
// DAFTAR MENU
// =====================================

const products = [
  // GORENGAN
  {
    id: 1,
    name: "Tahu Walik",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🥟",
    isNew: false,
    image: "tahu walik.jpg",
  },
  {
    id: 2,
    name: "Sempol",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🍢",
    isNew: false,
    image: "sempol.webp"
  },
  {
    id: 3,
    name: "Kentaki Mini",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🍗",
    isNew: false,
    image: "kentaki.jpg"
  },
  {
    id: 4,
    name: "Lumpia",
    price: 5000,
    portion: "4 pcs",
    category: "gorengan",
    icon: "🥟",
    isNew: false,
    image: "lumpia.jpg"
  },
  {
    id: 5,
    name: "Nuget Tahu",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🍘",
    isNew: false,
    image: "nuget tahu.webp"
  },
  {
    id: 6,
    name: "Keropok Lekor",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🍢",
    isNew: false,
    image: "keropok lekor.webp"
  },
  {
    id: 7,
    name: "Bakwan",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🥞",
    isNew: false,
    image: "bakwan-sayur-foto-cookpad-aoeq.jpg"
  },
  {
    id: 8,
    name: "Pisang Goreng",
    price: 5000,
    portion: "5 pcs",
    category: "gorengan",
    icon: "🍌",
    isNew: false,
    image: "pisang.webp"
  },
  {
    id: 9,
    name: "Coklat Lumer",
    price: 5000,
    portion: "3 pcs",
    category: "gorengan",
    icon: "🍫",
    isNew: false,
    image: "lumpia ubi coklat.jpg"
  },
  {
    id: 10,
    name: "Pisang Roll",
    price: 5000,
    portion: "4 pcs",
    category: "gorengan",
    icon: "🍌",
    isNew: false,
    image: "pisang roll.jpg"
  },

  // RUJAK
  {
    id: 11,
    name: "Rujak Sayur",
    price: 8000,
    portion: "1 porsi",
    category: "rujak",
    icon: "🥗",
    isNew: false,
    image: "rujak sayur.jpg"
  },
  {
    id: 12,
    name: "Rujak Lontong",
    price: 8000,
    portion: "1 porsi",
    category: "rujak",
    icon: "🥣",
    isNew: false,
    image: "rujak-lontong-sayur-madura-foto-resep-utama.jpg"
  },
  {
    id: 13,
    name: "Tahu Lontong",
    price: 10000,
    portion: "1 porsi",
    category: "rujak",
    icon: "🥘",
    isNew: false,
    image: "tahu-bumbu-tahu-lontong-foto-resep-utama.jpg"
  },
  {
    id: 14,
    name: "Rujak Buah",
    price: 10000,
    portion: "1 porsi",
    category: "rujak",
    icon: "🍍",
    isNew: false,
    image: "rujak buah.jpg"
  },
  {
    id: 15,
    name: "Rujak Kelang",
    price: 6000,
    portion: "1 porsi",
    category: "rujak",
    icon: "🥗",
    isNew: false,
    image: "rujak kelang.jpg"
  },

  // MINUMAN
  {
    id: 16,
    name: "Es Setrup",
    price: 3000,
    portion: "1 gelas",
    category: "minuman",
    icon: "🥤",
    isNew: false,
    image: "setrup.jpg"
  },
  {
    id: 17,
    name: "Es Teh",
    price: 3000,
    portion: "1 gelas",
    category: "minuman",
    icon: "🧋",
    isNew: false,
    image: "es teh.jpg"
  },
  {
    id: 18,
    name: "Jossua",
    price: 6000,
    portion: "1 gelas",
    category: "minuman",
    icon: "🥤",
    isNew: false,
    image: "josua.webp"
  },
  {
    id: 19,
    name: "Aneka Nutrisari",
    price: 4000,
    portion: "1 gelas",
    category: "minuman",
    icon: "🍹",
    isNew: false,
    image: "nutrisari.jpg"
  },
  {
    id: 20,
    name: "Aneka Pop Ice",
    price: 4000,
    portion: "1 gelas",
    category: "minuman",
    icon: "🧋",
    isNew: false,
    image: "pop ice.jpg"
  },
  {
    id: 21,
    name: "Nescafe",
    price: 5000,
    portion: "1 gelas",
    category: "minuman",
    icon: "☕",
    isNew: false,
    image: "nescafe.webp"
  }
];


// =====================================
// PENGATURAN DASAR
// =====================================

const categoryNames = {
  gorengan: "Gorengan",
  rujak: "Rujak",
  minuman: "Minuman"
};

const cart = [];

let activeCategory = "semua";

const formatRupiah = (number) => {
  return "Rp" + number.toLocaleString("id-ID");
};


// =====================================
// MEMBUAT KARTU PRODUK
// =====================================


function createProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img 
          src="${product.image}" 
          alt="${product.name}"
          onerror="this.style.display='none'"
        >

        ${product.isNew ? '<span class="new-badge">MENU BARU</span>' : ""}
      </div>

      <div class="product-info">
        <h4>${product.name}</h4>
        <p class="portion">${product.portion}</p>

        <div class="product-bottom">
          <span class="product-price">${formatRupiah(product.price)}</span>

          <button
            class="add-button"
            data-add="${product.id}"
            aria-label="Tambah ${product.name}"
          >+</button>
        </div>
      </div>
    </article>
  `;
}



// =====================================
// MENAMPILKAN MENU
// =====================================

function renderMenus() {
  const menuContainer = document.getElementById("menuContainer");
  const newMenuSection = document.getElementById("newMenuSection");
  const newMenuGrid = document.getElementById("newMenuGrid");

  // MENU BARU
  const newProducts = products.filter(product => product.isNew);

  newMenuSection.hidden = newProducts.length === 0;

  newMenuGrid.innerHTML = newProducts
    .map(createProductCard)
    .join("");

  // MENU BERDASARKAN KATEGORI
  const categories = ["gorengan", "rujak", "minuman"];

  const visibleCategories = activeCategory === "semua"
    ? categories
    : [activeCategory];

  menuContainer.innerHTML = visibleCategories.map(category => {
    const categoryProducts = products.filter(product =>
      product.category === category
    );

    if (categoryProducts.length === 0) return "";

    return `
      <div class="category-block">
        <div class="category-heading">
          <div>
            <p class="eyebrow">PILIHAN MENU</p>
            <h3>${categoryNames[category]}</h3>
          </div>
        </div>

        <div class="product-grid">
          ${categoryProducts.map(createProductCard).join("")}
        </div>
      </div>
    `;
  }).join("");
}


// =====================================
// FILTER KATEGORI
// =====================================

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderMenus();
  });
});


// =====================================
// TAMBAH PRODUK KE KERANJANG
// =====================================

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");

  if (!addButton) return;

  const productId = Number(addButton.dataset.add);
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  renderCart();
  showToast(`${product.name} ditambahkan ke keranjang`);
});


// =====================================
// MENAMPILKAN KERANJANG
// =====================================

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatRupiah(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <p>Keranjangmu masih kosong.</p>
        <small>Yuk, pilih menu favoritmu!</small>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <h4>${item.name}</h4>
        <small>${formatRupiah(item.price)} / ${item.portion}</small>

        <div class="quantity-control">
          <button data-decrease="${item.id}" aria-label="Kurangi">−</button>
          <span>${item.quantity}</span>
          <button data-increase="${item.id}" aria-label="Tambah">+</button>
        </div>

        <button class="remove-item" data-remove="${item.id}">
          Hapus
        </button>
      </div>

      <strong>${formatRupiah(item.price * item.quantity)}</strong>
    </div>
  `).join("");
}


// =====================================
// UBAH JUMLAH DAN HAPUS ITEM
// =====================================

document.addEventListener("click", event => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) {
    const item = cart.find(
      product => product.id === Number(increase.dataset.increase)
    );

    if (item) item.quantity++;
  }

  if (decrease) {
    const item = cart.find(
      product => product.id === Number(decrease.dataset.decrease)
    );

    if (item) {
      item.quantity--;

      if (item.quantity <= 0) {
        cart.splice(cart.indexOf(item), 1);
      }
    }
  }

  if (remove) {
    const index = cart.findIndex(
      product => product.id === Number(remove.dataset.remove)
    );

    if (index !== -1) cart.splice(index, 1);
  }

  if (increase || decrease || remove) {
    renderCart();
  }
});


// =====================================
// BUKA DAN TUTUP KERANJANG
// =====================================

const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
  cartSidebar.classList.add("show");
  cartOverlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("show");
  cartOverlay.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);


// =====================================
// CHECKOUT WHATSAPP
// =====================================

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong!");
    return;
  }

  const customerName = document
    .getElementById("customerName")
    .value.trim();

  const customerAddress = document
    .getElementById("customerAddress")
    .value.trim();

  if (!customerName) {
    showToast("Masukkan nama pemesan terlebih dahulu!");
    document.getElementById("customerName").focus();
    return;
  }

  if (!customerAddress) {
    showToast("Masukkan alamat atau catatan pesanan!");
    document.getElementById("customerAddress").focus();
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = `Halo Goreng - Goreng! Saya ingin memesan:\n\n`;
  message += `Nama: ${customerName}\n`;
  message += `Alamat / Catatan: ${customerAddress}\n\n`;
  message += `*DETAIL PESANAN*\n`;

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} (${item.portion})\n`;
    message += `   ${item.quantity} porsi x ${formatRupiah(item.price)} = ${formatRupiah(item.price * item.quantity)}\n`;
  });

  message += `\n*TOTAL: ${formatRupiah(total)}*\n\n`;
  message += `Mohon konfirmasi pesanan saya. Terima kasih!`;

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});


// =====================================
// NOTIFIKASI
// =====================================

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}


// =====================================
// HAMBURGER MENU
// =====================================

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("show");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});


// =====================================
// JALANKAN WEBSITE
// =====================================

renderMenus();
renderCart();
