// Filter tabs
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Sports nav
document.querySelectorAll('.sport-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.sport-item').forEach(s => s.classList.remove('active'));
    item.classList.add('active');
  });
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
  });
}

// Animate confidence bars on load
window.addEventListener('load', () => {
  document.querySelectorAll('.confidence-fill').forEach(bar => {
    const w = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = w; }, 300);
  });
});

// Odd click highlight
document.querySelectorAll('.odd').forEach(odd => {
  odd.addEventListener('click', () => {
    const siblings = odd.closest('.match-odds').querySelectorAll('.odd');
    siblings.forEach(s => s.classList.remove('odd--active'));
    odd.classList.add('odd--active');
  });
});
