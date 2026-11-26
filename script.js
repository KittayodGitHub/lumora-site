{
  // Hamburger menu (mobile)
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Highlight the current page in the menu
  const here = document.body.dataset.page;
  document.querySelectorAll('#menu a[data-page]').forEach((a) => {
    if (a.dataset.page === here) a.setAttribute('aria-current', 'page');
  });

  // Label table cells for the stacked phone layout
  document.querySelectorAll('table.stack').forEach((t) => {
    const heads = [...t.querySelectorAll('thead th')].map((th) => th.textContent);
    t.querySelectorAll('tbody tr').forEach((tr) => {
      [...tr.children].forEach((td, i) => { td.dataset.l = heads[i] || ''; });
    });
  });
}

{
  // Gallery: data + filter (only runs on gallery.html)
  const grid = document.getElementById('gallery');
  if (grid) {
    const glaze = { indigo: '#2E4A7A', sky: '#7E9BD0', clay: '#B86F4B', cream: '#E9E4DA', moss: '#6E8B5E', ash: '#8A8D96', rose: '#C98B8B', sand: '#D8B98A' };
    const shapes = {
      cup: (c) => `<path d="M28 92 Q22 52 32 26 L68 26 Q78 52 72 92 Q50 98 28 92 Z" fill="${c}"/><ellipse cx="50" cy="26" rx="18" ry="5" fill="#000" opacity=".18"/>`,
      plate: (c) => `<ellipse cx="50" cy="62" rx="44" ry="16" fill="${c}"/><ellipse cx="50" cy="58" rx="30" ry="9" fill="#fff" opacity=".22"/>`,
      bowl: (c) => `<path d="M10 46 Q14 86 50 88 Q86 86 90 46 Z" fill="${c}"/><ellipse cx="50" cy="46" rx="40" ry="10" fill="#000" opacity=".16"/>`,
      vase: (c) => `<path d="M40 14 L60 14 L58 30 Q80 46 74 74 Q70 92 50 94 Q30 92 26 74 Q20 46 42 30 Z" fill="${c}"/><ellipse cx="50" cy="14" rx="10" ry="3" fill="#000" opacity=".2"/>`
    };
    const typeName = { cup: 'แก้ว', plate: 'จาน', bowl: 'ชาม', vase: 'แจกัน' };
    const items = [
      { t: 'cup', g: 'indigo', name: 'แก้วกาแฟทรงสูง', from: 'แป้นหมุน 1 วันจบ' },
      { t: 'bowl', g: 'cream', name: 'ชามข้าวขอบหยัก', from: 'แป้นหมุน 1 วันจบ' },
      { t: 'plate', g: 'moss', name: 'จานขนมทรงรี', from: 'ปั้นมือ ครึ่งวัน' },
      { t: 'vase', g: 'clay', name: 'แจกันคอแคบ', from: 'คอร์ส 4 สัปดาห์' },
      { t: 'cup', g: 'rose', name: 'แก้วชาเตี้ย', from: 'แป้นหมุน 1 วันจบ' },
      { t: 'plate', g: 'sky', name: 'จานรองแก้ว', from: 'ปั้นมือ ครึ่งวัน' },
      { t: 'bowl', g: 'ash', name: 'ชามสลัดใบใหญ่', from: 'คอร์ส 4 สัปดาห์' },
      { t: 'vase', g: 'sand', name: 'แจกันดอกไม้เล็ก', from: 'ปั้นมือ ครึ่งวัน' },
      { t: 'cup', g: 'moss', name: 'แก้วน้ำมีหู', from: 'คอร์ส 4 สัปดาห์' },
      { t: 'bowl', g: 'indigo', name: 'ชามซุป', from: 'แป้นหมุน 1 วันจบ' },
      { t: 'plate', g: 'clay', name: 'จานแบนขอบดิบ', from: 'ปั้นมือ ครึ่งวัน' },
      { t: 'vase', g: 'sky', name: 'แจกันทรงกลม', from: 'คอร์ส 4 สัปดาห์' }
    ];
    const render = (type) => {
      const list = type === 'all' ? items : items.filter((i) => i.t === type);
      grid.innerHTML = list.length ? list.map((i, n) => `
        <article class="piece" style="animation-delay:${n * 40}ms">
          <div class="pic"><svg viewBox="0 0 100 100" role="img" aria-label="${typeName[i.t]} ${i.name}">${shapes[i.t](glaze[i.g])}</svg></div>
          <div class="body"><b>${i.name}</b><span>${typeName[i.t]} · ${i.from}</span></div>
        </article>`).join('') : '<p class="empty">ยังไม่มีผลงานในหมวดนี้</p>';
      const count = document.getElementById('count');
      if (count) count.textContent = `แสดง ${list.length} ชิ้น`;
    };
    document.querySelectorAll('.chip').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        render(b.dataset.type);
      });
    });
    render('all');
  }
}
