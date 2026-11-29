(() => {
  const official = 'https://www.jdl.com';
  const mobile = matchMedia('(max-width: 768px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const get = selector => document.querySelector(selector);
  const menus = [
    ['服务与产品', [
      ['企业服务', 3, [
        ['查看全部物流服务', '#services'], ['快递服务', '/express/'], ['快运服务', '/freight/'],
        ['仓配一体', '/supplyChain/'], ['大件服务', '/bulky/'], ['送仓服务', '/reachWarehouse/'],
        ['冷链服务', '/coldChain/'], ['医药服务', '/medicine/'], ['国际服务', '/crossBorder/'],
        ['物流科技', '/technology/'], ['物流运力', '/capacity/'], ['京东服务', '/servicePlus/']
      ]],
      ['个人服务', 2, [
        ['寄快递', '/express/'], ['京东特快', '/express/jdFastest/'], ['京东标快', '/express/jdStandard/'],
        ['发重货', '/freight/'], ['寄国际', '/crossBorder/internationalC2C/'], ['找服务', '/servicePlus/']
      ]]
    ]],
    ['解决方案', [
      ['行业解决方案', 4, [
        ['查看热门解决方案', '#solutions'], ['消费品', '/consumerGoods'], ['3C', '/digital'],
        ['大家居', '/furnishings'], ['服饰', '/dress'], ['家电', '/homeAppliances'], ['汽车', '/carService'], ['生鲜', '/freshSolution']
      ]],
      ['场景解决方案', 2, [
        ['工业品行业', '/solution/industrialProducts'], ['大时尚行业', '/solution/bigFashion'],
        ['汽车行业', '/solution/vehicle'], ['家电家居行业', '/solution/furnituredAppliance']
      ]]
    ]],
    ['服务支持', [['物流服务', 3, [
      ['寄快递', '/send/sendSingleEntry/?isCnet=1'], ['查快递', '/orderSearch'], ['运费&时效查询', '/aging-page/'],
      ['网点查询', '/network/'], ['服务范围查询', '/serve-range/'], ['联系我们', '#contact']
    ]]]],
    ['可持续发展', [['可持续发展', 3, [['ESG', '/esg'], ['青流计划', '/green'], ['环保资讯', '/greenNews']]]]],
    ['关于京东物流', [['关于京东物流', 4, [
      ['企业介绍', '/profile/'], ['新闻中心', '#news'], ['视频中心', '/videos'], ['联系我们', '#contact']
    ]]]]
  ];

  function menuMarkup(sections) {
    return sections.map(([title, columns, items]) => {
      const links = items.map(([label, path]) => {
        const attributes = path.startsWith('#')
          ? `href="${path}" class="home-section-link"`
          : `href="${official + path}" target="_blank" rel="noopener noreferrer"`;
        return `<li><a ${attributes}>${label}</a></li>`;
      });
      return `<section class="menu-column" style="--menu-columns:${columns}"><h2>${title}</h2><ul>${links.join('')}</ul></section>`;
    }).join('');
  }

  const desktopNav = get('#desktop-nav');
  const desktopDropdown = get('#desktop-dropdown');
  const navBar = get('.nav-bar');
  const mobileNav = get('#mobile-nav');
  const menuButton = get('#menu-button');
  const languageButton = get('.language-button');
  const mobileLanguage = get('#mobile-language');
  const utilityMenus = document.querySelectorAll('.utility-menu');
  let activeMenu;

  function closeDesktopMenu() {
    if (activeMenu) activeMenu.setAttribute('aria-expanded', 'false');
    desktopDropdown.hidden = true;
    activeMenu = undefined;
  }

  function openDesktopMenu(button, markup) {
    if (activeMenu === button) return;
    closeDesktopMenu();
    button.setAttribute('aria-expanded', 'true');
    desktopDropdown.innerHTML = `<div class="menu-grid">${markup}</div>`;
    desktopDropdown.hidden = false;
    activeMenu = button;
  }

  desktopNav.querySelector('a').addEventListener('mouseenter', closeDesktopMenu);
  for (const [name, sections] of menus) {
    const markup = menuMarkup(sections);
    const button = document.createElement('button');
    button.className = 'nav-item';
    button.type = 'button';
    button.textContent = name;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'desktop-dropdown');
    button.addEventListener('mouseenter', () => openDesktopMenu(button, markup));
    const focusMenu = () => {
      openDesktopMenu(button, markup);
      desktopDropdown.querySelector('a').focus({ preventScroll: true });
    };
    button.addEventListener('click', focusMenu);
    button.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      focusMenu();
    });
    desktopNav.append(button);
  }

  navBar.addEventListener('mouseleave', () => {
    if (!desktopDropdown.contains(document.activeElement)) closeDesktopMenu();
  });
  desktopDropdown.addEventListener('click', event => {
    if (event.target.closest('a')) closeDesktopMenu();
  });
  mobileNav.innerHTML = '<a class="mobile-home" href="#top">首页</a>' +
    menus.map(([name, sections]) => `<details><summary>${name}</summary>${menuMarkup(sections)}</details>`).join('');

  function setMobilePanels(showMenu = false, showLanguage = false) {
    mobileNav.hidden = !showMenu;
    mobileLanguage.hidden = !showLanguage;
    menuButton.setAttribute('aria-expanded', String(showMenu));
    menuButton.setAttribute('aria-label', showMenu ? '关闭导航' : '打开导航');
    languageButton.setAttribute('aria-expanded', String(showLanguage));
  }

  menuButton.addEventListener('click', () => setMobilePanels(mobileNav.hidden));
  languageButton.addEventListener('click', () => setMobilePanels(false, mobileLanguage.hidden));
  document.addEventListener('click', event => {
    if (!navBar.contains(event.target)) {
      setMobilePanels();
      closeDesktopMenu();
    }
    if (event.target.closest('#mobile-nav a, #mobile-language a')) setMobilePanels();
    for (const menu of utilityMenus) {
      if (!menu.contains(event.target) || event.target.closest('.utility-links a')) menu.open = false;
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (activeMenu) activeMenu.focus();
    if (!mobileNav.hidden) menuButton.focus();
    if (!mobileLanguage.hidden) languageButton.focus();
    closeDesktopMenu();
    setMobilePanels();
    for (const menu of utilityMenus) menu.open = false;
  });

  const hero = get('.hero');
  const video = get('#hero-video');
  const picture = get('#hero-picture');
  const heroImage = get('#hero-image');
  const title = get('#hero-title');
  const controls = get('#hero-controls');
  const desktopSlides = [
    '一体化供应链解决方案', '大促备货，用京东物流', '今天寄明天到',
    '口岸寄行李', '京东物流合伙人', '冷链仓配用京东物流'
  ];
  const mobileSlides = desktopSlides.slice(1);
  const mobileImages = [2, 3, 4, 5, 1];
  const slides = () => mobile.matches ? mobileSlides : desktopSlides;
  let currentSlide = 0;
  let timer;
  let paused = reducedMotion.matches;
  let hovering = false;
  let touchStart;

  function showSlide(index) {
    const labels = slides();
    currentSlide = (index + labels.length) % labels.length;
    const showVideo = !mobile.matches && currentSlide === 0;
    picture.classList.toggle('is-visible', !showVideo);
    video.hidden = !showVideo;
    title.classList.toggle('desktop-title-hidden', !showVideo && !mobile.matches);
    if (showVideo && !paused) {
      if (!video.getAttribute('src')) video.src = 'assets/home/hero.mp4';
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    if (!showVideo) {
      heroImage.src = mobile.matches
        ? `assets/home/mobile-${mobileImages[currentSlide]}.webp`
        : `assets/home/desktop-${currentSlide}.webp`;
      heroImage.alt = labels[currentSlide];
    }
    controls.querySelectorAll('.hero-dot').forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === currentSlide));
    });
  }

  function restartTimer() {
    clearInterval(timer);
    if (paused || hovering || document.hidden || controls.contains(document.activeElement)) return;
    timer = setInterval(() => showSlide(currentSlide + 1), mobile.matches ? 6500 : 12500);
  }

  function setupSlider() {
    controls.innerHTML = '';
    slides().forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hero-dot';
      button.setAttribute('aria-label', label);
      button.addEventListener('click', () => {
        showSlide(index);
        restartTimer();
      });
      controls.append(button);
    });
    const motion = document.createElement('button');
    motion.type = 'button';
    motion.className = 'hero-motion';
    function updateMotion() {
      motion.textContent = paused ? '▶' : 'Ⅱ';
      motion.setAttribute('aria-label', paused ? '播放轮播' : '暂停轮播');
    }
    motion.addEventListener('click', () => {
      paused = !paused;
      updateMotion();
      showSlide(currentSlide);
      restartTimer();
    });
    updateMotion();
    controls.append(motion);
    showSlide(0);
    restartTimer();
  }

  hero.addEventListener('pointerenter', event => {
    hovering = event.pointerType !== 'touch';
    restartTimer();
  });
  hero.addEventListener('pointerleave', () => {
    hovering = false;
    restartTimer();
  });
  controls.addEventListener('focusin', restartTimer);
  controls.addEventListener('focusout', () => setTimeout(restartTimer));
  hero.addEventListener('touchstart', event => {
    touchStart = event.changedTouches[0];
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!touchStart) return;
    const x = event.changedTouches[0].clientX - touchStart.clientX;
    const y = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) {
      showSlide(currentSlide + (x < 0 ? 1 : -1));
      restartTimer();
    }
    touchStart = undefined;
  }, { passive: true });
  document.addEventListener('visibilitychange', restartTimer);

  const sendLink = get('[data-mobile-href]');
  const sendDesktop = sendLink.href;
  function updateViewport() {
    setupSlider();
    sendLink.href = mobile.matches ? sendLink.dataset.mobileHref : sendDesktop;
    setMobilePanels();
    closeDesktopMenu();
  }
  mobile.addEventListener('change', updateViewport);
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    setupSlider();
  });
  updateViewport();

  const tracking = get('#tracking-code');
  const trackingDialog = get('#tracking-dialog');
  const sample = get('#sample-result');
  const sampleButton = get('#sample-button');
  get('#tracking-form').addEventListener('submit', event => {
    event.preventDefault();
    tracking.value = '';
    sample.hidden = true;
    sampleButton.setAttribute('aria-expanded', 'false');
    trackingDialog.showModal();
  });
  sampleButton.setAttribute('aria-controls', 'sample-result');
  sampleButton.setAttribute('aria-expanded', 'false');
  sampleButton.addEventListener('click', () => {
    sample.hidden = !sample.hidden;
    sampleButton.setAttribute('aria-expanded', String(!sample.hidden));
  });

  const supportDialog = get('#support-dialog');
  const supportTitle = get('#support-title');
  const supportDescription = get('#support-description');
  const supportLink = get('#support-link');
  for (const button of document.querySelectorAll('[data-support]')) {
    button.addEventListener('click', () => {
      const isPhone = button.dataset.support === 'chat';
      supportTitle.textContent = isPhone ? '客服电话' : '合作咨询';
      supportDescription.textContent = isPhone
        ? '京东物流客服电话 950616，提供 7×24 小时服务。'
        : '企业物流合作与服务咨询可通过京东物流官网联系。';
      supportLink.textContent = isPhone ? '拨打 950616' : '前往官网联系我们';
      supportLink.href = isPhone ? 'tel:950616' : official + '/ecology/cooperation';
      supportDialog.showModal();
    });
  }

  for (const dialog of document.querySelectorAll('.site-dialog')) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const { left, top, right, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
  }
  get('.back-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
})();
