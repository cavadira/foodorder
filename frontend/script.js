const menuContainer = document.getElementById("menu-container");
const menuContainerAll = document.getElementById("menu-container-all");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const landingPage = document.getElementById("landing-page");
const orderPage = document.getElementById("order-page");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".cat");
const checkoutBtn = document.querySelector(".checkout-btn");

let total = 0;
let cart = [];
let allMenu = [];
let orderHistory = JSON.parse(localStorage.getItem("orderHistory") || "[]");

// Promo data
const promos = [
  {
    title: "🍔 Burger Mania",
    desc: "Beli 2 burger gratis 1 minuman pilihan!",
    discount: "HEMAT 15K",
    code: "BURGER2",
    color: "#ff4d2e",
    bg: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    category: "burger"
  },
  {
    title: "🍜 Noodle Day",
    desc: "Diskon 20% untuk semua menu noodles setiap hari Rabu!",
    discount: "DISKON 20%",
    code: "NOODLE20",
    color: "#ff8c42",
    bg: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600",
    category: "noodles"
  },
  {
    title: "🧋 Drink Bundle",
    desc: "Beli menu apapun + minuman hanya Rp 5.000 tambahan!",
    discount: "+DRINK 5K",
    code: "DRINKUP",
    color: "#e63946",
    bg: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600",
    category: "drink"
  },
  {
    title: "🍰 Sweet Deal",
    desc: "Gratis dessert untuk setiap pembelian di atas Rp 50.000!",
    discount: "FREE DESSERT",
    code: "SWEET50",
    color: "#c1121f",
    bg: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    category: "dessert"
  }
];

/* =========================
   PINDAH PAGE
========================= */

function openOrderPage() {
  landingPage.style.display = "none";
  orderPage.style.display = "flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
  showPage("home");
}

function backHome() {
  landingPage.style.display = "block";
  orderPage.style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPage(page) {
  // Hide all pages
  document.getElementById("page-home").style.display = "none";
  document.getElementById("page-menu").style.display = "none";
  document.getElementById("page-promo").style.display = "none";
  document.getElementById("page-history").style.display = "none";

  // Update sidebar active
  const sideBtns = document.querySelectorAll(".side-btn:not(.back-btn)");
  sideBtns.forEach(btn => btn.classList.remove("active"));
  const pageIndex = ["home", "menu", "promo", "history"].indexOf(page);
  if (pageIndex >= 0) sideBtns[pageIndex].classList.add("active");

  // Show target page
  document.getElementById("page-" + page).style.display = "block";

  if (page === "menu") renderMenuAll();
  if (page === "promo") renderPromo();
  if (page === "history") renderHistory();
}

/* =========================
   FETCH MENU
========================= */

fetch("http://localhost:3000/menu")
  .then(res => res.json())
  .then(data => {
    console.log("DATA API:", data);
    allMenu = data || [];
    renderMenu(allMenu);
  })
  .catch(err => {
    console.log(err);
    menuContainer.innerHTML = `<h2 style="padding:30px;color:#ff4d2e;">Backend Error 😭</h2>`;
  });

/* =========================
   RENDER MENU (HOME)
========================= */

function renderMenu(menuData) {
  menuContainer.innerHTML = "";

  if (!menuData || menuData.length === 0) {
    menuContainer.innerHTML = `<h2 class="empty-text">Menu tidak ditemukan 😭</h2>`;
    return;
  }

  menuData.forEach(item => {
    menuContainer.innerHTML += makeCard(item);
  });
}

/* =========================
   RENDER MENU (ALL PAGE)
========================= */

function renderMenuAll() {
  menuContainerAll.innerHTML = "";
  if (!allMenu || allMenu.length === 0) {
    menuContainerAll.innerHTML = `<h2 class="empty-text">Menu kosong 😭</h2>`;
    return;
  }
  allMenu.forEach(item => {
    menuContainerAll.innerHTML += makeCard(item);
  });
}

function makeCard(item) {
  return `
  <div class="card">
    <img src="${item.gambar || ''}" alt="${item.nama_makanan || ''}">
    <h3>${item.nama_makanan || '-'}</h3>
    <div class="price">Rp ${(Number(item.harga) || 0).toLocaleString("id-ID")}</div>
    <button class="buy-btn" onclick='addToCart(${JSON.stringify(item)})'>+ Keranjang</button>
  </div>`;
}

/* =========================
   RENDER PROMO
========================= */

function renderPromo() {
  const promoList = document.getElementById("promo-list");
  promoList.innerHTML = "";

  promos.forEach(promo => {
    promoList.innerHTML += `
    <div class="promo-card" style="--promo-color: ${promo.color}">
      <div class="promo-bg" style="background-image: url('${promo.bg}')"></div>
      <div class="promo-overlay"></div>
      <div class="promo-content">
        <div class="promo-badge">${promo.discount}</div>
        <h3>${promo.title}</h3>
        <p>${promo.desc}</p>
        <div class="promo-code">
          <span>Kode:</span>
          <strong>${promo.code}</strong>
        </div>
        <button class="promo-btn" onclick="applyPromo('${promo.category}', '${promo.title}')">
          Lihat Menu →
        </button>
      </div>
    </div>`;
  });
}

function applyPromo(category, title) {
  showPage("home");
  // Filter ke kategori promo
  categoryButtons.forEach(btn => btn.classList.remove("active"));
  const targetBtn = document.querySelector(`.cat[data-category="${category}"]`);
  if (targetBtn) {
    targetBtn.classList.add("active");
    const filtered = allMenu.filter(item =>
      (item.kategori || "").toLowerCase() === category.toLowerCase()
    );
    renderMenu(filtered);
  }
  showToast(`Promo "${title}" diaplikasikan! 🎉`);
}

/* =========================
   RENDER HISTORY
========================= */

function renderHistory() {
  const historyList = document.getElementById("history-list");

  if (orderHistory.length === 0) {
    historyList.innerHTML = `
    <div class="empty-history">
      <div class="empty-history-icon">🧾</div>
      <p>Belum ada riwayat order</p>
      <span>Yuk pesan sesuatu!</span>
    </div>`;
    return;
  }

  historyList.innerHTML = "";
  [...orderHistory].reverse().forEach((order, i) => {
    historyList.innerHTML += `
    <div class="history-card">
      <div class="history-header">
        <div>
          <span class="history-id">Order #${orderHistory.length - i}</span>
          <span class="history-date">${order.date}</span>
        </div>
        <span class="history-total">Rp ${order.total.toLocaleString("id-ID")}</span>
      </div>
      <div class="history-items">
        ${order.items.map(item => `
          <div class="history-item">
            <span>${item.nama_makanan}</span>
            <span>Rp ${Number(item.harga).toLocaleString("id-ID")}</span>
          </div>
        `).join("")}
      </div>
      <div class="history-status">✅ Selesai</div>
    </div>`;
  });
}

/* =========================
   ADD CART
========================= */

function addToCart(item) {
  cart.push(item);
  total += Number(item.harga || 0);
  updateCart();
  showToast(item.nama_makanan);
}

/* =========================
   UPDATE CART
========================= */

function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Keranjang kosong 😭</p>`;
  }

  cart.forEach((item, index) => {
    cartItems.innerHTML += `
    <div class="cart-item">
      <div>
        <p>${item.nama_makanan}</p>
        <span>Rp ${Number(item.harga).toLocaleString("id-ID")}</span>
      </div>
      <button class="delete-btn" onclick="removeCart(${index})">❌</button>
    </div>`;
  });

  totalPrice.innerText = "Rp " + total.toLocaleString("id-ID");
}

/* =========================
   REMOVE CART
========================= */

function removeCart(index) {
  total -= Number(cart[index].harga || 0);
  cart.splice(index, 1);
  updateCart();
}

/* =========================
   CHECKOUT
========================= */

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong 😭");
    return;
  }

  // Simpan ke history
  const order = {
    date: new Date().toLocaleString("id-ID"),
    items: [...cart],
    total: total
  };
  orderHistory.push(order);
  localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

  showToast(`Checkout berhasil! Total Rp ${total.toLocaleString("id-ID")} 🎉`);

  cart = [];
  total = 0;
  updateCart();
});

/* =========================
   CATEGORY FILTER
========================= */

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    if (category === "all") {
      renderMenu(allMenu);
    } else {
      const filtered = allMenu.filter(item =>
        (item.kategori || "").toLowerCase() === category.toLowerCase()
      );
      renderMenu(filtered);
    }
  });
});

/* =========================
   SEARCH MENU
========================= */

searchInput.addEventListener("keyup", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = allMenu.filter(item =>
    (item.nama_makanan || "").toLowerCase().includes(keyword)
  );
  renderMenu(filtered);
});

/* =========================
   TOAST
========================= */

function showToast(name) {
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerText = `${name}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => toast.remove(), 2500);
}