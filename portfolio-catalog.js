'use strict';

const resume = window.portfolioResume;
const image = (name, caption, editorial = false) => ({ name, caption, editorial });
const meta = [
  { id: 'contest', video: ['contest', '赛事网页展映 · 首页、赛程、现场评选、路演与结果'], type: '赛事策划', proof: '14 支队伍 · 28 人参赛', thumb: 'contest-cover', thumbLabel: '赛事首页实拍', media: [image('contest-schedule', '赛事页实拍 · 比赛赛程'), image('contest-entry', '赛事页实拍 · 参赛与作品要求'), image('contest-voting', '赛事页实拍 · 现场评选'), image('contest-showcase', '赛事页实拍 · 作品路演'), image('contest-result-heading', '赛事页实拍 · 结果公示'), image('contest-close', '赛事页实拍 · 成果沉淀')] },
  { id: 'vote', type: '应用开发', proof: '32 人参与投票 · 311 张加权票', thumb: 'vote-templates', thumbLabel: '应用实拍 · 22 个投票模板', media: [image('vote-templates', '应用实拍 · 从模板创建'), image('vote-editor', '应用实拍 · 按需添加组件的新建页'), image('vote-tally', '正式比赛的加权票数汇总节选')] },
  { id: 'shiri', type: '应用开发', proof: '识别截图 · 核对草稿 · 同步日历', thumb: 'shiri-home', thumbLabel: '应用实拍 · 截图转飞书日程', color: 'light', media: [image('shiri-home', '应用实拍 · 拾日首页'), image('shiri-fields', '应用实拍 · 图片和日程字段')] },
  { id: 'creator', type: '协作开发', proof: '3,076 字逐字稿 · 15 条标签证据', thumb: 'creator-helix', thumbLabel: '应用实拍 · 达人档案局总览', video: ['creator', '界面短片 · 总览、处理进度、提交、档案、找人和权重配置'], media: [
    image('creator-helix', '总览 · 待处理工作与粒子环'),
    image('creator-progress', '总览 · 作品处理进度'),
    image('creator-lower', '总览 · 人工待办、最近博主与处理机'),
    image('creator-submit', '提交博主 · 录入主页链接并查看采集进度'),
    image('creator-profiles-real', '博主档案 · 标签、评分与签约状态'),
    image('creator-match-real', '找人 · 客户需求、平台与标签筛选'),
    image('creator-rules-real', '权重配置 · 基础分和维度'),
    image('creator-rules-bottom', '权重配置 · 硬条件与附加分'),
  ] },
  { id: 'hub', type: '协作开发', proof: '需求框架 · 跨部门反馈 · 持续迭代', diagram: {
    title: '从需求构想到持续迭代',
    context: '参与基础框架梳理，持续处理不同业务部门的功能反馈与使用问题。',
    steps: [
      { label: '前期调研与框架梳理', detail: '了解中台概念及应用场景，梳理基本框架；负责人使用 Codex 搭建初版。' },
      { label: '跨部门反馈收集', detail: '跟进不同部门的使用界面与流程，接收应用问题及优化反馈。' },
      { label: 'Codex 辅助维护优化', detail: '参与排行汇总、首页交互、多图反馈及持续回复等功能的优化处理。' },
    ],
    result: '完成代码提交及线上预览验证。',
  } },
  { id: 'aifut', type: '视觉物料', proof: '三版邀请函 · 20 页 WPS 兼容版', thumb: 'aifut-screen', thumbLabel: '视觉成品 · 主屏分层文件预览', color: 'blue', media: [image('aifut-screen', '主屏分层文件预览'), image('aifut-invitation', '嘉宾邀请函成品', true), image('aifut-slides', '大会演示模板底图设计')] },
  { id: 'aihot', type: '品牌与工具', proof: '横版字标 · App Icon · 12 页 VI', thumb: 'aihot-vi-hero', thumbLabel: 'AI HOT VI · 品牌标准组合', color: 'paper', media: [image('aihot-feed', '应用实拍 · AI HOT 精选资讯')] },
  { id: 'review', type: '项目评审', proof: '50 件入围作品 · 评分及汇总', diagram: {
    title: '作品评审流程',
    context: '受负责人委托，承担入围作品审阅、材料核验、评分及汇总等评审执行工作。',
    steps: [
      { label: '实机与材料', detail: '查看作品实机、演示、报告与提交材料。' },
      { label: '作品核查与评分', detail: '对照作品标题、实际演示和源码等材料，完成评分并记录材料对应不一致的问题。' },
      { label: '结果整理与汇总', detail: '整理评分和核查记录，完成评审结果汇总。' },
    ],
    result: '参与一批 50 件入围作品的评审，交付评分与核查汇总。',
  } },
  { id: 'printing', type: '流程自动化', proof: '17:30 前集中打印 · 队列核验', diagram: {
    title: '合同打印自动化流程',
    context: '针对法务与行政协作中合同可能重复打印的问题，搭建定时集中打印脚本。',
    steps: [
      { label: '法务审核与合同汇总', detail: '法务审核后，通过飞书合同助手汇总合同 PDF。' },
      { label: '17:30 前集中打印', detail: '通过脚本接入财务打印机，核对打印队列，集中打印并发送飞书完成提醒。' },
      { label: '统一盖章与发出', detail: '打印完成后由相关同事统一盖章、发出合同。' },
    ],
    result: '实现定时汇总打印、队列核验与飞书完成提醒，完成流程交接。',
  } },
];
const projectOrder = ['contest', 'vote', 'shiri', 'creator', 'aihot', 'aifut', 'hub', 'review', 'printing'];
const projects = resume.projects.map((p, i) => ({ ...p, ...meta[i] }))
  .sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = value => String(value).padStart(2, '0');
const asset = name => window.portfolioAsset ? window.portfolioAsset(name) : name;
const path = name => asset('media/' + name + '.webp');

const voteDemo = `
<section class="demo" aria-labelledby="vote-demo-title">
  <h2 id="vote-demo-title">试投一票</h2>
  <p>示例场次，演示票只在当前页面计入。</p>
  <form id="trial-ballot">
    <fieldset><legend>投票身份</legend><div class="choice-row">
      <label><input type="radio" name="role" value="1" checked>员工 · 1 票</label>
      <label><input type="radio" name="role" value="2">评委 · 2 票</label>
    </div></fieldset>
    <fieldset><legend>是否支持「团队资料导航」</legend><div class="choice-row">
      <label><input type="radio" name="choice" value="support" checked>赞成</label>
      <label><input type="radio" name="choice" value="abstain">弃权</label>
    </div></fieldset>
    <div class="demo-row"><div><button class="filled" type="submit">提交演示票</button> <button class="text-button" type="reset">重置</button></div><output id="trial-total" aria-live="polite">加权票数 12</output></div>
    <p class="demo-status" id="trial-status" role="status">当前已有 12 张示例加权票。</p>
  </form>
</section>`;

const calendarDemo = `
<section class="demo" aria-labelledby="calendar-demo-title">
  <h2 id="calendar-demo-title">试做一条日程</h2>
  <p>用样例演示提取和核对，确认后加入演示日历。</p>
  <div class="fields">
    <label for="travel-sample">行程样例</label>
    <select id="travel-sample"><option value="flight">航班 · 上海至成都</option><option value="hotel">酒店 · 成都住宿</option></select>
    <button type="button" class="outline" id="extract-sample">提取样例信息</button>
  </div>
  <form id="trial-calendar">
    <div class="fields">
      <label for="draft-title">事项</label><input type="text" id="draft-title" required placeholder="待提取">
      <label for="draft-time">时间</label><input type="text" id="draft-time" required placeholder="待提取">
      <label for="draft-place">地点</label><input type="text" id="draft-place" required placeholder="待提取">
    </div>
    <button class="filled" type="submit" id="confirm-sample" disabled>加入演示日历</button>
    <button class="text-button" type="button" id="clear-sample">重置</button>
    <p class="demo-status" id="calendar-demo-status" role="status"></p>
  </form>
</section>`;

const brandGuide = `
  <section class="brand-guide" aria-labelledby="brand-guide-title">
    <h2 id="brand-guide-title">字标与 App Icon 规范</h2>
    <p>字标四周预留 0.5X 的安全空间，X 取核心 O 形的环宽。手册列出了标准色、黑白和反白版本的使用方式。</p>
    <p>App Icon 的制图网格为 48 × 48 px，安全区域为 40 × 40 px，四边各留 4 px。圆角版用于预览系统裁切效果。</p>
    <a class="outline" href="${asset('media/aihot-vi.pdf')}" download="AI HOT VI.pdf">下载完整 VI 手册</a>
  </section>`;

function imageMarkup(item, cssClass = '') {
  return `<figure${cssClass ? ' class="' + cssClass + '"' : ''}><img src="${path(item.name)}" alt="${escape(item.caption)}" loading="lazy"${item.editorial ? ' class="editorial-img"' : ''}><figcaption>${escape(item.caption)}</figcaption></figure>`;
}

function diagramMarkup(project, compact = false) {
  const diagram = project.diagram;
  if (!diagram) return '';
  const steps = diagram.steps.map(step =>
    `<li><span class="diagram-node" aria-hidden="true"></span><span class="diagram-step"><strong>${escape(step.label)}</strong>${compact ? '' : '<span>' + escape(step.detail) + '</span>'}</span></li>`
  ).join('');
  return `<div class="project-diagram diagram-flow${compact ? ' diagram-compact' : ''}">
    ${compact ? '' : '<div class="diagram-heading"><h2>' + escape(diagram.title) + '</h2><span>工作内容示意图</span></div>'}
    <ol class="diagram-steps">${steps}</ol>
    ${compact ? '' : '<p class="diagram-result"><strong>交付与成果</strong><span>' + escape(diagram.result) + '</span></p>'}
  </div>`;
}

const brandPages = [
  '品牌标准组合',
  '标准制图',
  '标准色、墨稿与反白稿',
  '品牌标志安全空间',
  'App Icon 安全区',
  '品牌色彩规范',
  '标准色在不同亮度背景中的应用',
  '黑白标志在不同亮度背景中的应用',
  '品牌标志的标准色彩组合',
  '品牌标志错误应用',
  'App Icon 错误应用',
  '不同背景中的错误应用',
].map((title, index) => image('aihot-vi-page-' + number(index + 1), number(index + 1) + ' · ' + title));

const featurePages = [1, 6, 9];
const brandVisuals = `
  ${imageMarkup(image('aihot-vi-hero', '品牌标准组合 · 独立核心图形、App Icon 与横版字标'))}
  <section class="brand-assets" aria-labelledby="brand-assets-title">
    <h2 id="brand-assets-title">字标与 App Icon</h2>
    ${imageMarkup(image('aihot-wordmark', 'AI HOT 横版字标原稿'), 'brand-wordmark')}
    <div class="brand-pair">
      ${imageMarkup(image('aihot-icon', 'App Icon · 方形标准稿'))}
      ${imageMarkup(image('aihot-icon-rounded', 'App Icon · 圆角预览'))}
    </div>
  </section>
  <section class="brand-sheets" aria-labelledby="brand-sheets-title">
    <h2 id="brand-sheets-title">视觉规范</h2>
    ${featurePages.map(page => imageMarkup(brandPages[page - 1])).join('')}
    <details class="brand-more">
      <summary>展开其余 9 页视觉规范</summary>
      <div>${brandPages.filter((item, index) => !featurePages.includes(index + 1)).map(item => imageMarkup(item)).join('')}</div>
    </details>
  </section>`;

function caseMarkup(project, interactive = true) {
  const position = projects.indexOf(project);
  const following = projects[position + 1];
  const footage = project.video ?
    '<figure><video controls playsinline preload="metadata" poster="' + path(project.thumb) + '" src="' + asset('media/' + project.video[0] + '-tour.mp4') + '" aria-label="' + escape(project.video[1]) + '"></video><figcaption>' + escape(project.video[1]) + '</figcaption></figure>' : '';
  const fullOverview = project.id === 'creator' ?
    '<details class="full-overview"><summary>展开从上到下的完整总览</summary><figure><img src="' + asset('media/creator-overview-full.webp') + '" alt="达人档案局完整总览，包含待处理工作、作品处理进度、人工待办、最近博主和处理机" loading="lazy"><figcaption>达人档案局 · 总览全页</figcaption></figure></details>' : '';
  const tests = project.id === 'vote' && interactive ? voteDemo : project.id === 'shiri' && interactive ? calendarDemo : project.id === 'aihot' ? brandGuide : '';
  const brand = project.id === 'aihot' ? brandVisuals : '';
  const visual = (project.media || []).map(item => imageMarkup(item)).join('');
  const overviewNote = project.id === 'creator' ? '<p class="capture-note">以下为应用实拍，账号和个别记录已隐去。</p>' : '';
  return '<a href="#archive" class="back-link"><span class="arrow-icon arrow-left" aria-hidden="true"></span> 返回全部项目</a>' +
    '<div class="case-lead"><div><p class="overline">项目 ' + number(position + 1) + '</p><h1 id="case-title" tabindex="-1">' + escape(project.title) + '</h1></div><p class="sub">' + escape(project.tagline || project.type) + '</p></div>' +
    '<div class="case-meta"><span>' + escape(resume.profile.employment[0]) + '</span><span>' + escape(project.type) + '</span></div>' +
    '<div class="case-body"><div class="case-copy"><p class="proof">' + escape(project.proof) + '</p><p>' + escape(project.content) + '</p>' + tests + overviewNote +
    '</div>' + (footage || visual ? '<div class="case-media">' + footage + brand + visual + fullOverview + '</div>' : project.diagram ? diagramMarkup(project) : '') + '</div>' +
    '<nav class="case-next" aria-label="项目导航"><a href="#archive">全部项目</a>' + (following ? '<a href="#project/' + following.id + '">' + escape(following.title) + ' <span class="arrow-icon" aria-hidden="true"></span></a>' : '') + '</nav>';
}

function paragraphs(items) {
  return items.map(item => '<p>' + escape(item) + '</p>').join('');
}

function experienceMarkup(details) {
  return details.map(detail => {
    if (detail.items) {
      return '<section class="resume-work-group"><h3>' + escape(detail.title) + '</h3>' +
        detail.items.map(item => '<p><strong>' + escape(item.title) + '：</strong>' + escape(item.content) + '</p>').join('') + '</section>';
    }
    return '<p><strong>' + escape(detail.title) + '：</strong>' + escape(detail.content) + '</p>';
  }).join('');
}

function profileMarkup() {
  const data = resume.profile;
  return `
    <a href="#work" class="back-link"><span class="arrow-icon arrow-left" aria-hidden="true"></span> 返回作品</a>
    <div class="profile-head">
      <span class="profile-photo"><img src="${asset('media/portrait.png')}" alt="李一诺白底证件照" width="277" height="364"></span>
      <div><h1 id="profile-title" tabindex="-1">${escape(data.name)}</h1><p>${escape(data.employment.join(' · '))}</p>
        <p><a href="mailto:${escape(data.email)}">${escape(data.email)}</a> · <a href="tel:${escape(data.phone)}">${escape(data.phone)}</a></p>
        <p class="profile-basic">出生年月：${escape(data.birth)} · 学历：${escape(data.degree)} · 毕业院校：${escape(data.university)}${escape(data.ranking)}</p><p>技能特长：${escape(data.strengths)}</p></div>
    </div>
    <div class="profile-columns">
      <div>
        <section><h2>教育背景</h2>${paragraphs(data.education)}</section>
        <section class="profile-skills"><h2>技能</h2>
          ${data.skills.map(group => '<h3>' + escape(group.title) + '</h3>' + paragraphs(group.items)).join('')}
        </section>
        <section><h2>荣誉与证书</h2>${paragraphs(data.awards)}</section>
      </div>
      <div>
        <section><h2>核心优势</h2>${paragraphs(data.summary)}</section>
        <section><h2>工作经历</h2>
          <details open><summary>${escape(data.employment.join(' · '))}</summary><div class="note-copy">
            ${experienceMarkup(data.employmentDetail)}
            <p><a href="#archive">查看对应项目及实际成果 <span class="arrow-icon" aria-hidden="true"></span></a></p></div></details>
          <details><summary>${escape(data.previous.join(' · '))}</summary><div class="note-copy">${experienceMarkup(data.previousDetail)}</div></details>
        </section>
        <section><h2>校园经历</h2>${paragraphs(data.campus)}</section>
      </div>
    </div>`;
}
