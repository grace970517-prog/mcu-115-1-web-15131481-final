<!--用滑鼠或是點某個東西網頁會不對跳出什麼或是網也能不能移動(讓網頁變成動態的不是像簡報那樣不能動)-->

const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const navElement =
  document.querySelector('#header') ||
  document.querySelector('nav') ||
  document.querySelector('header');

function setActiveLink(targetId) {
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === '#' + targetId) {
      link.classList.add('active-link');
    } else {
      link.classList.remove('active-link');
    }
  });
}

// 點擊導覽列連結時立刻切換
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#') && href.length > 1) {
      const id = href.replace('#', '');
      setActiveLink(id);
    }
  });
});

// 捲動時更新目前所在的區塊連結
function updateActiveOnScroll() {
  const scrollPos = window.scrollY + 180;
  let currentId = sections[0] ? sections[0].getAttribute('id') : 'home';

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      currentId = id;
    }
  });

  setActiveLink(currentId);
}

// 捲動超過 50px 時為導覽列加上陰影，回到首頁頂端時移除陰影
function toggleNavShadow() {
  if (!navElement) return;
  if (window.scrollY > 50) {
    navElement.classList.add('scrolled');
  } else {
    navElement.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', () => {
  updateActiveOnScroll();
  toggleNavShadow();
});

window.addEventListener('load', () => {
  updateActiveOnScroll();
  toggleNavShadow();
});