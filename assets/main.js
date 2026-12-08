// 图片位：把照片放进 images/ 文件夹，文件名与 data-src 一致，即自动替换占位框
document.querySelectorAll('.ph[data-src]').forEach((el) => {
  if (el.closest('[hidden]')) return; // 隐藏区块（人员、合作机构）不请求图片
  const src = el.dataset.src;
  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = `url("${src}")`;
    el.classList.add('has-img');
  };
  img.src = src;
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', (el.dataset.label || '').split('\n')[0]);
});

// 移动端菜单
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
}

// 滚动渐显
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 })
  : null;
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

// 页脚年份
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
