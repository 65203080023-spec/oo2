document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');

  const copyPromoBtn = document.getElementById('copyPromoBtn');
  const promoCode = document.getElementById('promoCode');

  const orderButtons = document.querySelectorAll('.order-btn');
  const orderModal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalProductName = document.getElementById('modalProductName');
  const modalProductPrice = document.getElementById('modalProductPrice');
  const orderForm = document.getElementById('orderForm');
  const toastMessage = document.getElementById('toastMessage');

  let toastTimer;

  function showToast(message) {
    toastMessage.textContent = message;
    toastMessage.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastMessage.classList.remove('show');
    }, 3000);
  }

  // เปิด-ปิดเมนูบนมือถือ
  mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // ปิดเมนูอัตโนมัติเมื่อกดลิงก์บนมือถือ
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });

  // Highlight เมนูตามตำแหน่งการเลื่อนหน้าจอ (Scroll Spy)
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 140;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // คัดลอกโค้ดโปรโมชั่น
  copyPromoBtn.addEventListener('click', async () => {
    const codeText = promoCode.textContent.trim();
    try {
      await navigator.clipboard.writeText(codeText);
      showToast(`คัดลอกโค้ดส่วนลด "${codeText}" เรียบร้อยแล้ว`);
    } catch {
      showToast(`โค้ดส่วนลดของคุณคือ ${codeText}`);
    }
  });

  // เปิดหน้าต่างสั่งซื้อสินค้า
  orderButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.product;
      const price = btn.dataset.price;

      modalProductName.textContent = name;
      modalProductPrice.textContent = `ราคา: ฿${price}`;
      orderModal.classList.add('open');
    });
  });

  // ปิดหน้าต่างสั่งซื้อ
  closeModalBtn.addEventListener('click', () => {
    orderModal.classList.remove('open');
  });

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      orderModal.classList.remove('open');
    }
  });

  // ส่งฟอร์มสั่งซื้อ
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const product = modalProductName.textContent;
    const size = document.getElementById('customerSize').value;
    orderModal.classList.remove('open');
    orderForm.reset();
    showToast(`รับคำสั่งซื้อ ${product} (ไซส์ ${size}) แล้ว เจ้าหน้าที่จะติดต่อกลับโดยเร็ว`);
  });
});