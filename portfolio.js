'use strict';

const byId = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const scrollGallery = matchMedia('(min-width: 621px)');
const feature = byId('feature');
const sticky = feature.querySelector('.feature-sticky');
const stage = byId('media-stage');
const indexList = byId('work-index');
const next = byId('next-project');
const previous = byId('previous-project');
const home = byId('home');
const profileView = byId('profile-view');
const caseView = byId('case-view');
let active = -1;
let holdUntil = 0;
let scrollRequested = false;
let homeScroll = 0;
let route = 'home';

byId('employment-label').textContent = resume.profile.employment.slice(0, 2).join(' ');
indexList.innerHTML = featured.map((p, i) =>
  '<li><a class="index-link" href="#project/' + p.id + '" data-slide="' + i + '"><span class="count">' + number(i + 1) + '</span><span>' + escape(p.title) + '</span></a></li>'
).join('');
byId('archive-list').innerHTML = projects.map((p, i) =>
  '<a class="archive-row" href="#project/' + p.id + '"><span class="archive-index">' + number(i + 1) + '</span><strong>' + escape(p.title) + '</strong><span class="archive-detail">' + escape(p.proof) + '</span><span>' + escape(p.type) + '</span></a>'
).join('');

function show(index, animate = true) {
  if (index === active) return;
  const item = featured[index];
  const direction = index < active;
  const photo = document.createElement('img');
  photo.alt = item.thumbLabel;
  photo.src = path(item.thumb);
  photo.dataset.color = item.color || '';
  photo.decoding = 'async';
  const layer = document.createElement('div');
  layer.className = animate && !reduce.matches ? 'stage-layer' + (direction ? ' is-reverse' : '') : 'stage-layer no-motion';
  if (!animate) layer.style.animation = 'none';
  layer.append(photo);
  stage.append(layer);
  while (stage.children.length > 2) stage.firstElementChild.remove();
  const trim = () => {
    if (stage.lastElementChild === layer) while (stage.children.length > 1) stage.firstElementChild.remove();
  };
  if (!animate || reduce.matches) trim();
  else setTimeout(trim, 650);
  active = index;
  for (const a of indexList.querySelectorAll('[data-slide]')) a.setAttribute('aria-current', String(Number(a.dataset.slide) === index));
  byId('feature-type').textContent = item.type;
  byId('feature-title').textContent = item.title;
  byId('feature-tagline').textContent = item.tagline || '';
  byId('feature-tagline').hidden = !item.tagline;
  byId('feature-proof').textContent = item.proof;
  byId('stage-caption').textContent = item.thumbLabel;
  byId('stage-count').textContent = number(index + 1) + ' / ' + number(featured.length);
  byId('feature-link').href = '#project/' + item.id;
  byId('feature-video').hidden = item.id !== 'contest';
  previous.disabled = index === 0;
  next.disabled = index === featured.length - 1;
}

function galleryGeometry() {
  const top = parseFloat(getComputedStyle(sticky).top);
  return { from: scrollY + feature.getBoundingClientRect().top - top, span: Math.max(1, feature.offsetHeight - sticky.offsetHeight) };
}

function updateScroll() {
  scrollRequested = false;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  document.querySelector('.scroll-meter').style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / max)) + ')';
  if (!scrollGallery.matches || home.hidden || performance.now() < holdUntil) return;
  const { from, span } = galleryGeometry();
  const progress = Math.max(0, Math.min(1, (scrollY - from) / span));
  show(Math.round(progress * (featured.length - 1)));
}

function queueScroll() {
  if (scrollRequested) return;
  scrollRequested = true;
  requestAnimationFrame(updateScroll);
}

function setSlide(index) {
  if (index < 0 || index >= featured.length) return;
  show(index);
  if (!scrollGallery.matches) return;
  holdUntil = performance.now() + (reduce.matches ? 0 : 760);
  const { from, span } = galleryGeometry();
  window.scrollTo({ top: from + span * index / (featured.length - 1), behavior: reduce.matches ? 'instant' : 'smooth' });
  setTimeout(queueScroll, 770);
}

indexList.addEventListener('click', event => {
  const target = event.target.closest('[data-slide]');
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  setSlide(Number(target.dataset.slide));
});
previous.addEventListener('click', () => setSlide(active - 1));
next.addEventListener('click', () => setSlide(active + 1));

let swipeStart = null;
stage.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') swipeStart = [event.clientX, event.clientY];
});
stage.addEventListener('pointercancel', () => { swipeStart = null; });
stage.addEventListener('pointerup', event => {
  if (!swipeStart) return;
  const dx = event.clientX - swipeStart[0];
  const dy = event.clientY - swipeStart[1];
  swipeStart = null;
  if (!scrollGallery.matches && Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    setSlide(active + (dx < 0 ? 1 : -1));
  }
});
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);

const showreel = byId('showreel');
const clip = byId('showreel-video');
byId('feature-video').addEventListener('click', () => {
  if (!showreel.showModal) {
    location.hash = '#project/contest';
    return;
  }
  showreel.showModal();
  clip.currentTime = 0;
  clip.play().catch(() => {});
});
showreel.addEventListener('close', () => clip.pause());

function wireVote() {
  const form = byId('trial-ballot');
  const status = byId('trial-status');
  const total = byId('trial-total');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ballot = new FormData(form);
    const weight = ballot.get('choice') === 'support' ? Number(ballot.get('role')) : 0;
    total.value = '加权票数 ' + (12 + weight);
    status.textContent = weight ? '本次演示记 ' + weight + ' 票。再次提交会替换这张票。' : '本次选择弃权，加权票数保持 12。';
  });
  form.addEventListener('reset', () => {
    total.value = '加权票数 12';
    status.textContent = '当前已有 12 张示例加权票。';
  });
}

function wireCalendar() {
  const samples = {
    flight: ['飞往成都', '3 月 12 日 09:30 至 12:45', '上海虹桥机场 T2 至成都天府机场 T2'],
    hotel: ['酒店入住', '3 月 12 日入住，3 月 14 日离店', '成都春熙路'],
  };
  const sample = byId('travel-sample');
  const fields = ['draft-title', 'draft-time', 'draft-place'].map(byId);
  const form = byId('trial-calendar');
  const confirm = byId('confirm-sample');
  const status = byId('calendar-demo-status');
  function clear() {
    form.reset();
    confirm.disabled = true;
    status.textContent = '';
  }
  sample.addEventListener('change', clear);
  byId('clear-sample').addEventListener('click', clear);
  byId('extract-sample').addEventListener('click', () => {
    fields.forEach((field, i) => { field.value = samples[sample.value][i]; });
    confirm.disabled = false;
    status.textContent = '已填入样例。换成你要展示的文字也可以。';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = fields.map(field => field.value.trim());
    if (values.some(value => !value)) {
      status.textContent = '请补齐事项、时间和地点。';
      return;
    }
    status.textContent = '演示日历已加入 ' + values.join(' · ');
  });
}

function renderCase(project) {
  caseView.innerHTML = caseMarkup(project);
  if (project.id === 'vote') wireVote();
  if (project.id === 'shiri') wireCalendar();
}

profileView.innerHTML = profileMarkup();

function renderRoute() {
  const hash = location.hash || '#work';
  const match = hash.startsWith('#project/') && projects.find(p => p.id === hash.slice(9));
  const destination = match ? 'case' : (hash === '#profile' ? 'profile' : 'home');
  const currentRoute = route;
  if (currentRoute === 'home' && destination !== 'home') homeScroll = scrollY;

  const focus = destination === 'case' ? 'case-title' : destination === 'profile' ? 'profile-title' : '';
  home.hidden = destination !== 'home';
  caseView.hidden = destination !== 'case';
  profileView.hidden = destination !== 'profile';
  route = destination;
  if (match) renderCase(match);
  for (const a of document.querySelectorAll('[data-nav]')) {
    if (hash === '#' + a.dataset.nav) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  if (destination === 'home') document.title = '李一诺 · 项目档案';
  if (match) document.title = match.title + ' · 李一诺';
  if (hash === '#profile') document.title = '履历 · 李一诺';

  requestAnimationFrame(() => {
    if (destination !== 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      byId(focus)?.focus({ preventScroll: true });
    } else if (hash === '#archive') {
      byId('archive').scrollIntoView({ behavior: 'instant' });
    } else if (currentRoute !== 'home') {
      window.scrollTo({ top: hash === '#work' ? 0 : homeScroll, behavior: 'instant' });
    }
    queueScroll();
  });
}

addEventListener('hashchange', renderRoute);
show(0, false);
renderRoute();
