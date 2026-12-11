/**
 * S4S GROUP CORPORATE PORTAL JAVASCRIPT
 * Scroll-spy, mobile navigation, portfolio filtering, modal dialogs, and form handling.
 * Version: 3.5
 */

document.addEventListener('DOMContentLoaded', () => {
  // Unit details data store for interactive dialog
  const unitDetailsData = {
    education: {
      badge: 'S4S • EDUCATIONAL SUPPLY & CURRICULUM',
      title: 'Educational Supply & Curriculum',
      entity: 'S4S Supply Chain Management Co., Ltd.',
      desc: 'Our flagship educational sourcing division connects private, public, and international schools with gold-standard curricula, textbooks, and assessment frameworks from Pre-K to Grade 12.',
      services: [
        'Exclusive & Authorized Distribution: Pearson, Cambridge, HarperCollins, Macmillan, McGraw-Hill, National Geographic Learning, Compass, E-Future, NE Build & Grow.',
        'Specialized Multilingual Programs: ELT (English), CLT (Chinese), FLT (French), and KLT (Korean) course series.',
        'International Framework Alignment: UK, US, Australian, Canadian, IB, and IPC curricular mapping.',
        'Standardized Assessments: Pearson ELL digital assessments, adaptive level tests, and CEFR benchmark testing.',
        'Academic Advisory & Teacher Training: Turnkey curriculum consulting, library curation, and educator workshops.',
      ],
      subsiteUrl: 'educational-sourcing.html',
      divisionValue: 'Educational Sourcing',
    },
    logistics: {
      badge: 'S2 GLOBAL • LOGISTICS & CUSTOMS',
      title: 'Global Logistics & Customs',
      entity: 'S2 Global Logistics Co., Ltd.',
      desc: 'End-to-end international freight forwarding, GDCE customs clearance, multimodal transport, and domestic distribution networks connecting Cambodia with global trade routes.',
      services: [
        'Ocean Freight Management: Full Container Load (FCL) and Less than Container Load (LCL) consolidation.',
        'Air Cargo Express: Time-critical shipping corridors for high-priority documents and materials.',
        'GDCE Customs Clearance: Licensed port clearance at Sihanoukville Port (PAS), Phnom Penh Port (PPAP), and airports.',
        'Tariff & Duty Advisory: HS code classification, duty exemptions, and regulatory compliance advisory.',
        'Cross-Border Multimodal Freight: Inter-ASEAN road freight linking Vietnam, Thailand, and Cambodia.',
        'Bonded Warehousing & Domestic Trucking: Nationwide fleet distribution network across all 25 provinces.',
      ],
      divisionValue: 'Global Logistics & Customs',
    },
    customs: {
      badge: 'S2 GLOBAL • LOGISTICS & CUSTOMS',
      title: 'Global Logistics & Customs',
      entity: 'S2 Global Logistics Co., Ltd.',
      desc: 'End-to-end international freight forwarding, GDCE customs clearance, multimodal transport, and domestic distribution networks connecting Cambodia with global trade routes.',
      services: [
        'Ocean Freight Management: Full Container Load (FCL) and Less than Container Load (LCL) consolidation.',
        'Air Cargo Express: Time-critical shipping corridors for high-priority documents and materials.',
        'GDCE Customs Clearance: Licensed port clearance at Sihanoukville Port (PAS), Phnom Penh Port (PPAP), and airports.',
        'Tariff & Duty Advisory: HS code classification, duty exemptions, and regulatory compliance advisory.',
        'Cross-Border Multimodal Freight: Inter-ASEAN road freight linking Vietnam, Thailand, and Cambodia.',
        'Bonded Warehousing & Domestic Trucking: Nationwide fleet distribution network across all 25 provinces.',
      ],
      divisionValue: 'Global Logistics & Customs',
    },
    mobility: {
      badge: 'AKPHIWATT RENTAL • CAR RENTAL',
      title: 'Car Rental',
      entity: 'Akphiwatt Rental Solutions Co., Ltd.',
      desc: 'Dependable corporate and private car rental solutions, diplomatic VIP transport, and institutional bus fleet leasing.',
      services: [
        'Corporate Fleet Leasing: Flexible long-term vehicle contracts reducing capital expenditure.',
        'Private & Executive Car Rental: Daily, weekly, and monthly vehicle rentals.',
        'VIP & Diplomatic Transport: Premium SUVs and sedans with trained multilingual chauffeurs.',
        'Institutional Transportation: Safe, managed school bus services and staff commuting shuttles.',
        'Proactive Fleet Maintenance: 24/7 roadside assistance, regular servicing, and comprehensive insurance.',
      ],
      divisionValue: 'Car Rental',
    },
    tax: {
      badge: 'ANUKWAT TAX AGENT • TAX SOLUTIONS',
      title: 'Tax Solutions',
      entity: 'Anukwat Tax Agent Co., Ltd.',
      desc: 'Licensed commercial tax agency accredited by the General Department of Taxation (GDT) providing complete corporate tax solutions and advisory.',
      services: [
        'Corporate Tax E-Filing: Monthly tax returns (Salary Tax, WHT, VAT) and Annual Tax on Income (TOI).',
        'Official GDT Representation: Legal defense and direct representation during official GDT tax audits.',
        'Strategic Tax Advisory: Corporate structuring, cross-border withholding tax mitigation, and transfer pricing.',
        'Regulatory Compliance Reviews: Comprehensive commercial tax health checks to eliminate penalty risks.',
        'Commercial Tax Registration: Enterprise incorporation, patent tax certification, and VAT registration.',
      ],
      divisionValue: 'Tax Solutions',
    },
    visa: {
      badge: 'S4S • VISA, TRANSLATIONS & TOUR OPERATOR',
      title: 'Visa, Translations & Tour Operator',
      entity: 'S4S Visa & Translation Services Division',
      desc: 'Specialized support for expatriate visas, work permits, certified legal translations, and corporate tour/travel management in Cambodia.',
      services: [
        'Expatriate Visas: Corporate Business Visas (E-Class), long-term visa extensions (EB, EG, ER).',
        'Ministry of Labor (MLVT) Quotas: Annual foreign workforce quota applications and employment books.',
        'Foreign Work Permits: End-to-end processing and annual renewals for international staff.',
        'Certified Legal Translations: Sworn translations in Khmer, English, Chinese, and French.',
        'Embassy Legalization & Apostille: Document authentication, notary support, and consular certification.',
        'Corporate Tour Operator: Educational study tours, corporate executive delegations, and travel coordination.',
      ],
      divisionValue: 'Visa, Translations & Tour Operator',
    },
    tours: {
      badge: 'S4S • VISA, TRANSLATIONS & TOUR OPERATOR',
      title: 'Visa, Translations & Tour Operator',
      entity: 'S4S Visa & Translation Services Division',
      desc: 'Specialized support for expatriate visas, work permits, certified legal translations, and corporate tour/travel management in Cambodia.',
      services: [
        'Expatriate Visas: Corporate Business Visas (E-Class), long-term visa extensions (EB, EG, ER).',
        'Ministry of Labor (MLVT) Quotas: Annual foreign workforce quota applications and employment books.',
        'Foreign Work Permits: End-to-end processing and annual renewals for international staff.',
        'Certified Legal Translations: Sworn translations in Khmer, English, Chinese, and French.',
        'Embassy Legalization & Apostille: Document authentication, notary support, and consular certification.',
        'Corporate Tour Operator: Educational study tours, corporate executive delegations, and travel coordination.',
      ],
      divisionValue: 'Visa, Translations & Tour Operator',
    },
  };

  // DOM Elements
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const groupNav = document.getElementById('groupNav');
  const toast = document.getElementById('toastNotice');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const unitDialog = document.getElementById('unitDialog');

  // 0. Multi-Page Active Nav Link Sync
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else if (href && !href.startsWith('#')) {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  // 1. Mobile Menu Toggle
  if (mobileToggle && groupNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      groupNav.classList.toggle('mobile-active');
    });

    // Close menu on click of any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        groupNav.classList.remove('mobile-active');
      });
    });
  }

  // 2. Portfolio Filtering (for companies.html)
  const portfolioFilterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  portfolioFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      portfolioFilterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      portfolioCards.forEach(card => {
        const category = card.dataset.unitCategory;
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. Unit Details Modal Dialog
  const dialogBadge = document.getElementById('dialogBadge');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogEntity = document.getElementById('dialogEntity');
  const dialogBody = document.getElementById('dialogBody');
  const dialogInquireBtn = document.getElementById('dialogInquireBtn');
  const dialogCloseBtn = document.getElementById('dialogCloseBtn');
  const dialogCloseFooterBtn = document.getElementById('dialogCloseFooterBtn');

  function openUnitModal(unitKey) {
    const data = unitDetailsData[unitKey];
    if (!data || !unitDialog) return;

    dialogBadge.textContent = data.badge;
    dialogTitle.textContent = data.title;
    dialogEntity.textContent = data.entity;

    let bodyHtml = `<p>${data.desc}</p><h5>Core Capabilities &amp; Services:</h5><ul>`;
    data.services.forEach(s => {
      bodyHtml += `<li>${s}</li>`;
    });
    bodyHtml += `</ul>`;

    if (data.subsiteUrl) {
      bodyHtml += `
        <div style="margin-top: 18px; padding: 14px; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px;">
          <strong style="color: #b45309; display: block; margin-bottom: 4px;">Dedicated Sub-Website Available</strong>
          <p style="font-size: 0.88rem; color: #1e293b; margin-bottom: 10px;">Explore over 1,000+ textbooks, reading series, Cambridge/Pearson assessment tools, and publisher catalogs on the dedicated educational portal.</p>
          <a href="${data.subsiteUrl}" class="btn-gold" style="font-size: 0.85rem; padding: 8px 18px;">
            <span>Launch Educational Sourcing Sub-Site ↗</span>
          </a>
        </div>
      `;
    }

    dialogBody.innerHTML = bodyHtml;

    if (dialogInquireBtn) {
      dialogInquireBtn.onclick = (e) => {
        e.preventDefault();
        closeUnitModal();
        prefillContactDivision(data.divisionValue);
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      };
    }

    if (typeof unitDialog.showModal === 'function') {
      unitDialog.showModal();
    } else {
      unitDialog.setAttribute('open', '');
    }
  }

  function closeUnitModal() {
    if (!unitDialog) return;
    if (typeof unitDialog.close === 'function') {
      unitDialog.close();
    } else {
      unitDialog.removeAttribute('open');
    }
  }

  // Bind click & keyboard activation on "Details" buttons and division cards
  document.querySelectorAll('.view-unit-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target.closest('a') && !e.target.closest('.view-unit-modal-btn')) return;
      // Allow clicking inside cards, but if user specifically clicked a link to subsite, let link work
      if (e.target.closest('.portfolio-subsite-tag') || (e.target.tagName === 'A' && e.target.getAttribute('href')?.endsWith('.html'))) {
        return;
      }
      const unitId = btn.dataset.unitId;
      if (unitId) openUnitModal(unitId);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('.portfolio-subsite-tag') || (e.target.tagName === 'A' && e.target.getAttribute('href')?.endsWith('.html'))) {
          return;
        }
        e.preventDefault();
        const unitId = btn.dataset.unitId;
        if (unitId) openUnitModal(unitId);
      }
    });
  });

  // Handle direct hash navigation (e.g. #unit-tax or #unit-logistics)
  if (window.location.hash) {
    const targetElement = document.querySelector(window.location.hash);
    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetElement.classList.add('card-highlight');
        setTimeout(() => targetElement.classList.remove('card-highlight'), 2600);
      }, 350);
    }
  }

  if (dialogCloseBtn) dialogCloseBtn.addEventListener('click', closeUnitModal);
  if (dialogCloseFooterBtn) dialogCloseFooterBtn.addEventListener('click', closeUnitModal);

  // Close on backdrop click
  if (unitDialog) {
    unitDialog.addEventListener('click', (e) => {
      const rect = unitDialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        closeUnitModal();
      }
    });
  }

  // 5. Pre-fill Contact Division Handlers
  function prefillContactDivision(divisionName) {
    const select = document.getElementById('businessDivision');
    if (!select) return;
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value.toLowerCase().includes(divisionName.toLowerCase())) {
        select.selectedIndex = i;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        break;
      }
    }
    const messageField = document.getElementById('contactMessage');
    if (messageField && !messageField.value) {
      messageField.placeholder = `Please describe your requirements for ${divisionName}...`;
    }
  }

  document.querySelectorAll('.prefill-inquiry').forEach(btn => {
    btn.addEventListener('click', () => {
      const division = btn.dataset.division;
      if (division) {
        prefillContactDivision(division);
      }
    });
  });

  // Check URL parameters for ?division=
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const divisionParam = urlParams.get('division');
    if (divisionParam) {
      prefillContactDivision(divisionParam);
    }
  } catch (err) {
    console.debug('URL search params unavailable', err);
  }

  // 6. Contact Form Handling
  const contactForm = document.getElementById('groupContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic client validation
      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const phone = document.getElementById('contactPhone');
      const division = document.getElementById('businessDivision');
      const message = document.getElementById('contactMessage');

      if (!name.value.trim() || !email.value.trim() || !phone.value.trim() || !division.value || !message.value.trim()) {
        showToast('Please complete all required fields (*)');
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHtml = submitBtn.innerHTML;

      submitBtn.innerHTML = 'Submitting to HQ...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = 'Inquiry Received ✔';
        submitBtn.style.background = '#10b981';

        showToast('Thank you! Your corporate inquiry has been submitted to S4S Supply Chain Management HQ.');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalHtml;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 4000);
      }, 900);
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 4500);
  }

  // 7. Back to Top Button
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 420) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
