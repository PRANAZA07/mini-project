import './style.css';
import { renderHome } from './pages/home.js';
import { renderProducts } from './pages/products.js';
import { renderCart } from './pages/cart.js';
import { renderAdmin } from './pages/admin.js';

function render() {
  const path = window.location.pathname;
  const app = document.querySelector('#app');

  let content = '';
  if (path === '/') {
    content = renderHome();
  } else if (path === '/products') {
    content = renderProducts();
  } else if (path === '/cart') {
    content = renderCart();
  } else if (path === '/admin') {
    content = renderAdmin();
  } else {
    content = `
      <div class="max-w-3xl mx-auto p-6">
        <div class="bg-white border border-[#D6CEBF] rounded-lg p-6 shadow-xs">
          <h1 class="text-xl font-bold text-[#B93838] mb-2">ไม่พบหน้า</h1>
          <a href="/" data-link class="text-sm underline text-[#2A4B34]">กลับหน้าแรก</a>
        </div>
      </div>
    `;
  }

  app.innerHTML = `
    <div class="min-h-screen bg-[#F3EFE6] text-[#1F1D1A]">
      <nav class="bg-[#233D2B] text-white px-6 py-5 flex items-center justify-between gap-4 text-sm">
        <a href="/" data-link class="font-bold tracking-wide hover:text-[#E3EDE5]">I HAVE KAWSAN</a>
        <div class="flex items-center gap-6">
          <a href="/" data-link class="hover:text-[#E3EDE5]">หน้าแรก</a>
          <a href="/products" data-link class="hover:text-[#E3EDE5]">สินค้า</a>
          <a href="/cart" data-link class="hover:text-[#E3EDE5]">ตะกร้าสินค้า</a>
          <a href="/admin" data-link class="hover:text-[#E3EDE5]">แอดมิน</a>
        </div>
      </nav>
      <main>
        ${content}
      </main>
    </div>
  `;

  document.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.history.pushState({}, '', link.getAttribute('href'));
      render();
    });
  });
}

window.addEventListener('popstate', render);
render();