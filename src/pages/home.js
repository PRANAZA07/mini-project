export function renderHome() {
  return `
    <div class="max-w-3xl mx-auto p-6">
      <div class="bg-white border border-[#D6CEBF] rounded-lg p-6 shadow-xs">
        <h1 class="text-xl font-bold text-[#1F1D1A] mb-2">I HAVE KAWSAN</h1>
        <p class="text-sm text-[#524D46] mb-5">ร้านขายข้าวสารคุณภาพดี ราคาเป็นกันเอง</p>
        <a
          href="/products"
          data-link
          class="inline-block bg-[#2A4B34] hover:bg-[#1E3726] text-white text-sm font-medium px-4 py-2 rounded"
        >
          ไปหน้าสินค้า
        </a>
      </div>
    </div>
  `;
}