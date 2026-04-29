// ===== DATA =====
  const products = [
    { id:1, name:'طقم غرفة نوم كلاسيك', cat:'bedroom', catLabel:'غرفة نوم', icon:'🛏️', price:8500, oldPrice:10000, badge:'جديد', desc:'طقم غرفة نوم متكامل بخشب الزان الطبيعي، يشمل السرير وخزانة الملابس والتسريحة.', specs:{المقاس:'180×200 سم', المادة:'خشب زان', اللون:'بيج وبني', الضمان:'12 شهر'}, colors:['#C4A882','#8B6B47','#D4C9B5'] },
    { id:2, name:'كنبة فيلا لوكس', cat:'living', catLabel:'غرفة معيشة', icon:'🛋️', price:3200, oldPrice:4000, badge:'sale', badgeLabel:'خصم 20%', desc:'كنبة ثلاثية فاخرة بقماش مخمل عالي الجودة، مريحة وتصميمها عصري يناسب كل ديكور.', specs:{المقاس:'220×85 سم', المادة:'مخمل وإسفنج', اللون:'رمادي / بيج', الضمان:'6 أشهر'}, colors:['#A8A8A8','#F5EFE6','#6B8F71'] },
    { id:3, name:'مطبخ مودرن أوبشن', cat:'kitchen', catLabel:'مطبخ', icon:'🍳', price:15000, oldPrice:null, badge:null, desc:'مطبخ مودرن بتصميم L-shape مع أسطح كوريان وهيكل من الألومنيوم المقاوم.', specs:{المقاس:'حسب الطلب', المادة:'ألومنيوم + كوريان', اللون:'أبيض / رمادي', الضمان:'24 شهر'}, colors:['#F0F0F0','#D0D0D0','#F5EFE6'] },
    { id:4, name:'طاولة طعام 6 كراسي', cat:'chairs', catLabel:'طاولات وكراسي', icon:'🪑', price:5800, oldPrice:6500, badge:'sale', badgeLabel:'خصم 11%', desc:'طاولة طعام أنيقة بسطح زجاجي مقسى مع 6 كراسي جلد ناعم، تضيف لمسة راقية لمطبخك.', specs:{المقاس:'180×90 سم', المادة:'زجاج + جلد صناعي', اللون:'أسود / بني', الضمان:'12 شهر'}, colors:['#2C2C2C','#8B6B47','#F5EFE6'] },
    { id:5, name:'خزانة ملابس إيكو', cat:'bedroom', catLabel:'غرفة نوم', icon:'🗄️', price:4200, oldPrice:null, badge:'جديد', desc:'خزانة ملابس 4 أبواب بمرايا مدمجة وأرفف داخلية منظمة، مثالية للمساحات الصغيرة.', specs:{المقاس:'200×60×220 سم', المادة:'MDF ومرايا', اللون:'أبيض / رمادي', الضمان:'12 شهر'}, colors:['#F5F5F5','#C0C0C0','#EAE0D0'] },
    { id:6, name:'ترابيزة جلوس مودرن', cat:'living', catLabel:'غرفة معيشة', icon:'🪞', price:1800, oldPrice:2200, badge:null, desc:'ترابيزة وسط أنيقة بسطح رخامي وقوائم ذهبية، تُكمل إطلالة صالونك بشكل مميز.', specs:{المقاس:'100×50×45 سم', المادة:'رخام + فولاذ', اللون:'أبيض ذهبي', الضمان:'6 أشهر'}, colors:['#F5F5F5','#D4AF37','#3D3D3D'] },
    { id:7, name:'كرسي استرخاء بريميوم', cat:'chairs', catLabel:'كراسي', icon:'💺', price:2600, oldPrice:3000, badge:'جديد', desc:'كرسي استرخاء قابل للتدوير بقماش إسكتلندي ومسند للرأس والظهر القابل للتعديل.', specs:{المقاس:'80×85 سم', المادة:'إسفنج وقماش', اللون:'بيج / أخضر', الضمان:'12 شهر'}, colors:['#F5EFE6','#6B8F71','#A8A8A8'] },
    { id:8, name:'ديكور حوائط خشبي', cat:'living', catLabel:'غرفة معيشة', icon:'🖼️', price:1200, oldPrice:null, badge:null, desc:'لوحات حوائط ثلاثية من الخشب الطبيعي المنحوت، إضافة فنية تُحول جدرانك إلى تحف.', specs:{المقاس:'3 قطع 40×60 سم', المادة:'خشب طبيعي', اللون:'بني طبيعي', الضمان:'لا يوجد'}, colors:['#8B6B47','#C4A882','#D9CCBB'] },
  ];

  let cart = [];
  let currentModal = null;
  let modalQty = 1;
  let selectedPayment = 'transfer';

  // ===== RENDER PRODUCTS =====
  function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
    grid.innerHTML = filtered.map(p => `
      <div class="product-card fade-in">
        ${p.badge ? `<div class="product-badge ${p.badge === 'sale' ? 'sale' : ''}">${p.badgeLabel || p.badge}</div>` : ''}
        <div class="product-img" onclick="openModal(${p.id})">${p.icon}</div>
        <div class="product-info">
          <div class="product-cat">${p.catLabel}</div>
          <h3>${p.name}</h3>
          <p>${p.desc.substring(0, 65)}...</p>
          <div class="product-footer">
            <div class="product-price">
              ${p.oldPrice ? `<span class="old">${p.oldPrice.toLocaleString()} جنيه</span>` : ''}
              ${p.price.toLocaleString()} جنيه
            </div>
            <button class="add-cart-btn" onclick="addToCart(${p.id})">+</button>
          </div>
        </div>
      </div>
    `).join('');
    observeFadeIns();
  }

  function filterProducts(cat, btn) {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderProducts(cat);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }

  // ===== CART =====
  function addToCart(id, qty = 1) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ ...p, qty });
    updateCartUI();
    showToast(`تم إضافة "${p.name}" إلى السلة ✅`);
  }

  function updateCartUI() {
    const count = cart.reduce((a, b) => a + b.qty, 0);
    const countEl = document.getElementById('cartCount');
    countEl.textContent = count;
    countEl.style.display = count > 0 ? 'flex' : 'none';

    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
      itemsEl.innerHTML = `<div class="cart-empty"><span>🛒</span><p>السلة فارغة حتى الآن</p></div>`;
      totalEl.style.display = 'none';
      return;
    }

    totalEl.style.display = 'block';
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.icon}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="price">${(item.price * item.qty).toLocaleString()} جنيه</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeItem(${item.id})">🗑️</button>
      </div>
    `).join('');

    const total = cart.reduce((a, b) => a + b.price * b.qty, 0);
    document.getElementById('subtotal').textContent = total.toLocaleString() + ' جنيه';
    document.getElementById('grandTotal').textContent = total.toLocaleString() + ' جنيه';
  }

  function changeQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
    updateCartUI();
  }

  function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    updateCartUI();
  }

  function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('open');
  }

  function goCheckout() {
    toggleCart();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    const msg = cart.map(i => `• ${i.name} (${i.qty} قطعة) = ${(i.price * i.qty).toLocaleString()} جنيه`).join('\n');
    document.getElementById('cMsg').value = `طلبي:\n${msg}\n\nالإجمالي: ${cart.reduce((a,b) => a + b.price*b.qty, 0).toLocaleString()} جنيه`;
  }

  // ===== MODAL =====
  function openModal(id) {
    const p = products.find(x => x.id === id);
    currentModal = p;
    modalQty = 1;
    document.getElementById('modalImg').textContent = p.icon;
    document.getElementById('modalCat').textContent = p.catLabel;
    document.getElementById('modalName').textContent = p.name;
    document.getElementById('modalPrice').textContent = p.price.toLocaleString() + ' جنيه';
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalQty').textContent = 1;

    const specs = Object.entries(p.specs).map(([k,v]) => `
      <div class="spec-item"><strong>${k}</strong><span>${v}</span></div>
    `).join('');
    document.getElementById('modalSpecs').innerHTML = specs;

    const colors = p.colors.map((c, i) => `
      <div class="color-dot ${i===0?'active':''}" style="background:${c}" onclick="selectColor(this)"></div>
    `).join('');
    document.getElementById('colorOpts').innerHTML = colors;

    document.getElementById('productModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('productModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function modalQtyChange(d) {
    modalQty = Math.max(1, modalQty + d);
    document.getElementById('modalQty').textContent = modalQty;
  }

  function addModalToCart() {
    if (currentModal) {
      addToCart(currentModal.id, modalQty);
      closeModal();
    }
  }

  function selectColor(el) {
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    el.classList.add('active');
  }

  // ===== CONTACT =====
  function selectPayment(el, val) {
    document.querySelectorAll('.payment-opt').forEach(o => o.classList.remove('active'));
    el.classList.add('active');
    selectedPayment = val;
  }

  function buildMessage() {
    const name = document.getElementById('cName').value || 'غير محدد';
    const phone = document.getElementById('cPhone').value || 'غير محدد';
    const address = document.getElementById('cAddress').value || 'غير محدد';
    const msg = document.getElementById('cMsg').value || '';
    const payment = selectedPayment === 'transfer' ? 'تحويل بنكي' : 'عند التسليم';
    const cartSummary = cart.length > 0
      ? cart.map(i => `• ${i.name} x${i.qty} = ${(i.price*i.qty).toLocaleString()} جنيه`).join('\n')
      : 'لم يتم تحديد منتجات من السلة';
    return `مرحبًا HomeVibe 👋\n\nالاسم: ${name}\nالهاتف: ${phone}\nالعنوان: ${address}\nطريقة الدفع: ${payment}\n\nالمنتجات:\n${cartSummary}\n\nالرسالة: ${msg}`;
  }

  function sendWhatsApp() {
    const text = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/201000000000?text=${text}`, '_blank');
  }

  function sendEmail() {
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:hello@homevibe.eg?subject=طلب جديد من الموقع&body=${body}`;
  }

  // ===== TOAST =====
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ===== NAV =====
  function toggleMenu() {
    document.getElementById('mobileNav').classList.toggle('open');
  }

  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });

  // ===== FADE IN OBSERVER =====
  function observeFadeIns() {
    const els = document.querySelectorAll('.fade-in:not(.visible)');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
  }

  // ===== CLOSE MODAL ON OUTSIDE CLICK =====
  document.getElementById('productModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // ===== INIT =====
  renderProducts();
  observeFadeIns();