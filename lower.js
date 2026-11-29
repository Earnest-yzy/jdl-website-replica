(() => {
  const mount = document.querySelector('#lower-home');
  const official = 'https://www.jdl.com';
  const images = 'assets/lower/';

  const metrics = [
    ['6', '大网络', '仓储网络、综合运输网络、最后一公里配送网络、大件网络、冷链物流网络和跨境物流网络'],
    ['3,600', '个', '京东物流已拥有超3600个仓库'],
    ['3,400', '万平方米', '仓库总管理面积超3400万平方米'],
    ['25', '个', '京东物流海外仓已覆盖全球25个国家和地区'],
  ];

  const networkFeatures = [
    ['earth', '全网覆盖'],
    ['menu', '数实融合'],
    ['chain', '全链共生'],
    ['time', '7×24小时服务'],
  ];

  const news = [
    ['performance', '2026.11.17', '/news/8364-content03641', '一图看懂！京东物流前三季度经营利润同比增长39.2%，显著提升，整体经营高质量健康发展'],
    ['esg', '2026.04.25', '/news/7577-content03313', '一图读懂京东物流2025年ESG报告'],
    ['software', '2026.04.23', '/news/7569-content03307', '全球最高标准京东物流斩获国际软件研发诺贝尔奖'],
    ['customs', '2025.08.14', '/news/6402-content02881', '服务获权威认可！京东物流旗下JD Express Investment获香港海关AEO认证'],
  ];

  const social = [
    ['wechat', '微信公众号'],
    ['mini-program', '小程序'],
    ['wechat-work', '企业微信'],
  ];

  const footerGroups = [
    ['更多推荐', [
      ['京东服务', '/servicePlus/'],
      ['最新资讯', '/news/list'],
      ['航空业务合作', '/news/3313/content01394'],
      ['商家优惠通道', '/cms/?projectCode=jdwl&resCode=pos00034&contentType=2&needContentInfo=1'],
    ]],
    ['便捷入口', [
      ['商家工作台', 'https://wl.jdl.com?source=jdwlgw'],
      ['电子合同签约', 'https://contract.jdl.com/platform'],
      ['意见反馈', 'https://get.jd.com/#/survey/index?id=7026177295079915'],
    ]],
    ['服务支持', [
      ['寄快递', '/send/sendSingleEntry/?isCnet=1'],
      ['查快递', '/orderSearch'],
      ['服务范围查询', '/serve-range'],
      ['服务细则', '/serviceDetails'],
      ['物流合作', '/contactUs'],
    ]],
    ['可持续发展', [
      ['ESG', '/esg'],
      ['碳足迹计算', '/carbonFootprint'],
    ]],
    ['关于我们', [
      ['公司介绍', '/profile/'],
      ['新闻公告', '/news/list'],
      ['投资者关系', 'https://ir.jdl.com/'],
      ['联系我们', '/contactUs'],
      ['政企合作', 'mailto:org.jdlmprtog1@jd.com'],
    ]],
    ['友情链接', [
      ['德邦快递', 'https://www.deppon.com/'],
      ['京东企业购', 'https://b.jd.com/'],
    ]],
  ];

  const officialLink = path => path.startsWith('/') ? official + path : path;
  const footerLinks = links => links.map(([label, path]) => `
    <li><a href="${officialLink(path).replaceAll('&', '&amp;')}" target="_blank" rel="noopener noreferrer">${label}</a></li>
  `).join('');

  const networkSection = `
    <section class="jdl-network" id="network" aria-labelledby="network-title">
      <div class="jdl-lower-width">
        <h2 class="section-heading jdl-lower-heading" id="network-title">物流网络</h2>
        <p class="jdl-network-intro">遍布全球的基础设施为物流提供快速稳定、智能可靠的服务</p>
        <div class="jdl-network-body">
          <dl class="jdl-network-metrics">
            ${metrics.map(([number, unit, description]) => `
              <div class="jdl-network-metric">
                <dt><strong>${number}</strong> <span>${unit}</span></dt>
                <dd>${description}</dd>
              </div>
            `).join('')}
          </dl>
          <ul class="jdl-network-features">
            ${networkFeatures.map(([icon, label]) => `
              <li><img src="${images}network-${icon}.webp" alt="" loading="lazy" width="24" height="24"><span>${label}</span></li>
            `).join('')}
          </ul>
        </div>
      </div>
    </section>
  `;

  const newsSection = `
    <section class="jdl-news" id="news" aria-labelledby="news-title">
      <div class="jdl-lower-width">
        <h2 class="section-heading jdl-lower-heading" id="news-title">新闻动态</h2>
        <div class="jdl-news-grid">
          ${news.map(([slug, date, path, title]) => `
            <a class="jdl-news-card" href="${official + path}" target="_blank" rel="noopener noreferrer">
              <div class="jdl-news-photo">
                <picture>
                  <source media="(max-width: 720px)" srcset="${images}news-${slug}-mobile.webp">
                  <img src="${images}news-${slug}.webp" alt="" loading="lazy" width="320" height="426">
                </picture>
                <span class="jdl-news-tag">新闻</span>
              </div>
              <div class="jdl-news-caption">
                <h3>${title}</h3>
                <time datetime="${date.replaceAll('.', '-')}">${date}</time>
                <span class="jdl-news-detail" aria-hidden="true">查看详情 ›</span>
              </div>
            </a>
          `).join('')}
          <div class="jdl-news-actions">
            <a href="${official}/news/list" target="_blank" rel="noopener noreferrer">更多新闻 <span aria-hidden="true">›</span></a>
            <a href="${official}/activities" target="_blank" rel="noopener noreferrer">更多活动 <span aria-hidden="true">›</span></a>
          </div>
        </div>
      </div>
    </section>
  `;

  const footer = `
    <footer class="jdl-footer" id="contact">
      <div class="jdl-lower-width">
        <div class="jdl-footer-contact">
          <div class="jdl-footer-phone">
            <p>联系我们</p>
            <a href="tel:950616"><img src="${images}phone.webp" alt="" loading="lazy" width="19" height="19">950616</a>
          </div>
          <div class="jdl-footer-social">
            ${social.map(([icon, label]) => `
              <details class="jdl-social-item">
                <summary aria-label="${label}">
                  <img src="${images + icon}.webp" alt="" loading="lazy" width="20" height="20">
                  <span>${label}</span>
                </summary>
                <div class="jdl-social-panel">
                  <img src="${images + icon}-code.webp" alt="${label}二维码" loading="lazy" width="124" height="124">
                  <span>${label}</span>
                </div>
              </details>
            `).join('')}
          </div>
        </div>
        <nav class="jdl-footer-columns" aria-label="页脚导航">
          ${footerGroups.map(([title, links]) => `
            <details class="jdl-footer-group">
              <summary>${title}</summary>
              <ul>${footerLinks(links)}</ul>
            </details>
          `).join('')}
        </nav>
      </div>
      <div class="jdl-footer-legal">
        <span>作业作品 · 京东物流首页复刻</span>
        <a href="${official}/" target="_blank" rel="noopener noreferrer">访问京东物流官网 ↗</a>
      </div>
    </footer>
  `;

  if (!mount) return;
  mount.innerHTML = networkSection + newsSection + footer;

  const wideScreen = window.matchMedia('(min-width: 721px)');
  const groups = mount.querySelectorAll('.jdl-footer-group');
  function updateFooterGroups() {
    groups.forEach(group => {
      group.open = wideScreen.matches;
    });
  }

  updateFooterGroups();
  wideScreen.addEventListener('change', updateFooterGroups);
})();
