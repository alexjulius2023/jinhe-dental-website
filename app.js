(function () {
  const DATA = window.JINHE_DATA;
  const PASS_STORAGE_KEY = 'jinhe_website_passes_v1';

  const state = {
    activeTriageId: DATA.triageItems[0].id,
    activeCategory: '全部',
    activeEpisodeIndex: 0,
    openFaqIndex: 0,
    avatarImg: null
  };

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('siteToast');
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.style.display = 'none';
    }, 2800);
  }

  function tomorrowStr() {
    const d = new Date(Date.now() + 86400000);
    return d.toISOString().slice(0, 10);
  }

  /* 1. 轻自测 */
  function renderTriage() {
    const pillsEl = document.getElementById('triagePills');
    pillsEl.innerHTML = DATA.triageItems
      .map(
        (t) => `
      <button type="button" class="triage-pill ${t.id === state.activeTriageId ? 'active' : ''}" data-tid="${esc(t.id)}">
        ${esc(t.label)}
      </button>
    `
      )
      .join('');

    const cur = DATA.triageItems.find((t) => t.id === state.activeTriageId) || DATA.triageItems[0];
    const ep = DATA.episodes.find((e) => e.id === cur.episodeId);
    const srv = DATA.services.find((s) => s.id === cur.serviceId);

    document.getElementById('triageResult').innerHTML = `
      <div>
        <span class="triage-tag">${esc(cur.tag)}</span>
        <h4 style="font-family:var(--font-serif);font-size:20px;margin:0 0 10px;color:var(--jade-deep);">
          ${esc(cur.label)}
        </h4>
        <p style="margin:0 0 10px;font-size:14px;color:var(--ink);">${esc(cur.summary)}</p>
        <p style="margin:0;font-size:13px;color:var(--ink-muted);"><strong>就医建议：</strong>${esc(cur.advice)}</p>
      </div>
      <div class="triage-actions">
        ${ep ? `<button type="button" class="btn btn-outline btn-sm" data-play-ep="${esc(ep.id)}">观看第${esc(ep.episodeNo)}集科普 ▸</button>` : ''}
        ${srv ? `<button type="button" class="btn btn-primary btn-sm" data-book-srv="${esc(srv.id)}">预约「${esc(srv.name.split('（')[0])}」</button>` : ''}
      </div>
    `;
  }

  /* 2. 透明项目筛选与渲染 */
  function renderServices() {
    const cats = ['全部', ...Array.from(new Set(DATA.services.map((s) => s.category)))];
    document.getElementById('serviceFilters').innerHTML = cats
      .map(
        (c) => `
      <button type="button" class="filter-chip ${c === state.activeCategory ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>
    `
      )
      .join('');

    const list =
      state.activeCategory === '全部'
        ? DATA.services
        : DATA.services.filter((s) => s.category === state.activeCategory);

    document.getElementById('servicesGrid').innerHTML = list
      .map(
        (s) => `
      <article class="service-card">
        <div>
          <div class="srv-meta">
            <div>
              <span class="srv-pill">${esc(s.category)}</span>
              <span class="srv-pill srv-pill-gold">${esc(s.badge)}</span>
            </div>
            ${s.durationMin ? `<span class="muted">约 ${esc(s.durationMin)} 分钟</span>` : '<span class="muted">12 个月权益</span>'}
          </div>
          <h3>${esc(s.name)}</h3>
          <p class="muted" style="margin:0;">${esc(s.shortDesc)}</p>
          <div class="srv-includes">
            <div style="font-size:12px;font-weight:700;color:var(--jade-deep);">透明包含明细：</div>
            <ul>${s.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>
          <p class="muted" style="margin:0 0 10px;"><strong>适用人群：</strong>${esc(s.suitableFor)}</p>
          <div class="srv-caution">医疗提示：${esc(s.caution)}</div>
        </div>
        <div class="srv-footer">
          <div>
            <span class="price-now">${s.price === 0 ? '¥0 礼遇' : `¥${esc(s.price)}`}</span>
            <span class="price-old">原价 ¥${esc(s.originalPrice)}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-book-srv="${esc(s.id)}">预约此项目</button>
        </div>
      </article>
    `
      )
      .join('');
  }

  /* 3. 莫医生科普影院 */
  function renderCinema() {
    document.getElementById('cinemaGrid').innerHTML = DATA.episodes
      .map(
        (ep, idx) => `
      <article class="cinema-card" data-ep-idx="${idx}" tabindex="0" role="button" aria-label="播放第${esc(ep.episodeNo)}集：${esc(ep.title)}">
        <div class="cinema-poster">
          <img src="${esc(ep.cover)}" alt="第${esc(ep.episodeNo)}集：${esc(ep.title)}" loading="lazy" />
          <div class="play-overlay">
            <span class="play-btn-circle" aria-hidden="true">▶</span>
            <span class="ep-duration">${esc(ep.duration)}</span>
          </div>
        </div>
        <div class="cinema-body">
          <div>
            <div class="cinema-ep-tag">EP ${esc(ep.episodeNo)} · ${esc(ep.tag)}</div>
            <h3>${esc(ep.title)}</h3>
          </div>
          <p>${esc(ep.keyTakeaway)}</p>
        </div>
      </article>
    `
      )
      .join('');
  }

  function openVideoModal(epIndex) {
    state.activeEpisodeIndex = (epIndex + DATA.episodes.length) % DATA.episodes.length;
    const ep = DATA.episodes[state.activeEpisodeIndex];
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('cinemaPlayer');

    player.poster = ep.cover;
    player.src = ep.video;
    player.load();

    document.getElementById('videoMetaBox').innerHTML = `
      <div class="cinema-ep-tag">《莫医生讲牙齿》第 ${esc(ep.episodeNo)} 集 · ${esc(ep.tag)} · ${esc(ep.duration)}</div>
      <h3 id="videoModalTitle">${esc(ep.title)}</h3>
      <p style="color:#d6ebe8;font-size:14px;margin:0;">${esc(ep.summary)}</p>
      <div class="video-takeaway">
        <strong>核心护牙建议：</strong>${esc(ep.keyTakeaway)}
        <div style="margin-top:8px;font-size:11px;color:#94a3b8;">${esc(ep.medicalRef)}</div>
      </div>
      <div class="video-nav-row">
        <button type="button" class="btn btn-outline btn-sm" id="prevEpBtn">‹ 上一集</button>
        <button type="button" class="btn btn-outline btn-sm" id="nextEpBtn">下一集 ›</button>
        <button type="button" class="btn btn-primary btn-sm" data-book-srv="${esc(ep.linkedServiceId)}">预约「${esc(ep.linkedServiceName.split('（')[0])}」</button>
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    player.play().catch(() => {});
  }

  function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const player = document.getElementById('cinemaPlayer');
    player.pause();
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  /* 4. 邻里礼遇梯队 & 海报 Canvas 生成器 */
  function renderReferralTiers() {
    document.getElementById('referralTiers').innerHTML = DATA.referralTiers
      .map(
        (t) => `
      <div class="tier-row">
        <div class="tier-step">${esc(t.step)}</div>
        <div>
          <strong>${esc(t.target)} · ${esc(t.title)}</strong>
          <p>${esc(t.reward)}</p>
        </div>
      </div>
    `
      )
      .join('');
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let curY = y;
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line, x, curY);
        line = chars[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  function drawInvitePoster() {
    const canvas = document.getElementById('invitePosterCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 750;
    const H = 1080;

    const name = (document.getElementById('posterNameInput').value || '您的好友').trim();
    const greeting = (document.getElementById('posterGreetingInput').value || '家门口的温柔牙医，先检查清楚再看牙').trim();

    // 背景深玉绿渐变
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#092B28');
    bg.addColorStop(0.55, '#0D3B38');
    bg.addColorStop(1, '#125953');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 外框香槟金细线
    ctx.strokeStyle = 'rgba(196, 154, 108, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    // 抬头品牌
    ctx.fillStyle = '#E4C196';
    ctx.font = '600 20px "Noto Sans SC", sans-serif';
    ctx.fillText('CHENGDU HI-TECH · XINCHUAN DENTAL CARE', 56, 86);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 40px "Noto Serif SC", serif';
    ctx.fillText('成都高新锦和医院口腔', 56, 142);

    // 温润瓷白主卡
    ctx.fillStyle = '#F8F5F0';
    ctx.fillRect(54, 184, W - 108, 760);

    // 莫医生头像圆框
    if (state.avatarImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(134, 268, 46, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(state.avatarImg, 88, 222, 92, 92);
      ctx.restore();
      ctx.strokeStyle = '#C49A6C';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(134, 268, 46, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#0D3B38';
    ctx.font = '700 30px "Noto Serif SC", serif';
    ctx.fillText(`您的好友【${name}】`, 200, 260);
    ctx.fillStyle = '#4A5D5B';
    ctx.font = '500 22px "Noto Sans SC", sans-serif';
    ctx.fillText('为您预留了一份初诊口腔健康礼遇', 200, 298);

    // 祝福语框
    ctx.fillStyle = '#F5ECE0';
    ctx.fillRect(88, 344, W - 176, 98);
    ctx.fillStyle = '#9C7246';
    ctx.font = '600 20px "Noto Sans SC", sans-serif';
    ctx.fillText('好友寄语：', 112, 380);
    ctx.fillStyle = '#111E1D';
    ctx.font = '500 23px "Noto Serif SC", serif';
    wrapCanvasText(ctx, `“${greeting}”`, 112, 418, W - 224, 30);

    // 礼遇权益卡
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(88, 468, W - 176, 268);
    ctx.strokeStyle = 'rgba(13, 59, 56, 0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(88, 468, W - 176, 268);

    ctx.fillStyle = '#0F766E';
    ctx.font = '700 24px "Noto Sans SC", sans-serif';
    ctx.fillText('新客到院专属礼遇清单', 118, 514);

    ctx.fillStyle = '#111E1D';
    ctx.font = '600 26px "Noto Sans SC", sans-serif';
    ctx.fillText('✓  0 元全口数字化内窥镜筛查', 118, 568);
    ctx.fillText('✓  舒适超声洁牙新客立减 39 元（券后 ¥59）', 118, 618);
    ctx.fillText('✓  Dr. 莫讲牙团队一对一护牙宣教', 118, 668);

    ctx.fillStyle = '#64748B';
    ctx.font = '400 18px "Noto Sans SC", sans-serif';
    wrapCanvasText(ctx, `到院预约备注「${name} 推荐」即可享受无痕礼遇接待`, 118, 706, W - 236, 24);

    // 底部院区导览
    ctx.fillStyle = '#0D3B38';
    ctx.fillRect(88, 764, W - 176, 140);
    ctx.fillStyle = '#E4C196';
    ctx.font = '600 20px "Noto Sans SC", sans-serif';
    ctx.fillText('到院地址 · 成都高新区新川生活区', 118, 808);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Noto Sans SC", sans-serif';
    ctx.fillText('成都市高新区锦和西二街 215 号', 118, 848);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 19px "Noto Sans SC", sans-serif';
    ctx.fillText('接诊时间：周一至周日 09:00 – 18:30（午间无休）', 118, 882);

    ctx.fillStyle = '#B8CECB';
    ctx.font = '400 19px "Noto Sans SC", sans-serif';
    ctx.fillText('温馨提示：诊疗方案需由执业医师面诊检查后确定', 56, 998);
  }

  /* 5. FAQ & 来院指南 */
  function renderFaq() {
    document.getElementById('faqList').innerHTML = DATA.faqItems
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === state.openFaqIndex ? 'open' : ''}">
        <button type="button" class="faq-q" data-faq-idx="${idx}">
          <span>${esc(item.q)}</span>
          <span aria-hidden="true">${idx === state.openFaqIndex ? '−' : '+'}</span>
        </button>
        <div class="faq-a">${esc(item.a)}</div>
      </div>
    `
      )
      .join('');
  }

  /* 6. 预约表单与本地电子凭证 */
  function populateServiceSelects() {
    const opts = DATA.services
      .map((s) => `<option value="${esc(s.id)}">${esc(s.name)}（¥${esc(s.price)}）</option>`)
      .join('');
    document.getElementById('bkService').innerHTML = opts;
    document.getElementById('mbService').innerHTML = opts;
    document.getElementById('bkDate').value = tomorrowStr();
    document.getElementById('mbDate').value = tomorrowStr();
  }

  function loadPasses() {
    try {
      return JSON.parse(localStorage.getItem(PASS_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function savePasses(list) {
    localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(list));
  }

  function renderPasses() {
    const passes = loadPasses();
    const box = document.getElementById('savedPassesBox');
    if (!passes.length) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = `
      <div style="font-size:13px;font-weight:700;color:var(--jade-deep);margin-bottom:6px;">
        我的参考预约凭证（仅保存在当前浏览器）
      </div>
      ${passes
        .map(
          (p) => `
        <div class="pass-card">
          <div class="pass-top">
            <span class="pass-code">${esc(p.code)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-del-pass="${esc(p.id)}">移除记录</button>
          </div>
          <div style="font-weight:600;margin-top:6px;">${esc(p.patientName)}（${esc(p.relation)}）· ${esc(p.serviceName)}</div>
          <div class="muted">期望到院：${esc(p.date)} ${esc(p.timeSlot)} · 联系：${esc(p.phoneMasked)}</div>
          ${p.referralNote ? `<div class="muted">推荐备注：${esc(p.referralNote)}</div>` : ''}
        </div>
      `
        )
        .join('')}
    `;
  }

  function handleBookingSubmit(form) {
    const fd = new FormData(form);
    const patientName = String(fd.get('patientName') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const serviceId = String(fd.get('serviceId') || '');
    const srv = DATA.services.find((s) => s.id === serviceId) || DATA.services[0];
    if (!patientName || !phone) {
      showToast('请填写就诊人与联系电话');
      return;
    }

    const phoneMasked = phone.length >= 7 ? `${phone.slice(0, 3)}****${phone.slice(-4)}` : phone;
    const code = `JH-${String(fd.get('date') || tomorrowStr()).replace(/-/g, '').slice(4)}-${Math.floor(10 + Math.random() * 89)}`;
    const pass = {
      id: `pass_${Date.now()}`,
      code,
      patientName,
      relation: String(fd.get('relation') || '本人'),
      phoneMasked,
      serviceId: srv.id,
      serviceName: srv.name,
      date: String(fd.get('date') || tomorrowStr()),
      timeSlot: String(fd.get('timeSlot') || '10:30'),
      referralNote: String(fd.get('referralNote') || '').trim()
    };

    const passes = loadPasses();
    passes.unshift(pass);
    savePasses(passes.slice(0, 5));
    renderPasses();
    form.reset();
    populateServiceSelects();
    showToast(`预约凭证 ${code} 已生成，请凭码到院登记`);
  }

  function openBookModal(serviceId) {
    if (serviceId) {
      document.getElementById('mbService').value = serviceId;
    }
    const modal = document.getElementById('bookModal');
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeBookModal() {
    const modal = document.getElementById('bookModal');
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  /* 初始化与事件委派 */
  function init() {
    document.getElementById('amapLink').href = DATA.clinic.amapUrl;
    document.getElementById('baiduLink').href = DATA.clinic.baiduMapUrl;
    document.getElementById('footerCompliance').textContent = DATA.clinic.complianceFooter;

    renderTriage();
    renderServices();
    renderCinema();
    renderReferralTiers();
    renderFaq();
    populateServiceSelects();
    renderPasses();

    // 加载同源莫医生头像用于 Canvas 绘制
    const avatar = new Image();
    avatar.onload = () => {
      state.avatarImg = avatar;
      drawInvitePoster();
    };
    avatar.src = './assets/images/dr-mo-avatar.jpg';
    drawInvitePoster();

    // 全局点击委派
    document.addEventListener('click', (e) => {
      const tBtn = e.target.closest('[data-tid]');
      if (tBtn) {
        state.activeTriageId = tBtn.dataset.tid;
        renderTriage();
        return;
      }

      const fBtn = e.target.closest('[data-cat]');
      if (fBtn) {
        state.activeCategory = fBtn.dataset.cat;
        renderServices();
        return;
      }

      const playBtn = e.target.closest('[data-play-ep]');
      if (playBtn) {
        const idx = DATA.episodes.findIndex((ep) => ep.id === playBtn.dataset.playEp);
        if (idx >= 0) openVideoModal(idx);
        return;
      }

      const cinemaCard = e.target.closest('[data-ep-idx]');
      if (cinemaCard) {
        openVideoModal(Number(cinemaCard.dataset.epIdx));
        return;
      }

      const bookBtn = e.target.closest('[data-book-srv]');
      if (bookBtn) {
        closeVideoModal();
        openBookModal(bookBtn.dataset.bookSrv);
        return;
      }

      const faqBtn = e.target.closest('[data-faq-idx]');
      if (faqBtn) {
        const idx = Number(faqBtn.dataset.faqIdx);
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        renderFaq();
        return;
      }

      const delBtn = e.target.closest('[data-del-pass]');
      if (delBtn) {
        const next = loadPasses().filter((p) => p.id !== delBtn.dataset.delPass);
        savePasses(next);
        renderPasses();
        showToast('已移除该条预约记录');
        return;
      }

      if (e.target.id === 'prevEpBtn') {
        openVideoModal(state.activeEpisodeIndex - 1);
      } else if (e.target.id === 'nextEpBtn') {
        openVideoModal(state.activeEpisodeIndex + 1);
      }
    });

    document.getElementById('menuToggle').addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.toggle('open');
    });
    document.getElementById('mobileDrawer').addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        document.getElementById('mobileDrawer').classList.remove('open');
      }
    });

    document.getElementById('navBookBtn').addEventListener('click', () => openBookModal('srv_clean_std'));
    document.getElementById('heroBookBtn').addEventListener('click', () => openBookModal('srv_clean_std'));
    document.getElementById('mobileBookBtn').addEventListener('click', () => {
      document.getElementById('mobileDrawer').classList.remove('open');
      openBookModal('srv_clean_std');
    });

    document.getElementById('closeVideoModal').addEventListener('click', closeVideoModal);
    document.getElementById('closeBookModal').addEventListener('click', closeBookModal);
    document.getElementById('videoModal').addEventListener('click', (e) => {
      if (e.target.id === 'videoModal') closeVideoModal();
    });
    document.getElementById('bookModal').addEventListener('click', (e) => {
      if (e.target.id === 'bookModal') closeBookModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeVideoModal();
        closeBookModal();
      }
    });

    document.getElementById('posterNameInput').addEventListener('input', drawInvitePoster);
    document.getElementById('posterGreetingInput').addEventListener('input', drawInvitePoster);
    document.getElementById('downloadPosterBtn').addEventListener('click', () => {
      drawInvitePoster();
      const canvas = document.getElementById('invitePosterCanvas');
      const link = document.createElement('a');
      const who = (document.getElementById('posterNameInput').value || '好友').trim();
      link.download = `锦和口腔-邻里温情礼遇海报-${who}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast('高清海报已开始下载');
    });

    document.getElementById('copyAddrBtn').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(DATA.clinic.address).catch(() => {});
      }
      showToast(`已复制地址：${DATA.clinic.address}`);
    });

    document.getElementById('inlineBookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(e.target);
    });
    document.getElementById('modalBookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      handleBookingSubmit(e.target);
      closeBookModal();
      document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
    });
  }

  init();
})();
