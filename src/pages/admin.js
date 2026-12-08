export function renderAdmin() {
  return `
    <div class="max-w-3xl mx-auto p-6">
      <div class="bg-white border border-[#D6CEBF] rounded-lg p-6 shadow-xs">
        <h1 class="text-xl font-bold text-[#1F1D1A] mb-1">หน้าแอดมิน</h1>
        <p class="text-sm text-[#524D46] mb-4">หน้าจัดการหลังร้านของ I HAVE KAWSAN (เตรียมต่อยอดในสัปดาห์ถัดไป)</p>
        <div class="flex gap-2">
          <a
            href="/products"
            data-link
            class="bg-[#2A4B34] hover:bg-[#1E3726] text-white text-sm font-medium px-4 py-2 rounded"
          >
            ไปหน้าสินค้า
          </a>
          <a
            href="/"
            data-link
            class="bg-[#F3EFE6] hover:bg-[#E6DFD1] text-[#2A2622] border border-[#CFC6B4] text-sm font-medium px-4 py-2 rounded"
          >
            กลับหน้าแรก
          </a>
        </div>
      </div>
    </div>
  `;
}