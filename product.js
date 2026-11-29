(() => {
  const root = document.querySelector("#products-home");
  if (!root) return;

  const official = "https://www.jdl.com";
  const assets = "assets/products";
  const services = [
    {
      key: "express",
      title: "快递快运服务",
      path: "/express/",
      description: "向企业及个人客户提供安全可靠、时效领先、专业贴心的快递及快运服务，以及在此基础上的多种增值服务",
      groups: [["快递", [["京东特快", "/express/jdFastest/"], ["京东标快", "/express/jdStandard/"], ["增值服务", "/express/addValueService/"], ["查看更多", "/express/"]]], ["快运", [["重货标快", "/freight/fastCargo/"], ["整车直达", "/freight/completeVehicle/"], ["增值服务", "/freight/addValueService/"]]]],
    },
    {
      key: "supplyChain",
      title: "仓配一体服务",
      path: "/supplyChain/",
      description: "以京仓/云仓+京配/云配服务不同需求的客户，为电商仓平台商家提供高品质以及性价比仓配一体物流服务",
      groups: [[null, [["商务仓", "/supplyChain/businessWarehouse/"], ["电商仓", "/supplyChain/eWarehouse/"], ["更多", "/supplyChain/"]]]],
    },
    {
      key: "bulky",
      title: "大件服务",
      path: "/bulky/",
      description: "面向家电、家居、电动车、健身器材行业，为客户提供全渠道正、逆向全链路一体化的仓&配供应链服务。",
      groups: [[null, [["大件商务仓", "/bulky/business/"], ["大件备件仓", "/bulky/spare/"], ["更多", "/bulky/"]]]],
    },
    {
      key: "warehouse",
      title: "送仓服务",
      path: "/reachWarehouse/",
      description: "为企业客户提供从货源地到收货仓之间的收货、暂存、分仓调度、运输、送仓、退仓的一体化供应链物流服务。",
      groups: [[null, [["特快到仓", "/reachWarehouse/fast/"], ["极速到仓", "/reachWarehouse/top/"], ["更多", "/reachWarehouse/"]]]],
    },
    {
      key: "coldChain",
      title: "冷链服务",
      path: "/coldChain/",
      description: "专注于生鲜食品，通过构建社会化冷链协同网络，打造全流程、全场景的F2B2C一体化供应链服务平台，实现对商家与消费终端的安心交付",
      groups: [[null, [["生鲜商务仓", "/coldChain/bizWarehouse/"], ["冷链卡班", "/coldChain/truckService/"], ["更多", "/coldChain/"]]]],
    },
    {
      key: "medicine",
      title: "医药服务",
      path: "/medicine/",
      description: "面向受国家药监监管的医药行业，以覆盖全国的仓&配资源，全程追溯控温的数字化能力，为客户提供合规专业、安全高效的多温层履约服务",
      groups: [[null, [["医药商务仓", "/medicine/business/"], ["医冷快递", "/medicine/coldExpress/"], ["更多", "/medicine/"]]]],
    },
    {
      key: "serviceplus",
      title: "京东服务",
      path: "/servicePlus/",
      description: "京东物流旗下行业领先的一站式服务平台",
      groups: [[null, [["安装", "/servicePlus/install/"], ["维修", "/servicePlus/repair/"], ["机器人服务", "/servicePlus/robot/"]]]],
    },
    {
      key: "capacity",
      title: "运力服务",
      path: "/capacity/",
      description: "整合公路、铁路、航空、基础设施设备等资源，提供全方位、多层次的物流运输服务",
      groups: [[null, [["专线包仓", "/capacity/dedicatedLine/"], ["全货机包机", "/capacity/fullCargo/"], ["更多", "/capacity/"]]]],
    },
    {
      key: "inter",
      title: "国际物流",
      path: "/crossBorder/",
      description: "助力中国制造和中国品牌一站出海，并为全球客户提供优质、高效全面的一体化供应链解决方案",
      groups: [[null, [["跨境端到端", "/crossBorder/crossBorderEnd/"], ["国际运输", "/crossBorder/internationalTrans/"], ["更多", "/crossBorder/"]]]],
    },
    {
      key: "technology",
      title: "物流科技",
      path: "/technology/",
      description: "致力于创新技术服务与多元场景的有机结合，通过自动化、数字化、智能化的物流科技产品和解决方案，推动高效协同的生态赋能和多元价值的共赢共创",
      groups: [[null, [["智能仓储", "/technology/intelligentWarehouse/"], ["智能物流园区", "/technology/intelligentPark/"], ["更多", "/technology/"]]]],
    },
  ];
  const solutions = [
    {
      key: "consumer",
      title: "快消",
      path: "/consumerGoods",
      description: "为消费品行业客户提供数字化、可视化、智能化的一体解决方案，向客户提供全渠道 E2E 服务，实现供应链升级",
      features: ["多渠道多场景的供应链服务能力", "广泛的物流网络覆盖能力"],
    },
    {
      key: "dress",
      title: "服装",
      path: "/dress",
      description: "京东物流秉承客户为先，利用物流覆盖全国的仓运配网络，为客户提供优质的基础物流服务",
      features: ["电商平台物流评分提升", "正逆一体"],
    },
    {
      key: "homeAppliances",
      title: "家电",
      path: "/homeAppliances",
      description: "为通过供应链自动化、数智化，提升生产效率，优化供应链布局，最终实现产销协同的一体化供应链物流目标",
      features: ["多样化配送体系及多场景融合", "提供行业化标准解决方案"],
    },
    {
      key: "digital",
      title: "3C",
      path: "/digital",
      description: "京东物流结合自身多种产品能力，为企业提供多渠道一盘货的一站式物流解决方案",
      features: ["正逆一体服务无忧", "全渠道一盘货库存共享"],
    },
    {
      key: "car",
      title: "汽车",
      path: "/carService",
      description: "助力汽车行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
      features: ["降低取货物流成本", "自动化提升效率"],
    },
    {
      key: "fresh",
      title: "生鲜",
      path: "/freshSolution",
      description: "助力生鲜行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
      features: ["冷链全覆盖", "协同数智化能力"],
    },
  ];


  const image = (prefix, key) => assets + "/" + prefix + "-" + key + ".webp";
  const link = (path, content, classes = "") =>
    '<a href="' + official + path + '" target="_blank" rel="noopener" class="' + classes + '">' + content + '</a>';

  root.innerHTML = [
    '<section id="services" class="replica-services" aria-labelledby="replica-service-heading">',
      '<h2 id="replica-service-heading" class="replica-product-heading">面向丰富场景的物流服务</h2>',
      '<div class="replica-products-wrap">',
        '<div class="replica-service-switcher">',
          '<button type="button" class="replica-service-arrow replica-service-prev" aria-label="上一组物流服务"><i></i></button>',
          '<div class="replica-service-viewport">',
            '<div id="replica-service-categories" class="replica-service-track" role="group" aria-label="物流服务分类">',
              services.map(({ key, title }, index) =>
                '<button type="button" class="replica-service-tab" aria-pressed="false" data-service="' + index + '">' +
                  '<img src="' + image("icon", key) + '" alt=""><span>' + title + '</span>' +
                '</button>'
              ).join(""),
            '</div>',
          '</div>',
          '<button type="button" class="replica-service-arrow replica-service-next" aria-label="下一组物流服务"><i></i></button>',
          '<button type="button" class="replica-service-more" aria-label="展开物流服务分类" aria-controls="replica-service-categories" aria-expanded="false"><i></i></button>',
        '</div>',
        '<div class="replica-service-panel" aria-live="polite"></div>',
      '</div>',
    '</section>',
    '<section id="solutions" class="replica-solutions" aria-labelledby="replica-solutions-heading">',
      '<h2 id="replica-solutions-heading" class="replica-product-heading">热门行业解决方案</h2>',
      '<p class="replica-solution-subtitle">京东物流完善的服务体系为企业保驾护航</p>',
      '<div class="replica-products-wrap">',
        '<div class="replica-solution-content" aria-live="polite"></div>',
        '<div class="replica-solution-switcher" aria-label="行业分类">',
          solutions.map(({ key, title }, index) =>
            '<div class="replica-solution-option" data-solution="' + index + '">' +
              '<button type="button" aria-pressed="false" class="replica-solution-tab">' +
                '<img src="' + image("solution-icon", key) + '" alt=""><span>' + title + '</span>' +
              '</button>' +
            '</div>'
          ).join(""),
        '</div>',
        '<div class="replica-solution-grid">',
          solutions.map(({ key, path, title }) => link(path,
            '<img loading="lazy" src="' + image("solution", key) + '" alt=""><span>' + title + '</span>',
            "replica-solution-card"
          )).join(""),
        '</div>',
      '</div>',
    '</section>',
  ].join("");

  const switcher = root.querySelector(".replica-service-switcher");
  const viewport = switcher.querySelector(".replica-service-viewport");
  const track = switcher.querySelector(".replica-service-track");
  const serviceButtons = [...track.querySelectorAll(".replica-service-tab")];
  const previous = switcher.querySelector(".replica-service-prev");
  const next = switcher.querySelector(".replica-service-next");
  const more = switcher.querySelector(".replica-service-more");
  const servicePanel = root.querySelector(".replica-service-panel");
  const media = window.matchMedia("(max-width: 768px)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let selectedService = -1;
  let page = 0;

  function setService(index) {
    if (index === selectedService) return;
    selectedService = index;
    serviceButtons.forEach((button, i) => button.setAttribute("aria-pressed", i === index));

    const { key, title, path, description, groups } = services[index];
    const serviceGroups = groups.map(([heading, items]) =>
      '<div class="replica-service-links">' +
        (heading ? '<strong>' + heading + '</strong>' : '') +
        items.map(([label, linkPath]) => link(linkPath, label)).join("") +
      '</div>'
    ).join("");

    servicePanel.innerHTML = [
      '<div class="replica-service-desktop">',
        '<div class="replica-service-intro">',
          '<h3>' + link(path, title) + '</h3><p>' + description + '</p>',
        '</div>',
        '<div class="replica-service-products">',
          '<div class="replica-service-label"><img src="' + assets + '/card-icon.webp" alt=""><strong>产品服务</strong></div>',
          serviceGroups,
        '</div>',
        link("/ecology/cooperation", "立即咨询 <i></i>", "replica-service-contact"),
        '<img class="replica-service-illustration" src="' + image("service", key) + '" alt="">',
      '</div>',
      link(path,
        '<img class="replica-service-photo" src="' + image("mobile", key) + '" alt="">' +
        '<div class="replica-service-mobile-info">' +
          '<h3><img src="' + image("icon", key) + '" alt="">' + title + '</h3><p>' + description + '</p>' +
        '</div>',
        "replica-service-mobile"
      ),
    ].join("");
  }

  function setPage(index) {
    page = index;
    track.style.setProperty("--service-offset", page ? "-100%" : "0%");
    previous.disabled = !page;
    next.disabled = Boolean(page);
    serviceButtons.forEach((button, i) => {
      button.tabIndex = media.matches || Math.floor(i / 5) === page ? 0 : -1;
    });
  }

  function setExpanded(expanded) {
    more.setAttribute("aria-expanded", expanded);
    more.setAttribute("aria-label", expanded ? "收起物流服务分类" : "展开物流服务分类");
    switcher.classList.toggle("is-expanded", expanded);
  }

  serviceButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      setService(index);
      if (media.matches) {
        setExpanded(false);
        const offscreen = button.offsetLeft + button.offsetWidth > viewport.clientWidth;
        viewport.scrollLeft = offscreen ? button.offsetLeft - 5 : 0;
      }
    });
    button.addEventListener("pointerenter", () => {
      if (mouse.matches && !media.matches) setService(index);
    });
  });
  previous.addEventListener("click", () => setPage(0));
  next.addEventListener("click", () => setPage(1));
  more.addEventListener("click", () => setExpanded(more.getAttribute("aria-expanded") === "false"));
  media.addEventListener("change", () => {
    setExpanded(false);
    setPage(Math.floor(selectedService / 5));
  });
  track.addEventListener("focusin", ({ target }) => {
    if (!media.matches && target.matches(".replica-service-tab")) {
      viewport.scrollLeft = 0;
    }
  });
  setService(0);
  setPage(0);

  const solutionSection = root.querySelector(".replica-solutions");
  const solutionOptions = [...solutionSection.querySelectorAll(".replica-solution-option")];
  const solutionContent = solutionSection.querySelector(".replica-solution-content");
  let selectedSolution = -1;

  function setSolution(index) {
    if (index === selectedSolution) return;
    selectedSolution = index;
    const { key, title, path, description, features } = solutions[index];

    solutionSection.style.setProperty("--replica-solution-background", 'url("' + image("solution", key) + '")');
    solutionContent.innerHTML = '<h3>' + title + '</h3><p>' + description + '</p>' +
      '<ul>' + features.map(feature => '<li>' + feature + '</li>').join("") + '</ul>';
    solutionOptions.forEach((option, i) => {
      const active = i === index;
      option.classList.toggle("is-active", active);
      const oldLink = option.querySelector("a");
      if (oldLink) oldLink.remove();
      option.querySelector("button").setAttribute("aria-pressed", active);
      if (active) {
        option.insertAdjacentHTML("beforeend", link(path, "了解更多 <i></i>", "replica-solution-detail"));
      }
    });
  }

  solutionOptions.forEach((option, index) => {
    option.addEventListener("pointerenter", () => {
      if (mouse.matches) setSolution(index);
    });
    option.querySelector("button").addEventListener("click", () => setSolution(index));
  });

  if (motion.matches) root.classList.add("product-reduced-motion");
  setSolution(0);
})();
