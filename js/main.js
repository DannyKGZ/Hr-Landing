(function () {
  const megaMenu = document.getElementById('megaMenu');
  const megaMenuOpenBtn = document.getElementById('megaMenuOpen');
  const megaMenuOpenMobileBtn = document.getElementById('megaMenuOpenMobile');
  const megaMenuOpenEmployersBtn = document.getElementById('megaMenuOpenEmployers');
  const megaMenuCloseBtn = document.getElementById('megaMenuClose');
  const megaMenuOverlay = document.getElementById('megaMenuOverlay');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const searchToggle = document.getElementById('searchToggle');
  const searchExpand = document.getElementById('searchExpand');
  const searchPanelInput = document.getElementById('searchPanelInput');
  const SPRITE = 'assets/sprite.svg';

  /** Возвращает HTML svg-иконки из спрайта. */
  function iconUse(iconId, className = 'icon') {
    return `<svg class="${className}" aria-hidden="true"><use href="${SPRITE}#${iconId}"></use></svg>`;
  }

  /** Создаёт один пункт списка ссылок в подвале. */
  function createFooterLinkItem(link) {
    const item = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.className = 'site-footer__link';
    anchor.href = '#';

    if (typeof link === 'string') {
      anchor.textContent = link;
    } else {
      if (link.text) {
        anchor.append(document.createTextNode(link.text));
      }
      if (link.regionName) {
        const region = document.createElement('span');
        region.dataset.branchRegionName = '';
        region.textContent = branches[0]?.regionName || '';
        anchor.append(region);
      }
    }

    item.append(anchor);
    return item;
  }

  /** Создаёт ul со ссылками для блока подвала. */
  function createFooterLinkList(links) {
    const list = document.createElement('ul');
    list.className = 'site-footer__list';
    list.replaceChildren(...links.map(createFooterLinkItem));
    return list;
  }

  /** Создаёт группу подвала: заголовок + список ссылок. */
  function createFooterGroup(group) {
    const wrap = document.createElement('div');
    wrap.className = `site-footer__group${group.spaced ? ' site-footer__group--spaced' : ''}`;

    const heading = document.createElement('h2');
    heading.className = 'site-footer__heading';
    heading.textContent = group.heading;
    wrap.append(heading, createFooterLinkList(group.links));

    return wrap;
  }

  /** Создаёт карточку блока «Меры поддержки». */
  function createSupportCard(card) {
    const link = document.createElement('a');
    link.className = 'support-measures__card';
    link.href = '#';
    link.innerHTML = `
      <div class="support-measures__card-top">
        <span class="support-measures__card-icon">${iconUse(card.icon)}</span>
        ${iconUse('icon-arrow-up-right', 'icon icon--18 support-measures__card-arrow')}
      </div>
      <span class="support-measures__card-title">${card.title}</span>
    `;
    return link;
  }

  /** Создаёт карточку мега-меню (обычную или featured). */
  function createMegaMenuCard(card) {
    const link = document.createElement('a');
    link.className = ['mega-menu__card', card.variant ? `mega-menu__card--${card.variant}` : '']
      .filter(Boolean)
      .join(' ');
    link.href = '#';

    const iconClass = card.iconClass || card.megaIconClass || 'icon--32';
    link.innerHTML = `
      <div class="mega-menu__card-top">
        <span class="mega-menu__card-icon">${iconUse(card.icon, `icon ${iconClass}`)}</span>
        ${iconUse('icon-arrow-up-right', 'icon icon--18 mega-menu__card-arrow')}
      </div>
    `;

    const title = document.createElement('span');
    title.className = 'mega-menu__card-title';

    if (card.branchVacancies) {
      title.dataset.branchVacanciesTitle = '';
      title.textContent = `Вакансии в ${branches[0]?.cityIn || ''}`;
    } else if (card.titleHtml) {
      title.innerHTML = card.titleHtml;
    } else {
      title.textContent = card.title;
    }

    link.append(title);
    return link;
  }

  /** Рендерит иконки соцсетей в переданный контейнер. */
  function renderSocialLinks(container) {
    if (!container || !Array.isArray(socialLinks)) return;

    socialLinks.forEach((social) => {
      const link = document.createElement('a');
      link.className = `topbar__social ${social.className}`;
      link.href = social.href;
      link.setAttribute('aria-label', social.label);
      link.innerHTML = iconUse(social.icon, 'icon icon--24');
      container.append(link);
    });
  }

  /** Рендерит список преимуществ в hero-блоке. */
  function renderHeroFeatures() {
    const list = document.getElementById('heroFeatures');
    if (!list || !Array.isArray(heroFeatures)) return;

    list.replaceChildren(
      ...heroFeatures.map((text) => {
        const item = document.createElement('li');
        item.innerHTML = `${iconUse('icon-hero-feature-check', 'icon icon--22')}${text}`;
        return item;
      })
    );
  }

  /** Рендерит stat-карточки под hero-формой. */
  function renderHeroStats() {
    const container = document.getElementById('heroStats');
    if (!container || !Array.isArray(heroStats)) return;

    container.replaceChildren(
      ...heroStats.map((stat) => {
        const article = document.createElement('article');
        article.className = [
          'hero-stat',
          `hero-stat--${stat.theme}`,
          stat.decor ? 'hero-stat--decor' : '',
        ]
          .filter(Boolean)
          .join(' ');

        if (stat.decor) {
          article.innerHTML = iconUse('icon-hero-stat-decor', 'hero-stat__icon');
        }

        const value = document.createElement('div');
        value.className = 'hero-stat__value';
        value.innerHTML = `<span class="hero-stat__value-num">${stat.valueNum}</span>${stat.valueSuffix}`;

        const text = document.createElement('p');
        text.className = 'hero-stat__text';
        text.innerHTML = stat.text;

        article.append(value, text);
        return article;
      })
    );
  }

  /** Рендерит сетку карточек «Меры поддержки». */
  function renderSupportMeasures() {
    const grid = document.getElementById('supportMeasuresGrid');
    if (!grid || !Array.isArray(serviceCards)) return;

    grid.replaceChildren(...serviceCards.filter((card) => card.inSupport).map(createSupportCard));
  }

  /** Рендерит promo-блок «Вакансии региона» с кнопкой. */
  function renderSupportMeasuresPromo() {
    const promo = document.getElementById('supportMeasuresPromo');
    if (!promo || !supportMeasuresPromo) return;

    promo.innerHTML = `
      <div class="support-measures__promo-bg" style="background-image: url('${supportMeasuresPromo.image}')" aria-hidden="true"></div>
      <div class="support-measures__promo-content">
        <p class="support-measures__promo-label">${supportMeasuresPromo.label}</p>
        <h3 class="support-measures__promo-title">
          <span class="support-measures__promo-region" data-branch-region-name>${branches[0]?.regionName || ''}</span>
          <span class="support-measures__promo-title-suffix">${supportMeasuresPromo.titleSuffix}</span>
        </h3>
        <p class="support-measures__promo-lead">${supportMeasuresPromo.lead}</p>
      </div>
      <a class="btn-portal btn-portal--accent support-measures__promo-btn" href="${supportMeasuresPromo.ctaHref}">
        ${supportMeasuresPromo.ctaText}
        ${iconUse('icon-arrow-right', 'icon icon--16')}
      </a>
    `;
  }

  /** Рендерит карточки и теги мега-меню «Соискателям». */
  function renderMegaMenu() {
    const grid = document.getElementById('megaMenuGrid');
    const tags = document.getElementById('megaMenuTags');
    if (!grid || !tags) return;

    const cards = [
      ...(Array.isArray(serviceCards) ? serviceCards : []),
      ...(Array.isArray(megaMenuFeaturedCards) ? megaMenuFeaturedCards : []),
    ];

    grid.replaceChildren(...cards.map(createMegaMenuCard));

    if (Array.isArray(megaMenuTags)) {
      tags.replaceChildren(
        ...megaMenuTags.map((label) => {
          const link = document.createElement('a');
          link.className = 'mega-menu__tag';
          link.href = '#';
          link.innerHTML = `${label} ${iconUse('icon-chevron-right', 'icon icon--16')}`;
          return link;
        })
      );
    }
  }

  /** Рендерит кнопки магазинов приложений в подвале. */
  function renderAppStores(container) {
    if (!container || !Array.isArray(appStores)) return;

    container.replaceChildren(
      ...appStores.map((store) => {
        const link = document.createElement('a');
        link.className = 'site-footer__store';
        link.href = '#';
        link.setAttribute('aria-label', store.ariaLabel);
        link.innerHTML = `
          ${iconUse(store.icon, 'site-footer__store-icon')}
          <span class="site-footer__store-text">
            <span class="site-footer__store-label">${store.label}</span>
            <span class="site-footer__store-name">${store.name}</span>
          </span>
        `;
        return link;
      })
    );
  }

  /** Рендерит колонки навигации и контакты в подвале. */
  function renderFooterNav() {
    const grid = document.getElementById('footerNavGrid');
    if (!grid || !Array.isArray(footerNavColumns)) return;

    const columns = footerNavColumns.map((column) => {
      const col = document.createElement('div');
      col.className = 'col-12 col-sm-6 col-lg-3';

      if (column.groups) {
        col.replaceChildren(...column.groups.map(createFooterGroup));
        return col;
      }

      const heading = document.createElement('h2');
      heading.className = 'site-footer__heading';
      heading.textContent = column.heading;
      col.append(heading, createFooterLinkList(column.links));

      return col;
    });

    const contactsCol = document.createElement('div');
    contactsCol.className = 'col-12 col-sm-6 col-lg-3';

    const contacts = document.createElement('div');
    contacts.className = 'site-footer__contacts';

    const phoneItem = document.createElement('div');
    phoneItem.className = 'site-footer__contact-item';
    phoneItem.innerHTML = `
      <span class="site-footer__contact-label">Телефон горячей линии</span>
      <a class="site-footer__contact-value" href="tel:88000000000">8&nbsp;(800)&nbsp;000-00-00</a>
    `;

    const emailItem = document.createElement('div');
    emailItem.className = 'site-footer__contact-item';
    emailItem.innerHTML = `
      <span class="site-footer__contact-label">Обратная связь</span>
      <a class="site-footer__contact-value" href="mailto:info@mail.ru">info@mail.ru</a>
    `;

    const socialsItem = document.createElement('div');
    socialsItem.className = 'site-footer__contact-item site-footer__contact-item--socials';
    socialsItem.innerHTML = '<span class="site-footer__contact-label">Мы в социальных сетях</span>';
    const socialsWrap = document.createElement('div');
    socialsWrap.className = 'topbar__socials';
    socialsItem.append(socialsWrap);
    renderSocialLinks(socialsWrap);

    const storesItem = document.createElement('div');
    storesItem.className = 'site-footer__contact-item site-footer__contact-item--stores';
    storesItem.innerHTML = '<span class="site-footer__contact-label">Загрузите приложение</span>';
    const storesWrap = document.createElement('div');
    storesWrap.className = 'site-footer__stores';
    storesItem.append(storesWrap);
    renderAppStores(storesWrap);

    contacts.append(phoneItem, emailItem, socialsItem, storesItem);
    contactsCol.append(contacts);
    columns.push(contactsCol);

    grid.replaceChildren(...columns);
  }

  renderHeroFeatures();
  renderHeroStats();
  renderSupportMeasures();
  renderSupportMeasuresPromo();
  renderMegaMenu();
  renderFooterNav();
  renderSocialLinks(document.getElementById('topbarSocials'));

  /** Закрывает мобильное меню шапки. */
  function closeMobileNav() {
    mobileNav?.classList.remove('is-open');
    mobileNavToggle?.setAttribute('aria-expanded', 'false');
  }

  /** Закрывает раскрывающуюся строку поиска. */
  function closeSearchPanel() {
    searchExpand?.classList.remove('is-open');
    searchToggle?.classList.remove('is-active');
    searchToggle?.setAttribute('aria-expanded', 'false');
  }

  /** Открывает строку поиска и ставит фокус в поле ввода. */
  function openSearchPanel() {
    if (!searchExpand || !searchToggle) return;
    closeMobileNav();
    searchExpand.classList.add('is-open');
    searchToggle.classList.add('is-active');
    searchToggle.setAttribute('aria-expanded', 'true');
    searchPanelInput?.focus();
  }

  /** Открывает мега-меню «Соискателям». */
  function openMegaMenu() {
    if (!megaMenu) return;
    closeMobileNav();
    closeSearchPanel();
    megaMenu.classList.add('is-open');
    megaMenu.setAttribute('aria-hidden', 'false');
    megaMenuOpenBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }

  /** Закрывает мега-меню «Соискателям». */
  function closeMegaMenu() {
    if (!megaMenu) return;
    megaMenu.classList.remove('is-open');
    megaMenu.setAttribute('aria-hidden', 'true');
    megaMenuOpenBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  /** Переключает видимость мобильного меню. */
  function toggleMobileNav() {
    if (!mobileNav || !mobileNavToggle) return;
    closeSearchPanel();
    const isOpen = mobileNav.classList.toggle('is-open');
    mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
  }

  /** Переключает раскрывающуюся строку поиска. */
  function toggleSearchPanel() {
    if (!searchExpand || !searchToggle) return;

    if (searchExpand.classList.contains('is-open')) {
      closeSearchPanel();
      return;
    }

    openSearchPanel();
  }

  megaMenuOpenBtn?.addEventListener('click', openMegaMenu);
  megaMenuOpenMobileBtn?.addEventListener('click', openMegaMenu);
  megaMenuOpenEmployersBtn?.addEventListener('click', openMegaMenu);
  megaMenuCloseBtn?.addEventListener('click', closeMegaMenu);
  megaMenuOverlay?.addEventListener('click', closeMegaMenu);

  mobileNavToggle?.addEventListener('click', toggleMobileNav);
  searchToggle?.addEventListener('click', toggleSearchPanel);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMegaMenu();
      closeMobileNav();
      closeSearchPanel();
    }
  });

  document.addEventListener('click', function (event) {
    if (!searchExpand?.classList.contains('is-open')) return;

    const target = event.target;
    if (searchExpand.contains(target)) return;

    closeSearchPanel();
  });

  const branchBindings = [
    { selector: '[data-branch-city]', key: 'city' },
    { selector: '[data-branch-street]', key: 'street' },
    { selector: '[data-branch-region-label]', key: 'regionLabel' },
    { selector: '[data-branch-region-name]', key: 'regionName' },
  ];
  const branchMenuEl = document.getElementById('branchMenu');

  /** Обновляет на странице данные выбранного филиала. */
  function setBranch(branchId) {
    const branch = branches.find(({ id }) => id === branchId);
    if (!branch) return;

    branchBindings.forEach(({ selector, key }) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = branch[key];
      });
    });

    if (branch.regionIcon) {
      document.querySelectorAll('[data-branch-region-icon]').forEach((el) => {
        el.setAttribute('href', `assets/sprite.svg#${branch.regionIcon}`);
      });
    }

    branchMenuEl?.querySelectorAll('[data-branch-id]').forEach((option) => {
      option.classList.toggle('is-active', option.dataset.branchId === branchId);
    });

    document.querySelectorAll('[data-branch-vacancies-title]').forEach((el) => {
      el.textContent = `Вакансии в ${branch.cityIn}`;
    });
  }

  /** Строит dropdown выбора филиала */
  function renderBranchMenu() {
    if (!branchMenuEl || !Array.isArray(branches) || !branches.length) return;

    branchMenuEl.replaceChildren(
      ...branches.map((branch, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `dropdown-item topbar__branch-option${index === 0 ? ' is-active' : ''}`;
        button.dataset.branchId = branch.id;
        button.textContent = branch.city;
        button.addEventListener('click', () => setBranch(branch.id));

        const item = document.createElement('li');
        item.appendChild(button);
        return item;
      })
    );

    setBranch(branches[0].id);
  }

  renderBranchMenu();

  let partnersSwiper = null;

  /** Возвращает массив партнёров для слайдера. */
  function getPartnerSlides() {
    if (!Array.isArray(partners) || !partners.length) return [];
    return [...partners];
  }

  /** Создаёт элемент одного слайда */
  function createPartnerSlide(partner) {
    const slide = document.createElement('a');
    slide.className = 'swiper-slide partners-slider__slide';
    slide.href = partner.href || '#';

    if (!partner.href || partner.href === '#') {
      slide.addEventListener('click', (event) => event.preventDefault());
    }

    const logo = document.createElement('span');
    logo.className = ['partners-slider__logo', partner.logoClass].filter(Boolean).join(' ');
    const iconClass = partner.iconClass || 'icon--52x60';
    logo.innerHTML = `<svg class="icon ${iconClass}" aria-hidden="true"><use href="assets/sprite.svg#${partner.icon}"></use></svg>`;

    if (partner.logoOnly) {
      slide.classList.add('partners-slider__slide--logo-only');
      slide.setAttribute('aria-label', partner.title || partner.id);
      slide.append(logo);
      return slide;
    }

    const text = document.createElement('span');
    text.className = 'partners-slider__text';

    const title = document.createElement('span');
    title.className = 'partners-slider__title';
    title.textContent = partner.title;
    text.append(title);

    if (partner.subtitle) {
      const subtitle = document.createElement('span');
      subtitle.className = 'partners-slider__subtitle';
      subtitle.textContent = partner.subtitle;
      text.append(subtitle);
    }

    slide.append(logo, text);
    return slide;
  }

  /** Рендерит слайдер партнёров; при малом числе */
  function renderPartnersSlider() {
    const section = document.querySelector('.partners-slider');
    const wrapper = document.getElementById('partnersSliderWrapper');
    const sliderEl = document.getElementById('partnersSlider');
    if (!wrapper || !sliderEl) return;

    const partnerCount = Array.isArray(partners) ? partners.length : 0;
    const isCompactSlider = partnerCount < 6;
    const slides = getPartnerSlides();

    if (!slides.length) return;

    section?.classList.toggle('partners-slider--compact', isCompactSlider);
    sliderEl.classList.toggle('partners-slider__swiper--static', isCompactSlider);
    section?.style.setProperty('--partners-count', isCompactSlider ? String(partnerCount) : '');
    document.getElementById('partnersSliderNav')?.classList.toggle('partners-slider__nav--hidden', isCompactSlider);

    wrapper.replaceChildren(...slides.map(createPartnerSlide));

    if (isCompactSlider) {
      partnersSwiper?.destroy(true, true);
      partnersSwiper = null;
      return;
    }

    initPartnersSwiper(sliderEl);
  }

  /** Swiper */
  function initPartnersSwiper(sliderEl) {
    if (typeof Swiper === 'undefined') return;

    partnersSwiper?.destroy(true, true);

    partnersSwiper = new Swiper(sliderEl, {
      slidesPerView: 6,
      spaceBetween: 12,
      loop: true,
      speed: 600,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '#partnersSliderNext',
        prevEl: '#partnersSliderPrev',
      },
      allowTouchMove: true,
      breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 6 },
      },
    });
  }

  renderPartnersSlider();

  /** Инициализирует picker специализаций в hero-форме. */
  function initHeroSpecializations() {
    const root = document.getElementById('heroSpecializations');
    const field = document.getElementById('heroSpecializationsField');
    const tagsEl = document.getElementById('heroSpecializationsTags');
    const listEl = document.getElementById('heroSpecializationsList');
    const hiddenInput = document.getElementById('heroSpecializationsInput');
    const options = Array.isArray(heroSpecializations) ? heroSpecializations.slice(0, 6) : [];

    if (!root || !field || !tagsEl || !listEl || !hiddenInput || !options.length) return;

    let selected = options.slice(0, 2);
    let isOpen = false;

    /** Открывает или закрывает выпадающий список специализаций. */
    function setOpen(nextOpen) {
      isOpen = nextOpen;
      field.classList.toggle('is-open', isOpen);
      field.setAttribute('aria-expanded', String(isOpen));
      listEl.hidden = !isOpen;
    }

    /** Синхронизирует hidden-input и уведомляет форму об изменении. */
    function syncHiddenInput() {
      hiddenInput.value = selected.join(', ');
      root.dispatchEvent(new CustomEvent('hero-specializations-change', { bubbles: true }));
    }

    /** Рендерит выбранные специализации в виде тегов. */
    function renderTags() {
      tagsEl.replaceChildren(
        ...selected.map((item) => {
          const tag = document.createElement('span');
          tag.className = 'hero-form__tag';

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'hero-form__tag-remove';
          removeBtn.setAttribute('aria-label', `Удалить ${item}`);
          removeBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="assets/sprite.svg#icon-x-lg"></use></svg>';
          removeBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            selected = selected.filter((value) => value !== item);
            renderTags();
            renderOptions();
            syncHiddenInput();
          });

          const text = document.createElement('span');
          text.className = 'hero-form__tag-text';
          text.textContent = item;

          tag.append(text, removeBtn);
          return tag;
        })
      );
    }

    /** Пункты выпадающего списка специализаций. */
    function renderOptions() {
      listEl.replaceChildren(
        ...options.map((item) => {
          const isSelected = selected.includes(item);
          const option = document.createElement('li');
          option.className = `hero-form__option${isSelected ? ' is-selected' : ''}`;
          option.role = 'option';
          option.dataset.value = item;
          option.setAttribute('aria-selected', String(isSelected));
          option.tabIndex = -1;
          option.innerHTML = `
            <span class="hero-form__option-check" aria-hidden="true">
              <svg class="icon" aria-hidden="true"><use href="assets/sprite.svg#icon-check"></use></svg>
            </span>
            <span class="hero-form__option-text"></span>
          `;
          option.querySelector('.hero-form__option-text').textContent = item;

          option.addEventListener('click', (event) => {
            event.stopPropagation();
            if (selected.includes(item)) {
              selected = selected.filter((value) => value !== item);
            } else {
              selected = [...selected, item];
            }
            renderTags();
            renderOptions();
            syncHiddenInput();
          });

          return option;
        })
      );
    }

    field.addEventListener('click', () => {
      setOpen(!isOpen);
    });

    field.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setOpen(!isOpen);
      }

      if (event.key === 'Escape') {
        setOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (!isOpen) return;
      if (root.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen) {
        setOpen(false);
      }
    });

    renderTags();
    renderOptions();
    syncHiddenInput();
  }

  initHeroSpecializations();

  /** Загрузку PDF-резюме в hero-форме. */
  function initHeroResumeUpload() {
    const input = document.getElementById('heroResumeInput');
    const labelText = document.querySelector('.hero-form__skills-link-text');
    if (!input || !labelText) return;

    const defaultText = labelText.textContent;

    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (!file) {
        labelText.textContent = defaultText;
        return;
      }

      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        input.value = '';
        labelText.textContent = defaultText;
        window.alert('Можно загрузить только файл в формате PDF.');
        return;
      }

      labelText.textContent = file.name;
    });
  }

  initHeroResumeUpload();

  /** Валидация hero-формы. */
  function initHeroFormValidation() {
    const form = document.getElementById('heroConsultForm');
    const nameInput = document.getElementById('heroFormName');
    const emailInput = document.getElementById('heroFormEmail');
    const phoneInput = document.getElementById('heroFormPhone');
    const specializationsInput = document.getElementById('heroSpecializationsInput');
    const specializationsField = document.getElementById('heroSpecializationsField');
    const specializationsRoot = document.getElementById('heroSpecializations');
    const successMessage = document.getElementById('heroFormSuccess');

    if (!form || !nameInput || !emailInput || !phoneInput || !specializationsInput || !specializationsField || !specializationsRoot) {
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /** Оставляет в строке только цифры телефона. */
    function getPhoneDigits(value) {
      return value.replace(/\D/g, '');
    }

    /** Снимает ошибку валидации с поля. */
    function clearError(fieldEl, containerEl = fieldEl?.closest('.hero-form__field')) {
      if (!fieldEl) return;
      fieldEl.classList.remove('is-invalid');
      fieldEl.removeAttribute('aria-invalid');
      containerEl?.querySelector('.hero-form__error')?.remove();
    }

    /** Показывает сообщение об ошибке под полем. */
    function showError(fieldEl, message, containerEl = fieldEl?.closest('.hero-form__field')) {
      if (!fieldEl || !containerEl) return;
      fieldEl.classList.add('is-invalid');
      fieldEl.setAttribute('aria-invalid', 'true');

      let errorEl = containerEl.querySelector('.hero-form__error');
      if (!errorEl) {
        errorEl = document.createElement('p');
        errorEl.className = 'hero-form__error';
        containerEl.appendChild(errorEl);
      }

      errorEl.textContent = message;
    }

    /** Проверяет поле ФИО. */
    function validateName() {
      const value = nameInput.value.trim();
      if (!value) {
        showError(nameInput, 'Укажите ФИО');
        return false;
      }

      if (value.split(/\s+/).filter(Boolean).length < 2) {
        showError(nameInput, 'Укажите фамилию, имя и отчество');
        return false;
      }

      clearError(nameInput);
      return true;
    }

    /** Проверяет e-mail; пустое поле допустимо. */
    function validateEmail() {
      const value = emailInput.value.trim();
      if (!value) {
        clearError(emailInput);
        return true;
      }

      if (!emailPattern.test(value)) {
        showError(emailInput, 'Укажите корректный e-mail');
        return false;
      }

      clearError(emailInput);
      return true;
    }

    /** Проверяет номер телефона. */
    function validatePhone() {
      const digits = getPhoneDigits(phoneInput.value);
      if (!digits) {
        showError(phoneInput, 'Укажите телефон');
        return false;
      }

      if (digits.length < 10) {
        showError(phoneInput, 'Укажите корректный номер телефона');
        return false;
      }

      clearError(phoneInput);
      return true;
    }

    /** Проверяет, что выбрана хотя бы одна специализация. */
    function validateSpecializations() {
      if (specializationsInput.value.trim()) {
        clearError(specializationsField, specializationsRoot);
        return true;
      }

      showError(specializationsField, 'Выберите хотя бы одну специализацию', specializationsRoot);
      return false;
    }

    [nameInput, emailInput, phoneInput].forEach((input) => {
      input.addEventListener('input', () => {
        successMessage.hidden = true;
        clearError(input);
      });

      input.addEventListener('blur', () => {
        if (input === nameInput) validateName();
        if (input === emailInput) validateEmail();
        if (input === phoneInput) validatePhone();
      });
    });

    form.addEventListener('hero-specializations-change', () => {
      successMessage.hidden = true;
      clearError(specializationsField, specializationsRoot);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const isValid = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateSpecializations(),
      ].every(Boolean);

      if (!isValid) {
        successMessage.hidden = true;
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid === specializationsField) {
          specializationsField.focus();
        } else {
          firstInvalid?.focus();
        }
        return;
      }

      successMessage.hidden = false;
    });
  }

  initHeroFormValidation();

  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  const SCROLL_DELTA = 12;
  const HIDE_AFTER = 48;
  const BOTTOM_LOCK = 96;
  let lastScrollY = window.scrollY;
  let isHidden = false;
  let ticking = false;

  /** Возвращает максимально возможный scrollY страницы. */
  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  /** Проверяет, находится ли скролл у нижней границы страницы. */
  function isNearBottom(scrollY = window.scrollY) {
    return scrollY >= getMaxScrollY() - BOTTOM_LOCK;
  }

  /** Показывает или скрывает topbar при скролле. */
  function setTopbarHidden(hidden) {
    if (hidden === isHidden) return;
    isHidden = hidden;
    topbar.classList.toggle('is-hidden', hidden);
    lastScrollY = window.scrollY;
  }

  /**обновляет topbar при скролле. */
  function updateTopbarVisibility() {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;

    if (topbar.querySelector('.dropdown-menu.show')) {
      setTopbarHidden(false);
      ticking = false;
      return;
    }

    if (currentScrollY <= 0) {
      setTopbarHidden(false);
      ticking = false;
      return;
    }

    if (isNearBottom(currentScrollY)) {
      if (currentScrollY > HIDE_AFTER) {
        setTopbarHidden(true);
      }
      ticking = false;
      return;
    }

    if (Math.abs(delta) >= SCROLL_DELTA) {
      if (delta > 0 && currentScrollY > HIDE_AFTER) {
        setTopbarHidden(true);
      } else if (delta < 0) {
        setTopbarHidden(false);
      } else {
        lastScrollY = currentScrollY;
      }
    }

    ticking = false;
  }

  window.addEventListener('resize', function () {
    lastScrollY = window.scrollY;
  });

  window.addEventListener(
    'scroll',
    function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateTopbarVisibility);
    },
    { passive: true }
  );
})();
