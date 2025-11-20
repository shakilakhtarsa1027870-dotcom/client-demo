// script.js
// Wait for DOM so elements exist
document.addEventListener('DOMContentLoaded', function () {
  try {
    const items = [
      {label:'Home', href:'#home', icon:'🏠'},
      {label:'Menu', href:'#menu', icon:'📜'},
      {label:'About Us', href:'#about', icon:'👥'},
      {label:'Properties', href:'#props', icon:'🏢'},
      {label:'Services', href:'#services', icon:'🛠️'},
      {label:'Contact', href:'#contact', icon:'✉️'},
      {label:'Blog', href:'#blog', icon:'📝'},
      {label:'Careers', href:'#careers', icon:'💼'}
    ];

    const menuInner = document.getElementById('menuInner');
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('curveMenu');

    // Safety checks
    if (!menuInner) {
      console.error('Menu inner container not found: check element with id="menuInner"');
      return;
    }
    if (!hamburger) {
      console.error('Hamburger button not found: check element with id="hamburger"');
      return;
    }
    if (!menu) {
      console.error('Menu panel not found: check element with id="curveMenu"');
      return;
    }

    // inject items
    menuInner.innerHTML = ''; // clear any existing
    items.forEach((it, idx) => {
      const a = document.createElement('a');
      a.className = 'menu-item';
      a.href = it.href || '#';
      a.style.setProperty('--i', idx);
      a.innerHTML = `
        <span class="menu-icon" aria-hidden="true">${it.icon || ''}</span>
        <span class="menu-label">${it.label}</span>
      `;
      a.tabIndex = 0;
      menuInner.appendChild(a);
    });

    // toggle functions
    function openMenu(){
      menu.classList.add('open');
      menu.setAttribute('aria-hidden','false');
      hamburger.setAttribute('aria-expanded','true');
      const first = menu.querySelector('.menu-item');
      if(first) first.focus();
      console.log('Menu opened');
    }
    function closeMenu(){
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden','true');
      hamburger.setAttribute('aria-expanded','false');
      hamburger.focus();
      console.log('Menu closed');
    }

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      if(menu.classList.contains('open')) closeMenu();
      else openMenu();
    });

    // close on outside click
    document.addEventListener('click', function (e) {
      if(!menu.classList.contains('open')) return;
      const inside = menu.contains(e.target) || hamburger.contains(e.target);
      if(!inside) closeMenu();
    });

    // ESC to close
    document.addEventListener('keydown', function (e) {
      if(e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
    });

    console.log('script.js loaded successfully');

  } catch (err) {
    console.error('Error initializing menu script', err);
  }
});