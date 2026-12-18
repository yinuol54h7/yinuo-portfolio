'use strict';

const byId = id => document.getElementById(id);
const home = byId('home');
const profileView = byId('profile-view');
const caseView = byId('case-view');
let currentRoute = 'home';

const selected = ['contest', 'vote', 'shiri', 'creator', 'aihot'].map(id => projects.find(p => p.id === id));

function featuredMarkup(project, lead) {
  return '<article class="feature-card' + (lead ? ' feature-lead' : '') + '">' +
    '<a class="feature-image" href="#project/' + project.id + '" aria-label="查看' + escape(project.title) + '"><img src="' + path(project.thumb) + '" alt="' + escape(project.thumbLabel) + '" loading="lazy" decoding="async"></a>' +
    '<div class="feature-copy"><div class="feature-type">' + escape(project.type) + (project.video ? ' · 含视频' : '') + '</div>' +
    '<h3><a href="#project/' + project.id + '">' + escape(project.title) + '</a></h3>' +
    '<p>' + escape(project.tagline || project.content.split('。')[0] + '。') + '</p>' +
    '<p class="feature-proof">' + escape(project.proof) + '</p>' +
    '<a class="feature-open" href="#project/' + project.id + '">查看项目 <span class="arrow-icon" aria-hidden="true"></span></a></div></article>';
}

byId('featured-list').innerHTML = selected.map((project, i) => featuredMarkup(project, i === 0)).join('');
byId('archive-list').innerHTML = projects.filter(p => !p.diagram).map(p =>
  '<a class="archive-row" href="#project/' + p.id + '">' +
  '<span class="archive-name">' + escape(p.title) + '</span>' +
  '<span class="archive-type">' + escape(p.type) + '</span>' +
  '<span class="archive-detail">' + escape(p.proof) + '</span>' +
  '<span class="archive-arrow arrow-icon" aria-hidden="true"></span></a>'
).join('') + '<section class="archive-process" aria-labelledby="process-title">' +
  '<div class="process-heading"><h3 id="process-title">业务流程与协作案例</h3><p>通过工作内容示意、职责与交付记录了解项目。</p></div>' +
  '<div class="process-grid">' +
  projects.filter(p => p.diagram).map(p =>
    '<a class="archive-case" href="#project/' + p.id + '">' +
    '<span class="process-type">' + escape(p.type) + '</span>' +
    '<h4>' + escape(p.title) + '</h4>' +
    '<p class="process-summary">' + escape(p.diagram.context) + '</p>' +
    diagramMarkup(p, true) +
    '<p class="process-proof">' + escape(p.proof) + '</p>' +
    '<span class="process-link">查看职责与交付 <span class="arrow-icon" aria-hidden="true"></span></span>' +
    '</a>'
  ).join('') + '</div></section>';

for (const preview of document.querySelectorAll('.preview-video')) {
  const card = preview.closest('.showcase-project');
  const stopPreview = () => {
    preview.pause();
    card.classList.remove('is-playing');
  };
  card.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    preview.play().catch(() => {});
  });
  preview.addEventListener('playing', () => {
    if (card.matches(':hover') && !home.hidden) card.classList.add('is-playing');
    else stopPreview();
  });
  card.addEventListener('pointerleave', stopPreview);
  card.addEventListener('click', stopPreview);
  window.addEventListener('hashchange', stopPreview);
}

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
  const hash = location.hash || '#home';
  const match = hash.startsWith('#project/') && projects.find(project => project.id === hash.slice(9));
  const destination = match ? 'case' : hash === '#profile' ? 'profile' : 'home';

  home.hidden = destination !== 'home';
  caseView.hidden = destination !== 'case';
  profileView.hidden = destination !== 'profile';
  if (match) renderCase(match);
  if (!match && caseView.innerHTML) caseView.innerHTML = '';

  for (const link of document.querySelectorAll('[data-nav]')) {
    if ((hash === '#' + link.dataset.nav) || (link.dataset.nav === 'work' && (hash === '#archive' || match))) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  document.title = match ? match.title + ' | 李一诺' : (destination === 'profile' ? '个人简历 | 李一诺' : '李一诺 | 个人简历与作品集');

  requestAnimationFrame(() => {
    if (destination === 'case' || destination === 'profile') {
      window.scrollTo(0, 0);
      byId(destination + '-title')?.focus({ preventScroll: true });
    } else if (['#work', '#archive', '#experience'].includes(hash)) {
      byId(hash.slice(1)).scrollIntoView({ behavior: 'instant' });
    } else if (hash === '#home' || currentRoute !== 'home') {
      window.scrollTo(0, 0);
    }
    currentRoute = destination;
  });
}

addEventListener('hashchange', renderRoute);
renderRoute();
