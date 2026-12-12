import { categories, products, applications, faqs, resources, pipelineStages, automationChannels } from "./data/catalog.js";
import { crm } from "./services/mockCrm.js";
import { assistantReply, recommendProduct } from "./services/assistant.js";
import { integrations } from "./integrations/adapters.js";
import { cms } from "./admin/cms.js";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const header = $("[data-header]");
const menuButton = $("[data-menu-button]");
const siteNav = $("[data-site-nav]");
const categoryTabs = $("[data-category-tabs]");
const productList = $("[data-product-list]");
const productImage = $("[data-product-image]");
const productCategory = $("[data-product-category]");
const productTitle = $("[data-product-title]");
const productDescription = $("[data-product-description]");
const productTags = $("[data-product-tags]");
const productQuoteBtn = $("[data-product-quote-btn]");
const openDetailBtn = $("[data-open-product-detail]");
const viewMoreBtn = $("[data-view-more-products]");
const applicationList = $("[data-application-list]");
const applicationBg = $("[data-application-bg]");
const resourceList = $("[data-resource-list]");
const faqList = $("[data-faq-list]");
const leadForm = $("[data-lead-form]");
const formResult = $("[data-form-result]");
const finderModal = $("[data-finder-modal]");
const finderQuestion = $("[data-finder-question]");
const finderSteps = $("[data-finder-steps]");
const finderOptions = $("[data-finder-options]");
const finderOutput = $("[data-finder-output]");
const chatModal = $("[data-chat-modal]");
const chatLog = $("[data-chat-log]");
const chatForm = $("[data-chat-form]");
const dashboardContent = $("[data-dashboard-content]");
const fullMenuOverlay = $("[data-fullmenu-overlay]");
const fullMenuClose = $("[data-fullmenu-close]");
const brochureModal = $("[data-brochure-modal]");
const productDetailModal = $("[data-product-detail-modal]");

const finderState = {};
let finderIndex = 0;
let activeCategory = "All";
let filteredProducts = [...products];
let showAllProducts = false;
let selectedProduct = products[0];

const finderFlow = [
  {
    key: "application",
    label: "01 Application",
    question: "What is your application requirement?",
    options: ["Water Treatment", "Air & Gas Purification", "Industrial Filtration", "Pumps & Pressure Systems", "Gold Recovery", "Food & Beverage", "Chemical Process"]
  },
  {
    key: "category",
    label: "02 Category",
    question: "Which product category are you interested in?",
    options: ["Activated Carbon", "Filtration Media", "Water Treatment Components", "Pumps & Accessories", "Industrial Filtration & Accessories", "Air & Gas Purification Solution"]
  },
  {
    key: "quantity",
    label: "03 Quantity",
    question: "What quantity do you require?",
    options: ["Sample / Trial", "Less than 1 MT", "1-5 MT", "5-25 MT", "Bulk / Container Load"]
  },
  {
    key: "location",
    label: "04 Delivery",
    question: "Where should we deliver?",
    options: ["North India", "South India", "West India", "East India", "Outside India (Export)"]
  },
  {
    key: "timeline",
    label: "05 Timeline",
    question: "How soon do you need supply?",
    options: ["Immediate", "This Week", "15-30 Days", "Planning Stage", "Need Technical Support"]
  }
];

function initHeader() {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
}

function initHeroSlider() {
  const slider = $("[data-hero-slider]");
  if (!slider) return;

  const slides = $$(".hero-slide", slider);
  const prevBtn = $("[data-slider-prev]", slider);
  const nextBtn = $("[data-slider-next]", slider);
  const dotsContainer = $("[data-slider-dots]", slider);
  let currentIndex = 0;
  let timer = null;

  if (slides.length <= 1) return;

  dotsContainer.innerHTML = slides.map((_, i) => `
    <button class="slider-dot ${i === 0 ? "active" : ""}" type="button" data-dot-index="${i}" aria-label="Go to slide ${i + 1}"></button>
  `).join("");

  const dots = $$(".slider-dot", dotsContainer);

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentIndex));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
  }

  function startAutoSlide() {
    stopAutoSlide();
    timer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  function stopAutoSlide() {
    if (timer) clearInterval(timer);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.dotIndex));
      startAutoSlide();
    });
  });

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();
}

function initFullMenu() {
  if (!menuButton || !fullMenuOverlay) return;

  function openMenu() {
    fullMenuOverlay.classList.add("open");
    fullMenuOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    fullMenuOverlay.classList.remove("open");
    fullMenuOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  menuButton.addEventListener("click", openMenu);

  if (fullMenuClose) {
    fullMenuClose.addEventListener("click", closeMenu);
  }

  $$("[data-fullmenu-item]", fullMenuOverlay).forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

function initBrochureModal() {
  if (!brochureModal) return;
  $$("[data-brochure-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (fullMenuOverlay) {
        fullMenuOverlay.classList.remove("open");
        document.body.style.overflow = "";
      }
      brochureModal.showModal();
    });
  });

  const closeBtn = $("[data-brochure-close]", brochureModal);
  if (closeBtn) {
    closeBtn.addEventListener("click", () => brochureModal.close());
  }
}

function initProductDetailModal() {
  if (!productDetailModal) return;

  $$("[data-close-product-detail]", productDetailModal).forEach((btn) => {
    btn.addEventListener("click", () => productDetailModal.close());
  });

  if (openDetailBtn) {
    openDetailBtn.addEventListener("click", () => openProductDetail(selectedProduct));
  }
}

function openProductDetail(product) {
  if (!productDetailModal || !product) return;

  const detailCategory = $("[data-detail-category]", productDetailModal);
  const detailTitle = $("[data-detail-title]", productDetailModal);
  const detailDescription = $("[data-detail-description]", productDetailModal);
  const detailImage = $("[data-detail-image]", productDetailModal);
  const detailTags = $("[data-detail-tags]", productDetailModal);
  const detailApplications = $("[data-detail-applications]", productDetailModal);
  const detailFeatures = $("[data-detail-features]", productDetailModal);
  const detailQuoteBtn = $("[data-detail-quote-btn]", productDetailModal);
  const specCat = $("[data-spec-cat]", productDetailModal);
  const specPackaging = $("[data-spec-packaging]", productDetailModal);
  const infoCol = $(".detail-info-col", productDetailModal);

  if (detailCategory) detailCategory.textContent = product.category;
  if (specCat) specCat.textContent = product.category;

  const reqQuantityIds = [
    "ro-membranes", "pressure-vessels", "cartridge-filter-and-housing",
    "frp-vessels", "water-filtration-system", "ro-high-pressure-pumps",
    "dewatering-pumps", "multistage-pumps", "booster-pumps",
    "bag-filters", "housing-filters", "pp-filter-cartridges"
  ];
  const isRequiredQtyProduct = reqQuantityIds.includes(product.id) ||
    /ro membrane|pressure vessel|cartridge filter|frp vessel|water filtration system|ro high pressure pump|dewatering pump|multistage pump|booster pump|bag filter|housing filter|pp filter cartridge/i.test(product.name);

  const reqItemsIds = [
    "activated-carbon-tanks", "dosing-system", "gas-phase-activated-carbon",
    "odor-control-systems", "voc-removal-carbon", "air-filtration-systems"
  ];
  const isRequiredItemsProduct = reqItemsIds.includes(product.id) ||
    /activated carbon tank|dosing system|gas phase activated carbon|odor control system|voc removal carbon|air filtration system/i.test(product.name);

  if (specPackaging) {
    if (product.packaging) {
      specPackaging.textContent = product.packaging;
    } else if (isRequiredItemsProduct) {
      specPackaging.textContent = "Required items";
    } else if (isRequiredQtyProduct) {
      specPackaging.textContent = "Required Quantity";
    } else {
      specPackaging.textContent = "25kg bags / 500kg Jumbo Bags";
    }
  }

  const displayTitle = product.subtitle
    ? `${product.name} — ${product.subtitle}`
    : product.name;
  if (detailTitle) detailTitle.textContent = displayTitle;

  if (detailDescription) detailDescription.textContent = product.description;
  if (detailImage) detailImage.style.backgroundImage = `url("${product.image}")`;

  if (detailTags) {
    detailTags.innerHTML = product.tags.map((tag) => `<span class="pill">${tag}</span>`).join("");
  }

  // Key Advantages / Features
  if (detailFeatures) {
    const list = product.advantages || [
      "High surface area and superior adsorption capacity",
      "Excellent mechanical hardness and low dust generation",
      "Optimized pore distribution for rapid target contaminant removal",
      "Compliant with municipal water and industrial treatment standards"
    ];
    detailFeatures.innerHTML = list.map((item) => `<li>${item}</li>`).join("");
  }

  // Applications
  if (detailApplications) {
    if (product.applicationsDetail) {
      detailApplications.innerHTML = product.applicationsDetail.map((app) => `
        <div class="app-detail-card">
          <strong>${app.title}</strong>
          <p>${app.desc}</p>
        </div>
      `).join("");
    } else {
      const apps = [
        `${product.category} Systems`,
        "Industrial Water Treatment",
        "Process Stream Clarification",
        "Commercial Plant Supply"
      ];
      detailApplications.innerHTML = apps.map((app) => `<span class="app-tag-pill">${app}</span>`).join("");
    }
  }

  // Inject Rich Specifications Table & Article
  let extraContainer = $(".extra-detail-content", productDetailModal);
  if (!extraContainer) {
    extraContainer = document.createElement("div");
    extraContainer.className = "extra-detail-content";
    if (infoCol) {
      const quoteBox = $(".detail-quote-box", infoCol);
      if (quoteBox) {
        infoCol.insertBefore(extraContainer, quoteBox);
      } else {
        infoCol.append(extraContainer);
      }
    }
  }

  if (product.id === "granular-activated-carbon" && product.gSeriesSpecs) {
    extraContainer.innerHTML = `
      <div class="detail-section-box">
        <h3>Technical Specifications — G-Series Granular Activated Carbon</h3>
        <p class="muted text-sm">Combined published reference specifications for G-series GAC (G-500, G-600, G-700, G-800, G-900, and G-1000).</p>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>G-500</th>
                <th>G-600</th>
                <th>G-700</th>
                <th>G-800</th>
                <th>G-900</th>
                <th>G-1000</th>
              </tr>
            </thead>
            <tbody>
              ${product.gSeriesSpecs.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.g500}</td>
                  <td>${row.g600}</td>
                  <td>${row.g700}</td>
                  <td>${row.g800}</td>
                  <td>${row.g900}</td>
                  <td>${row.g1000}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Understanding Key Properties</h3>
        <div class="properties-grid">
          <div class="prop-card"><strong>Iodine Adsorption (mg/g)</strong><p>Primary indicator of microporosity & adsorption capacity for small molecules. Progression: G-500 → G-600 → G-700 → G-800 → G-900 → G-1000.</p></div>
          <div class="prop-card"><strong>CTC Adsorption (%)</strong><p>Carbon Tetrachloride Adsorption indicating vapor-phase capacity & internal pore development.</p></div>
          <div class="prop-card"><strong>Surface Area (m²/g)</strong><p>Enormous internal surface available per gram (~600 to 1000+ m²/g) for target contaminant trapping.</p></div>
          <div class="prop-card"><strong>Hardness (% Min.)</strong><p>Mechanical resistance to abrasion & breakage during pressure filtration and backwashing.</p></div>
          <div class="prop-card"><strong>Bulk Density (g/cc)</strong><p>Key parameter for calculating filter vessel loading, bed depth, and replacement quantities.</p></div>
          <div class="prop-card"><strong>Moisture & Ash (% Max.)</strong><p>Lower values ensure high active carbon content per unit mass and prevent water chemistry alteration.</p></div>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Available Particle Sizes</h3>
        <div class="mesh-pills">
          ${product.meshSizes.map((m) => `<span class="mesh-pill">${m}</span>`).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Why Choose the Right GAC Grade?</h3>
        <div class="grades-grid">
          ${product.gradeBreakdown.map((g) => `
            <div class="grade-card">
              <strong>${g.grade}</strong>
              <p>${g.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-disclaimer-box">
        <p><strong>Technical Note:</strong> ${product.disclaimer}</p>
      </div>
    `;
  } else if (product.id === "coconut-shell-activated-carbon" && product.technicalParams) {
    extraContainer.innerHTML = `
      <div class="detail-section-box">
        <h3>Why Coconut Shell Activated Carbon?</h3>
        <div class="properties-grid">
          ${product.whyCoconutShell.map((item) => `
            <div class="prop-card">
              <strong>${item.title}</strong>
              <p>${item.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Typical Technical Parameters</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Typical Range / Specification</th>
              </tr>
            </thead>
            <tbody>
              ${product.technicalParams.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.value}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Coconut Shell vs. Other Activated Carbon Types</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Coconut Shell</th>
                <th>Coal-Based</th>
                <th>Wood-Based</th>
              </tr>
            </thead>
            <tbody>
              ${product.comparativeMatrix.map((row) => `
                <tr>
                  <td><strong>${row.char}</strong></td>
                  <td><strong class="text-success">${row.coconut}</strong></td>
                  <td>${row.coal}</td>
                  <td>${row.wood}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Available Product Grades</h3>
        <div class="grades-grid">
          ${product.coconutGrades.map((g) => `
            <div class="grade-card">
              <strong>${g.grade}</strong>
              <p>${g.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-disclaimer-box">
        <p><strong>Recommended Position:</strong> ${product.positioningNote}</p>
        <p class="margin-top-xs"><em>${product.disclaimer}</em></p>
      </div>
    `;
  } else if (product.id === "coal-based-activated-carbon" && product.technicalParams) {
    extraContainer.innerHTML = `
      <div class="detail-section-box">
        <h3>Advantages of Coal-Based Activated Carbon</h3>
        <div class="properties-grid">
          ${product.whyCoalBased.map((item) => `
            <div class="prop-card">
              <strong>${item.title}</strong>
              <p>${item.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Typical Technical Parameters</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Typical Range / Specification</th>
              </tr>
            </thead>
            <tbody>
              ${product.technicalParams.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.value}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Recommended Applications</h3>
        <div class="application-tags-grid">
          ${product.recommendedUses.map((use) => `<span class="app-tag-pill">${use}</span>`).join("")}
        </div>
      </div>

      <div class="detail-disclaimer-box">
        <p><strong>Positioning:</strong> ${product.positioningNote}</p>
        <p class="margin-top-xs"><em>${product.disclaimer}</em></p>
      </div>
    `;
  } else if (product.id === "powdered-activated-carbon" && product.technicalParams) {
    extraContainer.innerHTML = `
      <div class="detail-section-box">
        <h3>How PAC Works & Typical Treatment Sequence</h3>
        <div class="treatment-flow-grid">
          ${product.treatmentSequence.map((step) => `
            <div class="flow-step-card">
              <span>${step}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>PAC vs. Granular Activated Carbon (GAC)</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Powdered Activated Carbon (PAC)</th>
                <th>Granular Activated Carbon (GAC)</th>
              </tr>
            </thead>
            <tbody>
              ${product.pacVsGacMatrix.map((row) => `
                <tr>
                  <td><strong>${row.char}</strong></td>
                  <td><strong class="text-success">${row.pac}</strong></td>
                  <td>${row.gac}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Typical Technical Parameters</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Typical Range / Specification</th>
              </tr>
            </thead>
            <tbody>
              ${product.technicalParams.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.value}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Recommended Applications</h3>
        <div class="application-tags-grid">
          ${product.recommendedUses.map((use) => `<span class="app-tag-pill">${use}</span>`).join("")}
        </div>
      </div>

      <div class="detail-disclaimer-box">
        <p><strong>Positioning:</strong> ${product.positioningNote}</p>
        <p class="margin-top-xs"><em>${product.disclaimer}</em></p>
      </div>
    `;
  } else if (product.id === "impregnated-activated-carbon" && product.gSeriesSpecs) {
    extraContainer.innerHTML = `
      <div class="detail-section-box">
        <h3>How Impregnated Activated Carbon Works</h3>
        <div class="properties-grid">
          ${product.mechanismSteps.map((step) => `
            <div class="prop-card">
              <strong>${step.title}</strong>
              <p>${step.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Technical Specifications — G-Series Base Carbon</h3>
        <p class="muted text-sm">Reference specifications for G-series base carbon matrix (G-500 through G-1000).</p>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>G-500</th>
                <th>G-600</th>
                <th>G-700</th>
                <th>G-800</th>
                <th>G-900</th>
                <th>G-1000</th>
              </tr>
            </thead>
            <tbody>
              ${product.gSeriesSpecs.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.g500}</td>
                  <td>${row.g600}</td>
                  <td>${row.g700}</td>
                  <td>${row.g800}</td>
                  <td>${row.g900}</td>
                  <td>${row.g1000}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Impregnation Chemistry Options</h3>
        <div class="mesh-pills">
          ${product.impregnants.map((imp) => `<span class="mesh-pill">${imp}</span>`).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Available Particle Sizes & Forms</h3>
        <div class="mesh-pills">
          ${product.meshSizes.map((m) => `<span class="mesh-pill">${m}</span>`).join("")}
        </div>
      </div>

      <div class="detail-section-box">
        <h3>Typical Industries Served</h3>
        <div class="application-tags-grid">
          ${product.targetIndustries.map((ind) => `<span class="app-tag-pill">${ind}</span>`).join("")}
        </div>
      </div>

      <div class="detail-disclaimer-box">
        <p><strong>Positioning:</strong> ${product.positioningNote}</p>
        <p class="margin-top-xs"><em>${product.disclaimer}</em></p>
      </div>
    `;
  } else if (product.technicalParams) {
    let extraHTML = "";

    if (product.id === "anthracite" && product.multimediaConfiguration) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Typical Multimedia Filter Configuration</h3>
          <div class="treatment-flow-grid">
            ${product.multimediaConfiguration.map((layer) => `<div class="flow-step-card"><span>${layer}</span></div>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.treatmentSequence) {
      const seqTitle = product.id === "ro-membranes"
        ? "RO System Pre-Treatment Sequence"
        : product.id === "water-filtration-system"
        ? "Typical Integrated Treatment Process Train"
        : "Treatment Process Sequence";
      extraHTML += `
        <div class="detail-section-box">
          <h3>${seqTitle}</h3>
          <div class="treatment-flow-grid">
            ${product.treatmentSequence.map((step) => `<div class="flow-step-card"><span>${step}</span></div>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.roTrain) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Turnkey RO System Sub-System Train</h3>
          <div class="treatment-flow-grid">
            ${product.roTrain.map((step) => `<div class="flow-step-card"><span>${step}</span></div>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.cartridgeTypes) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Available Filter Cartridge Types</h3>
          <div class="mesh-pills">
            ${product.cartridgeTypes.map((type) => `<span class="mesh-pill">${type}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.bagMaterials) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Available Filter Bag Materials</h3>
          <div class="mesh-pills">
            ${product.bagMaterials.map((mat) => `<span class="mesh-pill">${mat}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.ppTypes) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>PP Cartridge Construction Types</h3>
          <div class="properties-grid">
            ${product.ppTypes.map((t) => `<div class="prop-card"><strong>${t.name}</strong><p>${t.desc}</p></div>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.waterParametersTested) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Engineered to Your Raw Water Quality Parameters</h3>
          <div class="application-tags-grid">
            ${product.waterParametersTested.map((param) => `<span class="app-tag-pill">${param}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.targetContaminants) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Target Contaminants Removed</h3>
          <div class="application-tags-grid">
            ${product.targetContaminants.map((contam) => `<span class="app-tag-pill">${contam}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.id === "manganese-sand" && product.operatingFactors) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Important Operating Factors</h3>
          <div class="properties-grid">
            ${product.operatingFactors.map((fact) => `<div class="prop-card"><strong>Parameter</strong><p>${fact}</p></div>`).join("")}
          </div>
        </div>
      `;
    }

    extraHTML += `
      <div class="detail-section-box">
        <h3>Typical Technical Specifications</h3>
        <div class="table-responsive">
          <table class="gac-spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Typical Specification</th>
              </tr>
            </thead>
            <tbody>
              ${product.technicalParams.map((row) => `
                <tr>
                  <td><strong>${row.property}</strong></td>
                  <td>${row.value}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    if (product.meshSizes) {
      extraHTML += `
        <div class="detail-section-box">
          <h3>Available Particle Sizes & Grading</h3>
          <div class="mesh-pills">
            ${product.meshSizes.map((m) => `<span class="mesh-pill">${m}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (product.positioningNote) {
      extraHTML += `
        <div class="detail-disclaimer-box">
          <p><strong>Positioning:</strong> ${product.positioningNote}</p>
          ${product.disclaimer ? `<p class="margin-top-xs"><em>${product.disclaimer}</em></p>` : ""}
        </div>
      `;
    }

    extraContainer.innerHTML = extraHTML;
  } else {
    extraContainer.innerHTML = "";
  }

  if (detailQuoteBtn) {
    detailQuoteBtn.textContent = `Request Quote for ${product.name}`;
    detailQuoteBtn.onclick = () => {
      productDetailModal.close();
      const productInput = $('input[name="product"]', leadForm);
      if (productInput) productInput.value = product.name;
    };
  }

  productDetailModal.showModal();
}

function renderCategoryTabs() {
  if (!categoryTabs) return;

  const tabItems = [
    { id: "All", name: "All Products", count: products.length },
    ...categories.map((cat) => ({
      id: cat.name,
      name: cat.name,
      count: products.filter((p) => p.category === cat.name).length
    }))
  ];

  categoryTabs.innerHTML = tabItems.map((tab) => `
    <button class="category-tab ${activeCategory === tab.id ? "active" : ""}" type="button" data-category="${tab.id}">
      <span>${tab.name}</span>
      <small>${tab.count}</small>
    </button>
  `).join("");

  $$(".category-tab", categoryTabs).forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      showAllProducts = false;
      renderCategoryTabs();
      renderProducts();
    });
  });
}

function renderProducts() {
  filteredProducts = activeCategory === "All"
    ? [...products]
    : products.filter((p) => p.category === activeCategory);

  if (filteredProducts.length === 0) {
    productList.innerHTML = `<p class="muted">No products found in this category.</p>`;
    return;
  }

  const displayList = showAllProducts
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  productList.innerHTML = displayList.map((product, index) => {
    return `
      <article class="product-card ${index === 0 ? "active" : ""}" data-display-index="${index}" tabindex="0">
        <div class="product-card-image" style="background-image: linear-gradient(rgba(8,47,111,.08), rgba(8,47,111,.18)), url('${product.image}')"></div>
        <div class="product-card-body">
          <span class="product-category-tag">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="product-card-desc">${product.description}</p>
          <div class="tag-row">${product.tags.slice(0, 3).map((tag) => `<span>${tag}</span>`).join("")}</div>
          <button class="product-card-btn" type="button" data-open-detail-index="${index}">Know More →</button>
        </div>
      </article>
    `;
  }).join("");

  $$(".product-card", productList).forEach((card) => {
    const idx = Number(card.dataset.displayIndex);
    const item = displayList[idx];
    card.addEventListener("mouseenter", () => selectProduct(item, card));
    card.addEventListener("focus", () => selectProduct(item, card));
    card.addEventListener("click", (e) => {
      selectProduct(item, card);
      if (e.target.closest("[data-open-detail-index]")) {
        openProductDetail(item);
      }
    });
    card.addEventListener("dblclick", () => openProductDetail(item));
  });

  if (viewMoreBtn) {
    if (filteredProducts.length <= 6) {
      viewMoreBtn.style.display = "none";
    } else {
      viewMoreBtn.style.display = "inline-flex";
      viewMoreBtn.textContent = showAllProducts
        ? `Show Fewer Products (6 Only)`
        : `View More Products (${filteredProducts.length} Total)`;
    }
  }

  selectProduct(displayList[0]);
}

function selectProduct(product, activeCardEl) {
  if (!product) return;
  selectedProduct = product;

  if (activeCardEl) {
    $$(".product-card", productList).forEach((card) => card.classList.remove("active"));
    activeCardEl.classList.add("active");
  }

  productImage.style.backgroundImage = `linear-gradient(rgba(12,21,21,.05), rgba(12,21,21,.28)), url("${product.image}")`;
  if (productCategory) productCategory.textContent = product.category;
  productTitle.textContent = product.name;
  productDescription.textContent = product.description;
  productTags.innerHTML = product.tags.map((tag) => `<span>${tag}</span>`).join("");

  if (productQuoteBtn) {
    productQuoteBtn.textContent = `Request Quote for ${product.name}`;
    productQuoteBtn.onclick = () => {
      const productInput = $('input[name="product"]', leadForm);
      if (productInput) productInput.value = product.name;
    };
  }
}

function initViewMore() {
  if (!viewMoreBtn) return;
  viewMoreBtn.addEventListener("click", () => {
    window.location.hash = "#products";
    showAllProducts = true;
    renderProducts();
    const productsSection = $("#products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

function initPageRouting() {
  const sections = ["home", "about", "products", "applications", "quote", "automation", "faq", "ai-tools", "resources", "admin"];

  // Add top page breadcrumb bar if missing
  let breadcrumbBar = $(".page-breadcrumb-bar");
  if (!breadcrumbBar) {
    breadcrumbBar = document.createElement("div");
    breadcrumbBar.className = "page-breadcrumb-bar";
    breadcrumbBar.innerHTML = `
      <div class="breadcrumb-container">
        <a class="button outline page-back-link" href="#home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span>← Back to Full Home Screen</span>
        </a>
        <span class="breadcrumb-title" data-page-title>Standalone Page View</span>
      </div>
    `;
    const main = $("#main");
    if (main) main.insertBefore(breadcrumbBar, main.firstChild);
  }

  const pageTitleEl = $("[data-page-title]", breadcrumbBar);

  function applyRouting() {
    const rawHash = window.location.hash.replace("#", "");
    const hash = rawHash || "home";

    if (hash === "home" || hash === "") {
      document.body.removeAttribute("data-page-mode");
      if (breadcrumbBar) breadcrumbBar.style.display = "none";
      sections.forEach((id) => {
        const sec = $(`#${id}`);
        if (sec) sec.style.display = "";
      });
      showAllProducts = false;
      renderProducts();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetMap = {
      "products": { id: "products", title: "Product Catalogue & Specifications Page" },
      "quote": { id: "quote", title: "Quotation & Specification Request Page", showExtra: ["automation", "faq"] },
      "admin": { id: "admin", title: "Sales & Marketing Command Center", showExtra: ["automation", "faq"] },
      "ai-tools": { id: "ai-tools", title: "AI Product Finder & Sales Assistant" },
      "resources": { id: "resources", title: "Downloads, Technical TDS & FAQs" },
      "about": { id: "about", title: "About Dynamic Carbon Private Limited" },
      "applications": { id: "applications", title: "Solutions by Industry & Application" }
    };

    const target = targetMap[hash];
    if (target) {
      document.body.setAttribute("data-page-mode", "standalone");
      if (breadcrumbBar) {
        breadcrumbBar.style.display = "block";
        if (pageTitleEl) pageTitleEl.textContent = target.title;
      }

      const extraShow = target.showExtra || [];

      sections.forEach((id) => {
        const sec = $(`#${id}`);
        if (sec) {
          const shouldShow = (id === target.id) || extraShow.includes(id);
          sec.style.display = shouldShow ? "block" : "none";
        }
      });

      if (target.id === "products") {
        showAllProducts = true;
        renderProducts();
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  window.addEventListener("hashchange", applyRouting);
  applyRouting();
}

const solutionModal = $("[data-solution-detail-modal]");
const solutionModalBody = $("[data-solution-detail-body]", solutionModal);
const closeSolutionBtns = $$("[data-close-solution-detail]", solutionModal);

function closeSolutionModal() {
  if (!solutionModal) return;
  if (typeof solutionModal.close === "function") {
    try {
      solutionModal.close();
    } catch {
      solutionModal.removeAttribute("open");
    }
  } else {
    solutionModal.removeAttribute("open");
  }
}

closeSolutionBtns.forEach((btn) => {
  btn.addEventListener("click", closeSolutionModal);
});

if (solutionModal) {
  solutionModal.addEventListener("click", (e) => {
    if (e.target === solutionModal) {
      closeSolutionModal();
    }
  });
}

function openSolutionDetail(index) {
  if (!solutionModal || !solutionModalBody) return;
  const [name, description, tags] = applications[index] || applications[0];
  const images = [
    "./assets/solution-water-treatment.png",
    "./assets/solution-wastewater-treatment.png",
    "./assets/solution-air-gas-purification.png",
    "./assets/solution-industrial-filtration.png",
    "./assets/solution-gold-recovery.jpg",
    "./assets/solution-food-beverages.jpg",
    "./assets/solution-pharmaceuticals.png",
    "./assets/solution-chemical-process.png"
  ];
  const imgSrc = images[index] || images[0];

  if (index === 0 || (name.toLowerCase().includes("water treatment") && !name.toLowerCase().includes("wastewater"))) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Water Treatment Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Water Treatment?</h3>
            <p>Water treatment is the process of removing or reducing unwanted <strong>physical, chemical, biological, and dissolved contaminants</strong> from water to make it suitable for drinking, industrial processes, wastewater treatment, reuse, and other applications.</p>
            <p>At <strong>Dynamic Carbon Private Limited</strong>, we provide integrated water-treatment solutions designed around the quality of the incoming water, treatment capacity, application, and required output quality.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Solves Water-Treatment Challenges</h3>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>Suspended Solids & Turbidity</h4>
                <p>Our Filter Sand, Silica Sand, Anthracite, Gravel, Cartridge Filters, and Bag Filters help remove sediment, suspended particles, and turbidity.</p>
              </div>
              <div class="challenge-card">
                <h4>Chlorine, Taste & Odor</h4>
                <p>Our range of Granular Activated Carbon, Coconut Shell Activated Carbon, Coal-Based Activated Carbon, Powdered Activated Carbon, and specialty carbon grades provides adsorption-based treatment for chlorine, taste, odor, and selected organic contaminants.</p>
              </div>
              <div class="challenge-card">
                <h4>Dissolved Salts & TDS</h4>
                <p>Our Reverse Osmosis membranes and high-pressure pumping systems help reduce dissolved salts, TDS, and other dissolved contaminants.</p>
              </div>
              <div class="challenge-card">
                <h4>Chemical Conditioning</h4>
                <p>Our Dosing Systems provide controlled chemical addition for applications such as antiscalant dosing, pH adjustment, coagulation, disinfection, and oxidation.</p>
              </div>
              <div class="challenge-card full">
                <h4>Complete Water-Treatment Systems</h4>
                <p>We integrate filtration media, activated carbon, vessels, pumps, cartridge filters, RO membranes, dosing systems, and controls into customized water-treatment solutions.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Treatment Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Raw Water</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Pre-Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">RO</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Final Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Treated Water</span>
            </div>
            <p class="flow-note">Note: The treatment sequence is customized according to the water quality and application requirements.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Complete water-treatment solutions</li>
              <li>Application-specific system design</li>
              <li>Advanced filtration technologies</li>
              <li>Multiple activated-carbon grades</li>
              <li>RO and membrane solutions</li>
              <li>High-performance pumps and equipment</li>
              <li>Chemical dosing systems</li>
              <li>Manual and automatic configurations</li>
              <li>Scalable industrial treatment systems</li>
              <li>Technical support and consultation</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Industries We Serve</h3>
            <div class="solution-industries-pills">
              <span>Water & Wastewater</span>
              <span>Food & Beverage</span>
              <span>Pharmaceutical</span>
              <span>Chemical Industries</span>
              <span>Oil & Gas</span>
              <span>Power Plants</span>
              <span>Manufacturing</span>
              <span>Municipal Water Projects</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Why Choose Dynamic Carbon?</h3>
            <p>Dynamic Carbon combines <strong>filtration media, activated carbon, water-treatment equipment, and engineered systems</strong> to deliver reliable and application-specific solutions—from individual treatment components to complete water-treatment plants.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Purifying Water. Enhancing Performance. Building Sustainable Solutions.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Water Treatment</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 1 || name.toLowerCase().includes("wastewater")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Wastewater Treatment Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Wastewater Treatment?</h3>
            <p>Wastewater treatment is the process of removing pollutants, suspended solids, organic matter, chemicals, nutrients, and other contaminants from used or contaminated water before it is discharged, reused, or returned to the environment.</p>
            <p>Wastewater can come from industrial processes, manufacturing facilities, commercial buildings, municipal sewage systems, and other operations. The treatment process is selected according to the wastewater characteristics and the required quality of the treated water.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Solves Wastewater-Treatment Challenges</h3>
            <p>Dynamic Carbon provides integrated wastewater-treatment solutions using filtration media, activated carbon, specialized adsorption media, filtration equipment, pumps, dosing systems, and membrane technologies.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Suspended Solids & Turbidity</h4>
                <p>Filter Sand, Silica Sand, Anthracite, Gravel, Cartridge Filters, and Bag Filters help reduce suspended solids, sediment, and turbidity.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Organic Contaminants</h4>
                <p>Granular Activated Carbon, Powdered Activated Carbon, and specialty activated carbons provide adsorption of selected organic contaminants, color, taste, and odor-causing compounds.</p>
              </div>
              <div class="challenge-card">
                <h4>3. Odor & Difficult Contaminants</h4>
                <p>Impregnated Activated Carbon and specialized carbon media can be used for targeted odor and contaminant control.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Dissolved Contaminants</h4>
                <p>RO membranes and other membrane-treatment technologies can be incorporated when dissolved salts and specific contaminants require advanced separation.</p>
              </div>
              <div class="challenge-card full">
                <h4>5. Chemical Conditioning</h4>
                <p>Dosing Systems provide controlled chemical addition for pH adjustment, coagulation, oxidation, disinfection, antiscalant dosing, and other treatment requirements.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Wastewater Treatment Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Wastewater</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Screening / Pre-Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Membrane Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Final Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Reuse / Discharge</span>
            </div>
            <p class="flow-note">Note: The actual treatment train is customized according to the wastewater analysis and required output quality.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Integrated wastewater-treatment solutions</li>
              <li>Application-specific treatment design</li>
              <li>Advanced filtration and adsorption</li>
              <li>Multiple activated-carbon grades</li>
              <li>Specialized odor-control media</li>
              <li>Cartridge and bag filtration</li>
              <li>RO and membrane treatment</li>
              <li>Chemical dosing systems</li>
              <li>Industrial and commercial applications</li>
              <li>Water-reuse solutions</li>
              <li>Manual and automatic configurations</li>
              <li>Scalable treatment systems</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Industrial Wastewater</span>
              <span>Municipal Wastewater</span>
              <span>Manufacturing</span>
              <span>Chemical Industries</span>
              <span>Food & Beverage</span>
              <span>Pharmaceutical</span>
              <span>Oil & Gas</span>
              <span>Process Water</span>
              <span>Water Reuse</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Why Choose Dynamic Carbon?</h3>
            <p>Dynamic Carbon combines filtration media, activated carbon, wastewater treatment equipment, and engineered systems to deliver reliable discharge compliance and sustainable water reuse solutions.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Purifying Water. Enhancing Performance. Building Sustainable Solutions.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Wastewater Treatment</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 2 || name.toLowerCase().includes("air") || name.toLowerCase().includes("gas")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Air & Gas Purification Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Air & Gas Purification?</h3>
            <p>Air and gas purification is the process of removing unwanted particles, odors, VOCs, toxic gases, and other gaseous contaminants from air or industrial gas streams.</p>
            <p>Industrial processes can release volatile organic compounds (VOCs), hydrogen sulfide, ammonia, sulfur compounds, solvents, and odor-causing compounds. Appropriate filtration and adsorption technologies can reduce these contaminants before the treated air is released or recirculated.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Solves Air & Gas Purification Challenges</h3>
            <p>Dynamic Carbon uses activated carbon, impregnated activated carbon, gas-phase carbon, VOC-removal carbon, odor-control systems, and engineered air-filtration systems to provide targeted gas-phase treatment.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. VOC Removal</h4>
                <p>Specialized activated carbon provides adsorption of VOCs and organic vapors from industrial air streams.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Odor Control</h4>
                <p>Activated carbon and impregnated carbon can target odor-causing compounds from wastewater plants, industrial facilities, and process environments.</p>
              </div>
              <div class="challenge-card">
                <h4>3. H₂S & Sulfur Compounds</h4>
                <p>Specialized impregnated carbon can be used for hydrogen sulfide and other sulfur-containing contaminants.</p>
              </div>
              <div class="challenge-card full">
                <h4>4. Multi-Stage Air Filtration</h4>
                <p>Dynamic Carbon can combine pre-filters, fine filters, activated carbon, fans, housings, and monitoring systems into complete air-treatment solutions.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Air Purification Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Contaminated Air</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Pre-Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon / Impregnated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fan</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Treated Air</span>
            </div>
            <p class="flow-note">Note: The system is designed according to airflow, contaminant concentration, temperature, humidity, required removal efficiency, and operating conditions.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>High-performance adsorption</li>
              <li>VOC removal</li>
              <li>Odor control</li>
              <li>Specialized gas treatment</li>
              <li>Impregnated activated carbon</li>
              <li>Gas-phase activated carbon</li>
              <li>Multi-stage air filtration</li>
              <li>Industrial exhaust treatment</li>
              <li>Application-specific carbon selection</li>
              <li>Modular system design</li>
              <li>Continuous-operation capability</li>
              <li>Manual and automatic monitoring options</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Wastewater Treatment Plants</span>
              <span>Chemical Industries</span>
              <span>Pharmaceutical</span>
              <span>Food Processing</span>
              <span>Manufacturing</span>
              <span>Oil & Gas</span>
              <span>Petrochemical</span>
              <span>Waste Management</span>
              <span>Industrial Exhaust</span>
              <span>Process-Air Treatment</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Why Choose Dynamic Carbon?</h3>
            <p>Dynamic Carbon combines high-capacity gas-phase activated carbons, catalytic impregnated media, and engineered filter housings to deliver reliable emission compliance and workplace air safety.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Purifying Water. Enhancing Performance. Building Sustainable Solutions.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Air & Gas Purification</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 3 || name.toLowerCase().includes("industrial filtration") || name.toLowerCase().includes("filtration")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Industrial Filtration Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Industrial Filtration?</h3>
            <p><strong>Industrial filtration</strong> is the process of removing suspended solids, particles, contaminants, oils, chemicals, and other unwanted materials from water, wastewater, process fluids, or industrial air streams.</p>
            <p>Industrial filtration helps protect equipment, improve process efficiency, maintain product quality, and prepare fluids or air for further treatment.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Solves Industrial Filtration Challenges</h3>
            <p>Dynamic Carbon provides <strong>complete industrial filtration solutions</strong> by combining filtration media, activated carbon, filter vessels, cartridge filters, bag filters, pumps, membranes, and specialized treatment systems.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Suspended Solids & Turbidity</h4>
                <p>Silica Sand, Filter Sand, Anthracite, Gravel, and other filtration media help remove suspended particles and reduce turbidity.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Fine Particle Filtration</h4>
                <p>Cartridge Filters and Bag Filters provide finer filtration and help protect downstream equipment such as RO membranes and process systems.</p>
              </div>
              <div class="challenge-card">
                <h4>3. Organic Contaminants</h4>
                <p>Granular Activated Carbon, Coconut Shell Carbon, Coal-Based Carbon, and Powdered Activated Carbon provide adsorption-based removal of selected organic contaminants.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Specialized Contaminant Removal</h4>
                <p>Impregnated Activated Carbon and specialty media can be selected for specific contaminants, odors, and industrial applications.</p>
              </div>
              <div class="challenge-card full">
                <h4>5. High-Pressure & Process Filtration</h4>
                <p>Dynamic Carbon provides pressure vessels, FRP vessels, pumps, housing filters, and other equipment required for reliable industrial filtration systems.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Industrial Filtration Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Raw Fluid / Water</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Pre-Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Multimedia Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Membrane Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Final Treatment</span>
            </div>
            <p class="flow-note">Note: The treatment sequence is customized according to the fluid characteristics, contaminant load, flow rate, pressure, and required output quality.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Complete industrial filtration solutions</li>
              <li>Application-specific filtration design</li>
              <li>High-capacity filtration media</li>
              <li>Activated carbon adsorption</li>
              <li>Fine cartridge filtration</li>
              <li>High-capacity bag filtration</li>
              <li>Multimedia filtration</li>
              <li>RO and membrane integration</li>
              <li>FRP and pressure vessels</li>
              <li>High-performance pumps</li>
              <li>Chemical dosing integration</li>
              <li>Manual and automatic configurations</li>
              <li>Scalable systems for different flow capacities</li>
              <li>Reduced equipment fouling and improved process protection</li>
              <li>Suitable for continuous industrial operation</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Manufacturing</span>
              <span>Chemical Industries</span>
              <span>Food & Beverage</span>
              <span>Pharmaceutical</span>
              <span>Oil & Gas</span>
              <span>Petrochemical</span>
              <span>Power Plants</span>
              <span>Mining</span>
              <span>Water & Wastewater</span>
              <span>Process Industries</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Dynamic Carbon Advantage</h3>
            <p>Dynamic Carbon combines <strong>filtration media, activated carbon, filtration equipment, pumps, membranes, and engineered treatment systems</strong> to deliver reliable industrial filtration solutions tailored to specific process requirements.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Engineered Filtration for Cleaner Processes, Protected Equipment & Better Performance.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Industrial Filtration</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 4 || name.toLowerCase().includes("gold")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Gold Recovery Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Gold Recovery?</h3>
            <p><strong>Gold recovery</strong> is the process of extracting and concentrating gold from ores, concentrates, mining solutions, and other gold-bearing materials. The process typically involves several stages, including <strong>ore preparation, leaching, adsorption, separation, elution, and final recovery</strong>, depending on the characteristics of the material being processed.</p>
            <p>Activated carbon plays an important role in many gold-recovery circuits because of its ability to <strong>adsorb dissolved gold complexes from process solutions</strong>.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Supports Gold Recovery</h3>
            <p>Dynamic Carbon provides <strong>high-quality activated carbon solutions designed for gold adsorption applications</strong>. Our carbon products can be selected according to ore characteristics, process chemistry, adsorption requirements, and plant operating conditions.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Gold Adsorption</h4>
                <p>Activated carbon captures dissolved gold complexes from gold-bearing process solutions, concentrating the gold onto the carbon.</p>
              </div>
              <div class="challenge-card">
                <h4>2. High Adsorption Capacity</h4>
                <p>Specialized gold-recovery carbon is designed with suitable pore structures and surface characteristics to provide efficient gold loading.</p>
              </div>
              <div class="challenge-card">
                <h4>3. Mechanical Strength</h4>
                <p>High hardness and abrasion resistance help reduce carbon breakdown and carbon losses during agitation, pumping, screening, and handling.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Consistent Particle Size</h4>
                <p>Controlled particle sizing supports efficient contact with process solution while helping reduce carbon losses through screens and other recovery equipment.</p>
              </div>
              <div class="challenge-card full">
                <h4>5. Carbon Regeneration</h4>
                <p>Suitable activated carbon can be regenerated thermally or through other established processes, allowing the carbon to be returned to the adsorption circuit.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Gold-Recovery Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Ore / Gold-Bearing Material</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Crushing & Grinding</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Leaching</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Gold Adsorption</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Loaded Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Elution</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Gold Recovery</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Carbon Regeneration</span>
            </div>
            <p class="flow-note">Note: The exact process varies according to the ore, recovery method, plant configuration, and process chemistry.</p>
          </section>

          <section class="solution-block">
            <h3>Activated Carbon for Gold Recovery — Key Properties</h3>
            <div class="table-container">
              <table class="specs-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Typical Requirement / Characteristic</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Appearance</strong></td><td>Black Granular</td></tr>
                  <tr><td><strong>Raw Material</strong></td><td>Typically Coconut Shell / Selected Carbon Feedstock</td></tr>
                  <tr><td><strong>Particle Size</strong></td><td>Application dependent</td></tr>
                  <tr><td><strong>Hardness</strong></td><td>High</td></tr>
                  <tr><td><strong>Abrasion Resistance</strong></td><td>High</td></tr>
                  <tr><td><strong>Iodine Adsorption</strong></td><td>Typically high</td></tr>
                  <tr><td><strong>Bulk Density</strong></td><td>Grade dependent</td></tr>
                  <tr><td><strong>Ash</strong></td><td>Grade dependent</td></tr>
                  <tr><td><strong>Surface Area</strong></td><td>High</td></tr>
                  <tr><td><strong>Pore Structure</strong></td><td>Predominantly microporous with suitable pore distribution</td></tr>
                  <tr><td><strong>Gold Adsorption Capacity</strong></td><td>Application and process dependent</td></tr>
                  <tr><td><strong>Gold Loading Capacity</strong></td><td>Process dependent</td></tr>
                  <tr><td><strong>Elution Compatibility</strong></td><td>Grade dependent</td></tr>
                  <tr><td><strong>Regeneration Stability</strong></td><td>High-quality grades designed for repeated use</td></tr>
                </tbody>
              </table>
            </div>
            <p class="flow-note">*Actual values should be specified according to the particular gold-recovery carbon grade and its technical datasheet.*</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>High gold adsorption capacity</li>
              <li>High mechanical hardness</li>
              <li>Excellent abrasion resistance</li>
              <li>Controlled particle-size distribution</li>
              <li>Suitable pore structure for gold adsorption</li>
              <li>Low carbon attrition</li>
              <li>Good resistance to repeated handling</li>
              <li>Suitable for CIP, CIL, and related adsorption circuits</li>
              <li>Compatible with carbon screening systems</li>
              <li>Suitable for carbon regeneration processes</li>
              <li>Consistent adsorption performance</li>
              <li>Available in application-specific grades</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Gold Mining</span>
              <span>Gold Ore Processing</span>
              <span>CIL (Carbon-in-Leach)</span>
              <span>CIP (Carbon-in-Pulp)</span>
              <span>Gold Concentrates</span>
              <span>Hydrometallurgical Processing</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Dynamic Carbon Advantage</h3>
            <p>Dynamic Carbon provides <strong>specialized activated-carbon solutions for gold-recovery operations</strong>, focusing on adsorption performance, mechanical strength, particle-size consistency, and carbon durability.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — High-Performance Activated Carbon for Efficient Gold Recovery.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Gold Recovery</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 5 || name.toLowerCase().includes("food") || name.toLowerCase().includes("beverage")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Food & Beverage Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Water & Process Treatment in Food & Beverage?</h3>
            <p>The <strong>Food & Beverage industry</strong> requires high-quality water and carefully controlled process fluids for production, cleaning, ingredient preparation, and utility operations.</p>
            <p>Water-treatment and filtration systems help reduce <strong>sediment, suspended solids, chlorine, taste, odor, organic contaminants, hardness, and dissolved salts</strong>, depending on the treatment requirement.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Supports the Food & Beverage Industry</h3>
            <p>Dynamic Carbon provides filtration and water-treatment solutions designed to support <strong>consistent water quality, process efficiency, and equipment protection</strong> throughout food and beverage operations.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Water Purification</h4>
                <p>Filter Sand, Anthracite, Activated Carbon, Cartridge Filters, and RO systems can be combined to produce water suitable for specific production requirements.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Chlorine, Taste & Odor Reduction</h4>
                <p>Activated Carbon helps reduce chlorine, taste, odor, and selected organic compounds that can affect the quality of process water.</p>
              </div>
              <div class="challenge-card">
                <h4>3. Fine Filtration</h4>
                <p>Cartridge and Bag Filters provide fine particulate filtration and help protect downstream equipment and processes.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Dissolved Solids & Hardness Control</h4>
                <p>RO and other membrane technologies can be incorporated when reduced TDS, dissolved salts, or specific contaminants require advanced treatment.</p>
              </div>
              <div class="challenge-card full">
                <h4>5. Process & Utility Water</h4>
                <p>Dynamic Carbon can provide customized treatment systems for process water, boiler feedwater, cooling water, cleaning applications, and water reuse.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Treatment Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Raw Water</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Multimedia Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Cartridge Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">RO</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Final Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Process / Product Water</span>
            </div>
            <p class="flow-note">Note: The exact treatment configuration depends on the source-water quality, production process, required water quality, and flow capacity.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Food & beverage water-treatment solutions</li>
              <li>Activated carbon filtration</li>
              <li>High-quality sediment filtration</li>
              <li>Fine cartridge filtration</li>
              <li>Bag filtration</li>
              <li>RO and membrane systems</li>
              <li>Chlorine, taste & odor reduction</li>
              <li>Process-water purification</li>
              <li>Equipment protection</li>
              <li>Water-reuse solutions</li>
              <li>Application-specific system design</li>
              <li>Scalable treatment capacity</li>
              <li>Manual and automatic system options</li>
              <li>Hygienic and application-appropriate equipment configurations</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Bottled Water</span>
              <span>Beverages</span>
              <span>Dairy</span>
              <span>Breweries</span>
              <span>Distilleries</span>
              <span>Food Processing</span>
              <span>Fruit & Vegetable Processing</span>
              <span>Edible Oils</span>
              <span>Sugar & Confectionery</span>
              <span>Ingredient Water</span>
              <span>Process Water</span>
              <span>CIP Water</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Dynamic Carbon Advantage</h3>
            <p>Dynamic Carbon combines <strong>activated carbon, filtration media, cartridge and bag filtration, RO membranes, pumps, vessels, and complete treatment systems</strong> to provide reliable water-treatment solutions for demanding food and beverage applications.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Purifying Water. Protecting Processes. Supporting Better Food & Beverage Production.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Food & Beverage</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 6 || name.toLowerCase().includes("pharmaceutical")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Pharmaceutical Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Water & Process Treatment in the Pharmaceutical Industry?</h3>
            <p>The <strong>pharmaceutical industry</strong> requires highly controlled water quality for manufacturing, formulation, cleaning, utilities, and other critical processes. Water-treatment systems help control <strong>particulates, organic contaminants, dissolved salts, microorganisms, and other impurities</strong> according to the intended application and applicable quality requirements.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Supports the Pharmaceutical Industry</h3>
            <p>Dynamic Carbon provides <strong>filtration, activated-carbon, RO, and water-treatment solutions</strong> that can be integrated into pharmaceutical water and process-treatment systems.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Pre-Filtration & Sediment Removal</h4>
                <p>Filter Sand, Anthracite, Cartridge Filters, and Bag Filters help reduce suspended particles and protect downstream treatment equipment.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Activated Carbon Treatment</h4>
                <p>High-quality activated carbon can be used for chlorine reduction, taste and odor control, and adsorption of selected organic compounds, particularly as part of suitable pretreatment systems.</p>
              </div>
              <div class="challenge-card">
                <h4>3. RO & Membrane Treatment</h4>
                <p>RO systems can reduce dissolved salts, TDS, and many other dissolved contaminants, providing an important purification stage for pharmaceutical water systems.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Fine Filtration</h4>
                <p>Cartridge filtration provides additional particulate removal and helps protect sensitive downstream equipment and membranes.</p>
              </div>
              <div class="challenge-card full">
                <h4>5. Integrated Water Treatment</h4>
                <p>Dynamic Carbon can combine vessels, filtration media, activated carbon, cartridges, RO membranes, pumps, and dosing systems into customized treatment solutions.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Treatment Process</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Raw Water</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Pre-Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">RO</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Further Purification</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Final Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Purified Water</span>
            </div>
            <p class="flow-note">Note: The actual treatment train is selected according to the feed-water analysis, intended use, required water quality, system capacity, and applicable pharmaceutical standards.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Pharmaceutical water-treatment solutions</li>
              <li>Application-specific system design</li>
              <li>High-quality filtration media</li>
              <li>Activated carbon pretreatment</li>
              <li>Fine cartridge filtration</li>
              <li>RO and membrane technology</li>
              <li>Dissolved-solids reduction</li>
              <li>Equipment and membrane protection</li>
              <li>Controlled chemical dosing</li>
              <li>Stainless-steel and application-appropriate equipment options</li>
              <li>Automated monitoring and control options</li>
              <li>Scalable treatment systems</li>
              <li>Focus on consistent and reliable water quality</li>
              <li>Solutions for process and utility water</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Pharmaceutical Manufacturing</span>
              <span>API Manufacturing</span>
              <span>Formulation</span>
              <span>Injectable Manufacturing</span>
              <span>Oral Solid Dosage</span>
              <span>Biopharmaceutical Processes</span>
              <span>Laboratory Water</span>
              <span>Process Water</span>
              <span>Cleaning & Utility Water</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Dynamic Carbon Advantage</h3>
            <p>Dynamic Carbon combines <strong>activated carbon, filtration media, cartridge filters, RO membranes, pumps, vessels, dosing systems, and engineered water-treatment solutions</strong> to support the demanding water-quality requirements of pharmaceutical manufacturing.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Engineered Water Treatment for Controlled, Consistent & Reliable Pharmaceutical Processes.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Pharmaceutical</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else if (index === 7 || name.toLowerCase().includes("chemical")) {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Integrated Engineering Guide</span>
            <h1>Chemical Process Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>What Is Water & Process Treatment in the Chemical Industry?</h3>
            <p>The <strong>chemical process industry</strong> requires reliable control of water, process fluids, and wastewater to maintain product quality, protect equipment, and improve process efficiency.</p>
            <p>Chemical processes can generate streams containing <strong>suspended solids, dissolved salts, organic compounds, color, acids, alkalis, oils, and other contaminants</strong>. Treatment systems are therefore designed according to the specific process and contaminant profile.</p>
          </section>

          <section class="solution-block">
            <h3>How Dynamic Carbon Supports the Chemical Industry</h3>
            <p>Dynamic Carbon provides <strong>filtration, adsorption, membrane, pumping, and chemical-dosing solutions</strong> that can be integrated into chemical-process treatment systems.</p>
            <div class="challenges-grid">
              <div class="challenge-card">
                <h4>1. Process-Water Filtration</h4>
                <p>Filter Sand, Silica Sand, Anthracite, Cartridge Filters, and Bag Filters help reduce suspended solids and particulate contamination.</p>
              </div>
              <div class="challenge-card">
                <h4>2. Activated Carbon Adsorption</h4>
                <p>Granular Activated Carbon, Coal-Based Carbon, Coconut Shell Carbon, Powdered Activated Carbon, and specialty carbons can be selected for the reduction of selected organic compounds, color, chlorine, taste, and odor.</p>
              </div>
              <div class="challenge-card">
                <h4>3. Specialized Contaminant Treatment</h4>
                <p>Impregnated Activated Carbon and specialty filtration media can be used for targeted contaminants and difficult process applications.</p>
              </div>
              <div class="challenge-card">
                <h4>4. Dissolved-Salt Reduction</h4>
                <p>RO and membrane systems can be incorporated where reduced TDS, dissolved salts, or specific dissolved contaminants are required.</p>
              </div>
              <div class="challenge-card">
                <h4>5. Chemical Dosing & Conditioning</h4>
                <p>Dynamic Carbon Dosing Systems provide controlled chemical addition for pH adjustment, coagulation, oxidation, antiscalant dosing, and other process requirements.</p>
              </div>
              <div class="challenge-card full">
                <h4>6. Wastewater Treatment & Reuse</h4>
                <p>Filtration, activated carbon, membranes, and other treatment stages can be combined to reduce contaminants and support water reuse or compliant discharge.</p>
              </div>
            </div>
          </section>

          <section class="solution-block highlight-flow-block">
            <h3>Typical Chemical Process Treatment Flow</h3>
            <div class="process-flow-stepper">
              <span class="flow-step">Process Water / Wastewater</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Pre-Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Chemical Conditioning</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Activated Carbon / Specialty Media</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Fine Filtration</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">RO / Membrane Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step">Final Treatment</span>
              <span class="flow-arrow">→</span>
              <span class="flow-step highlight">Reuse / Discharge</span>
            </div>
            <p class="flow-note">Note: The treatment configuration is customized according to the chemical composition, contaminant concentration, flow rate, operating conditions, and required output quality.</p>
          </section>

          <section class="solution-block">
            <h3>Key Features</h3>
            <ul class="solution-features-list">
              <li>Application-specific chemical-process solutions</li>
              <li>Industrial filtration systems</li>
              <li>Activated carbon adsorption</li>
              <li>Specialty and impregnated carbon</li>
              <li>Fine cartridge and bag filtration</li>
              <li>RO and membrane treatment</li>
              <li>Chemical dosing systems</li>
              <li>pH and process conditioning</li>
              <li>Wastewater treatment and reuse</li>
              <li>High-performance pumps and vessels</li>
              <li>FRP and pressure-vessel solutions</li>
              <li>Manual and automatic configurations</li>
              <li>Scalable industrial systems</li>
              <li>Equipment and process protection</li>
              <li>Customized treatment design</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Applications</h3>
            <div class="solution-industries-pills">
              <span>Chemical Manufacturing</span>
              <span>Specialty Chemicals</span>
              <span>Petrochemicals</span>
              <span>Dyes & Pigments</span>
              <span>Fertilizers</span>
              <span>Solvents</span>
              <span>Resins & Polymers</span>
              <span>Paints & Coatings</span>
              <span>Industrial Chemicals</span>
              <span>Process Water</span>
              <span>Wastewater Treatment</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Dynamic Carbon Advantage</h3>
            <p>Dynamic Carbon combines <strong>filtration media, activated carbon, specialty adsorption media, pumps, vessels, membranes, and dosing systems</strong> to create reliable treatment solutions for demanding chemical-process applications.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Engineered Filtration & Adsorption Solutions for Cleaner Processes, Protected Equipment & Efficient Water Management.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for Chemical Process</button>
            </div>
          </section>
        </div>
      </div>
    `;
  } else {
    solutionModalBody.innerHTML = `
      <div class="solution-article">
        <div class="solution-hero-banner">
          <img src="${imgSrc}" alt="${name}" class="solution-hero-img" />
          <div class="solution-hero-overlay">
            <span class="eyebrow-pill">Industrial Engineering Solution</span>
            <h1>${name} Solutions</h1>
          </div>
        </div>

        <div class="solution-article-content">
          <section class="solution-block">
            <h3>Overview & Application Focus</h3>
            <p>${description}</p>
            <p>At <strong>Dynamic Carbon Private Limited</strong>, we engineer targeted solutions for ${name.toLowerCase()} applications utilizing high-performance activated carbon, specialized filtration media, pressure vessels, and automated control systems.</p>
          </section>

          <section class="solution-block">
            <h3>Key Technical Capabilities & Features</h3>
            <ul class="solution-features-list">
              <li>Custom engineered system configurations tailored to plant capacity</li>
              <li>High-capacity GAC, PAC, and catalytic filtration media integration</li>
              <li>Corrosion-resistant vessel construction (SS316, FRP, Polypropylene)</li>
              <li>Fully automated PLC & sensor-based control loop options</li>
              <li>Compliance with international environmental discharge & process standards</li>
              <li>Comprehensive technical consultation & post-installation support</li>
            </ul>
          </section>

          <section class="solution-block">
            <h3>Industry Applications</h3>
            <div class="solution-industries-pills">
              ${tags.map((t) => `<span>${t}</span>`).join("")}
              <span>Industrial Plants</span>
              <span>Commercial Facilities</span>
            </div>
          </section>

          <section class="solution-block why-choose-block">
            <h3>Why Choose Dynamic Carbon?</h3>
            <p>Dynamic Carbon provides end-to-end technical consultation, media selection, and equipment supply engineered for maximum long-term operational performance.</p>
            <div class="company-tagline-signoff">
              <strong>Dynamic Carbon — Purifying Water. Enhancing Performance. Building Sustainable Solutions.</strong>
            </div>
            <div class="modal-cta-row">
              <button class="button primary quote-trigger-btn" type="button">Request Quotation for ${name}</button>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  const quoteTrigger = $(".quote-trigger-btn", solutionModalBody);
  if (quoteTrigger) {
    quoteTrigger.addEventListener("click", () => {
      closeSolutionModal();
      window.location.hash = "#quote";
    });
  }

  if (typeof solutionModal.showModal === "function") {
    try {
      solutionModal.showModal();
    } catch {
      solutionModal.setAttribute("open", "true");
    }
  } else {
    solutionModal.setAttribute("open", "true");
  }
}

function renderApplications() {
  const images = [
    "./assets/solution-water-treatment.png",
    "./assets/solution-wastewater-treatment.png",
    "./assets/solution-air-gas-purification.png",
    "./assets/solution-industrial-filtration.png",
    "./assets/solution-gold-recovery.jpg",
    "./assets/solution-food-beverages.jpg",
    "./assets/solution-pharmaceuticals.png",
    "./assets/solution-chemical-process.png"
  ];

  applicationList.innerHTML = applications.map(([name, description, tags], index) => {
    const imgSrc = images[index] || images[0];
    return `
      <article class="application-item" data-application-index="${index}">
        <div class="application-thumb">
          <img src="${imgSrc}" alt="${name}" class="application-thumb-img" />
        </div>
        <div class="application-details">
          <p class="eyebrow">${String(index + 1).padStart(2, "0")}</p>
          <h3>${name}</h3>
          <p>${description}</p>
          <div class="tag-row">${tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
          <span class="click-guide-badge">View Technical Guide →</span>
        </div>
      </article>
    `;
  }).join("");

  if (applicationBg) {
    applicationBg.style.display = "none";
  }

  $$(".application-item", applicationList).forEach((item) => {
    item.addEventListener("click", () => {
      const idx = Number(item.dataset.applicationIndex);
      openSolutionDetail(idx);
    });
  });
}

function renderResources() {
  resourceList.innerHTML = resources.map((resource) => `
    <div class="resource-row">
      <strong>${resource.title}</strong>
      <span>${resource.type}</span>
      <span class="pill">${resource.approved ? "Download" : resource.status}</span>
    </div>
  `).join("");
}

function renderFaqs() {
  if (!faqList) return;
  faqList.innerHTML = faqs.map(([question, answer], index) => `
    <details ${index === 0 ? "open" : ""}>
      <summary>${question}</summary>
      <p>${answer}</p>
    </details>
  `).join("");
}

function openFinder() {
  finderModal.showModal();
  finderIndex = 0;
  Object.keys(finderState).forEach((key) => delete finderState[key]);
  renderFinder();
}

function renderFinder() {
  const current = finderFlow[finderIndex];
  finderStepLabel.textContent = current.label;
  finderQuestion.textContent = current.question;

  let options = current.options;
  if (current.key === "category" && finderState.application) {
    const matchedCategoryProducts = products
      .filter((p) => p.tags.some((t) => t.toLowerCase().includes(finderState.application.toLowerCase())))
      .map((p) => p.category);
    if (matchedCategoryProducts.length) {
      options = [...matchedCategoryProducts, ...current.options];
    }
  }

  finderOptions.innerHTML = options.map((option) => `<button type="button" data-option="${option}">${option}</button>`).join("");
  finderOutput.textContent = "";

  $$("button", finderOptions).forEach((button) => {
    button.addEventListener("click", () => {
      finderState[current.key] = button.dataset.option;
      if (finderIndex < finderFlow.length - 1) {
        finderIndex += 1;
        renderFinder();
        return;
      }
      const recommendation = recommendProduct(finderState);
      const lead = crm.createLead({
        ...finderState,
        name: "Product Finder Lead",
        intent: "AI product finder",
        chatEngaged: true
      });
      finderOptions.innerHTML = "";
      finderOutput.innerHTML = `
        <strong>${recommendation.title}</strong>
        <p>${recommendation.message}</p>
        <p>CRM lead created: ${lead.id}. Lead score ${lead.scoring.score} (${lead.scoring.classification}).</p>
        <a class="button primary" href="#quote" data-close-and-quote>Request My Quote</a>
      `;
      renderDashboard("crm");
      const closeQuote = $("[data-close-and-quote]", finderOutput);
      closeQuote.addEventListener("click", () => finderModal.close());
    });
  });
}

function initLeadForm() {
  leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(leadForm).entries());
    const lead = crm.createLead({ ...data, intent: "Website requirement form" });
    await integrations.email.enqueue({ type: "lead-confirmation", leadId: lead.id });
    await integrations.whatsapp.enqueue({ type: "sales-follow-up", leadId: lead.id });
    formResult.innerHTML = `Requirement received. Thank you, ${data.name}. CRM lead ${lead.id} scored ${lead.scoring.score} (${lead.scoring.classification}).`;
    leadForm.reset();
    renderDashboard("crm");
  });
}

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function openChat() {
  chatModal.showModal();
  if (!chatLog.dataset.ready) {
    addMessage("ai", "Welcome to Dynamic Carbons! Which product category or technical solution can we assist you with?");
    const actions = document.createElement("div");
    actions.className = "quick-actions";
    ["Activated Carbon", "Filtration Media", "Water Treatment Components", "Pumps & Accessories", "Industrial Filtration", "Air & Gas Purification"].forEach((label) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        addMessage("user", label);
        addMessage("ai", assistantReply(label));
      });
      actions.append(button);
    });
    chatLog.append(actions);
    chatLog.dataset.ready = "true";
  }
}

function initChat() {
  $$("[data-chat-open]").forEach((button) => button.addEventListener("click", openChat));
  $("[data-chat-close]").addEventListener("click", () => chatModal.close());
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = new FormData(chatForm).get("message");
    if (!message) return;
    addMessage("user", message);
    addMessage("ai", assistantReply(message));
    chatForm.reset();
  });
}

function card(title, body, extra = "") {
  return `<article class="dash-card ${extra}"><p class="eyebrow">${title}</p>${body}</article>`;
}

function renderDashboard(tab = "crm") {
  const select = $("[data-dashboard-select]");
  if (select) select.value = tab;

  $$(".dashboard-nav button").forEach((button) => button.classList.toggle("active", button.dataset.dashboardTab === tab));
  const leads = crm.listLeads();
  const hot = leads.filter((lead) => lead.scoring.classification === "HOT").length;

  const views = {
    crm: [
      card("Qualified leads", `<strong>${leads.length}</strong><p>${hot} hot opportunities ready for follow-up.</p>`),
      card("Lead scoring", `<strong>${Math.round(leads.reduce((sum, lead) => sum + lead.scoring.score, 0) / (leads.length || 1))}</strong><p>Average score across active CRM leads.</p>`),
      card("Pipeline", pipelineStages.map((stage) => `<span class="pill">${stage}</span>`).join("")),
      card("Latest lead", leads.map((lead) => `<p><strong>${lead.id}</strong>${lead.company || lead.name}<br />${lead.product || "Product pending"} / ${lead.application || "Application pending"}<br />Score ${lead.scoring.score}: ${lead.scoring.reasons.slice(0, 3).join(", ")}</p>`).join(""), "wide")
    ],
    assistant: [
      card("AI Sales Assistant", "<p>Answers from approved catalogue and FAQ data, captures requirements, and routes uncertain recommendations to technical review.</p>", "wide"),
      card("Product Finder", "<p>Guided application, requirement, quantity, location and recommendation flow with CRM lead creation.</p>"),
      card("Guardrails", "<p>No invented specifications, certifications, pricing, delivery dates or performance claims.</p>")
    ],
    quotes: [
      card("Quotation Workflow", "<p>Step 1 product, Step 2 application, Step 3 quantity, Step 4 delivery, Step 5 timeline, Step 6 contact.</p>", "wide"),
      card("AI Quote Assist", "<p>Prepares sales notes from captured lead details. Final quotations remain human-approved.</p>"),
      card("Approvals", "<p>Technical and commercial review stages are modeled in the pipeline.</p>")
    ],
    automation: automationChannels.map((channel) => card(channel.name, `<strong>${channel.queue}</strong><p>${channel.status}. Not connected to live external APIs.</p>`)),
    marketing: [
      card("Marketing Studio", "<p>Plan campaigns for product families, industries, application guides and catalogue downloads.</p>", "wide"),
      card("Social Management", "<p>Mock content calendar for LinkedIn, website updates and campaign posts.</p>"),
      card("Ads Assistant", "<p>Keyword, audience and landing-page planning with ROI fields ready for real ad integrations.</p>")
    ],
    knowledge: [
      card("RAG Knowledge Base", "<p>Approved product, FAQ and document records only. Missing technical documents stay unpublished.</p>", "wide"),
      card("Documents", resources.map((resource) => `<span class="pill">${resource.title}</span>`).join("")),
      card("AI BI", "<p>Lead quality, source performance, pipeline velocity and campaign ROI dashboard architecture.</p>")
    ],
    admin: [
      card("CMS Collections", cms.editableCollections.map((item) => `<span class="pill">${item}</span>`).join(""), "wide"),
      card("Products", `<strong>${cms.products.length}</strong><p>Dynamically manageable product records across 6 categories.</p>`),
      card("Trust Content", "<p>Testimonials remain hidden until verified entries are added.</p>"),
      card("Portals", "<p>Future customer and dealer portals are separated as dashboard modules for authenticated expansion.</p>", "wide")
    ]
  };

  dashboardContent.innerHTML = views[tab].join("");
}

function initDashboard() {
  const select = $("[data-dashboard-select]");
  if (select) {
    select.addEventListener("change", (e) => renderDashboard(e.target.value));
  }
  $$(".dashboard-nav button").forEach((button) => {
    button.addEventListener("click", () => renderDashboard(button.dataset.dashboardTab));
  });
  renderDashboard("crm");
}

function initFinder() {
  $$("[data-open-finder]").forEach((button) => button.addEventListener("click", openFinder));
  $("[data-close-finder]").addEventListener("click", () => finderModal.close());
}

initHeader();
initHeroSlider();
initFullMenu();
initBrochureModal();
initProductDetailModal();
initViewMore();
initPageRouting();
renderCategoryTabs();
renderProducts();
renderApplications();
renderResources();
renderFaqs();
initFinder();
initLeadForm();
initChat();
initDashboard();
