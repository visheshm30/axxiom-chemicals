// Shared Tailwind Configuration
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                navy: {
                    950: '#060d1f',
                    900: '#0b1630',
                    800: '#13244a',
                    700: '#1d356b',
                },
                teal: {
                    500: '#0d9488',
                    600: '#0f766e',
                    700: '#0f766e',
                },
                amber: {
                    500: '#f59e0b',
                    600: '#d97706',
                }
            }
        }
    }
};

// Inject Shared Header, Footer, and Modal into every HTML page
function injectSharedLayout() {
    const currentPage = document.body.dataset.page || 'home';

    const navItems = [
        { id: 'home', label: 'Home', href: 'index.html' },
        { id: 'about', label: 'About Us', href: 'about.html' },
        { id: 'products', label: 'Products', href: 'products.html' },
        { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
        { id: 'contact', label: 'Contact', href: 'contact.html' }
    ];

    const headerHTML = `
        <div class="bg-navy-950 text-slate-300 text-xs py-2 border-b border-slate-800 hidden md:block">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <div class="flex items-center space-x-6">
                    <span class="flex items-center gap-1.5">
                        <i data-lucide="map-pin" class="w-3.5 h-3.5 text-teal-500"></i>
                        Plot no. 4107, road no. 4, sub-road no. 41, Sachin GIDC, Surat, India. 394230
                    </span>
                    <span class="flex items-center gap-1.5">
                    </span>
                </div>
                <div class="flex items-center space-x-6">
                    <a href="mailto:sales@axxiomchemicals.com" class="hover:text-white transition-colors flex items-center gap-1.5">
                        <i data-lucide="mail" class="w-3.5 h-3.5 text-teal-500"></i>
                        sales@axxiomchemicals.com
                    </a>
                    <a href="tel:+912612345678" class="hover:text-white transition-colors flex items-center gap-1.5">
                        <i data-lucide="phone" class="w-3.5 h-3.5 text-teal-500"></i>
                        +918469308172/+919819146744
                    </a>
                </div>
            </div>
        </div>

        <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <a href="index.html" class="flex items-center gap-3 group text-left">
                        <img src="favicon.png" alt="Axxiom Chemicals" class="h-16 sm:h-[68px] max-w-[260px] w-auto object-contain">
                    </a>

                    <nav class="hidden lg:flex items-center space-x-2">
                        ${navItems.map(item => `
                            <a href="${item.href}" class="px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                                currentPage === item.id
                                    ? 'text-navy-900 bg-slate-100'
                                    : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                            }">${item.label}</a>
                        `).join('')}
                    </nav>

                    <div class="flex items-center gap-3">
                        <button onclick="openInquiryModal('General Inquiry', 'Product Sample')" class="hidden sm:inline-flex items-center gap-2 bg-navy-900 hover:bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all duration-200">
                            <span>Request Quote</span>
                            <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </button>
                        <button id="mobile-menu-btn" class="lg:hidden p-2.5 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none" aria-label="Toggle Menu">
                            <i data-lucide="menu" class="w-6 h-6"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div id="mobile-menu" class="hidden lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1.5 shadow-lg">
                ${navItems.map(item => `
                    <a href="${item.href}" class="w-full text-left block px-3.5 py-2.5 rounded-lg text-base font-semibold ${
                        currentPage === item.id
                            ? 'bg-slate-100 text-navy-900'
                            : 'text-slate-700 hover:bg-slate-50'
                    }">${item.label}</a>
                `).join('')}
                <div class="pt-3">
                    <button onclick="openInquiryModal('General Inquiry', 'Product Sample / Quote')" class="w-full flex justify-center items-center gap-2 bg-teal-600 text-white font-semibold px-5 py-3 rounded-lg">
                        <span>Request Quote</span>
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </header>
    `;

    const footerHTML = `
        <footer class="bg-navy-950 text-slate-400 border-t border-slate-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div class="space-y-4">
                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold">A</div>
                            <div>
                                <span class="text-lg font-extrabold text-white tracking-tight block leading-none">AXXIOM</span>
                                <span class="text-[10px] font-semibold tracking-widest text-teal-400 uppercase block mt-0.5">Chemicals</span>
                            </div>
                        </div>
                        <p class="text-sm text-slate-400 leading-relaxed">
                            Manufacturer of specialty Phenalkamines Hardeners, Polyamide Hardeners, and Phenalkamines Adducts in Surat, Gujarat, India.
                        </p>
                    </div>

                    <div>
                        <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Navigation</h4>
                        <ul class="space-y-2.5 text-sm">
                            <li><a href="index.html" class="hover:text-teal-400 transition-colors">Home</a></li>
                            <li><a href="about.html" class="hover:text-teal-400 transition-colors">About Us</a></li>
                            <li><a href="products.html" class="hover:text-teal-400 transition-colors">Products</a></li>
                            <li><a href="gallery.html" class="hover:text-teal-400 transition-colors">Gallery</a></li>
                            <li><a href="contact.html" class="hover:text-teal-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Product Lines</h4>
                        <ul class="space-y-2.5 text-sm">
                            <li><a href="products.html?cat=phenalkamines" class="hover:text-teal-400 transition-colors">Phenalkamines Hardeners</a></li>
                            <li><a href="products.html?cat=polyamide" class="hover:text-teal-400 transition-colors">Polyamide Hardeners</a></li>
                            <li><a href="products.html?cat=adducts" class="hover:text-teal-400 transition-colors">Phenalkamines Adducts</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Location</h4>
                        <ul class="space-y-2.5 text-sm">
                            <li class="flex items-start gap-2.5">
                                <i data-lucide="map-pin" class="w-4 h-4 text-teal-500 shrink-0 mt-1"></i>
                                <span>Plot no. 4107, road no. 4, sub-road no. 41, Sachin GIDC, Surat, India. 394230</span>
                            </li>
                            <li class="flex items-center gap-2.5">
                                <i data-lucide="mail" class="w-4 h-4 text-teal-500 shrink-0"></i>
                                <span>sales@axxiomchemicals.com</span>
                            </li>
                            <li class="flex items-center gap-2.5">
                                <i data-lucide="phone" class="w-4 h-4 text-teal-500 shrink-0"></i>
                                <span>+918469308172/+919819146744</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                    <p>&copy; 2026 Axxiom Chemicals. All rights reserved.</p>
                    <p class="text-slate-500">Surat, Gujarat, India • Specialty Epoxy Curing Agents</p>
                </div>
            </div>
        </footer>

        <div id="inquiry-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm">
            <div class="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden transform transition-all">
                <div class="bg-navy-900 px-6 py-4 flex justify-between items-center text-white">
                    <div class="flex items-center gap-2">
                        <i data-lucide="file-check-2" class="w-5 h-5 text-teal-400"></i>
                        <h3 class="font-bold text-base">Axxiom Chemicals — Request TDS</h3>
                    </div>
                    <button onclick="closeInquiryModal()" class="text-slate-400 hover:text-white p-1 rounded-lg">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>

                <div class="p-6">
                    <form id="modal-inquiry-form" onsubmit="handleFormSubmit(event, 'modal')" class="space-y-4">
                        <input type="hidden" id="modal-grade-input" name="Selected Grade / Topic" value="AxxCure PA-101">
                        <input type="hidden" name="_subject" value="New Sample / Inquiry Request — Axxiom Chemicals">
                        <input type="hidden" name="_template" value="table">
                        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                            <div>
                                <span class="text-[11px] uppercase font-bold text-slate-500 block">Selected Grade / Topic</span>
                                <span id="modal-selected-grade" class="text-sm font-extrabold text-navy-900 font-mono">AxxCure PA-101</span>
                            </div>
                            <span id="modal-selected-type" class="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold border border-teal-200">TDS / SDS</span>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                                <input type="text" name="Name" required placeholder="Full Name" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">Company *</label>
                                <input type="text" name="Company" required placeholder="Company Name" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600">
                            </div>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">Business Email *</label>
                                <input type="email" name="Email" required placeholder="email@company.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600">
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp *</label>
                                <input type="tel" name="Phone / WhatsApp" required placeholder="+91 98XXX XXXXX" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600">
                            </div>
                            <div class="sm:col-span-2">
                                <label class="block text-xs font-bold text-slate-700 mb-1">Request Type</label>
                                <select id="modal-type-select" name="Request Type" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-teal-600">
                                    <option value="Sample Request">Product Sample Request</option>
                                    <option value="TDS & SDS">Technical Data Sheet (TDS / SDS)</option>
                                    <option value="Product Quote">Commercial Price Quote</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-slate-700 mb-1">Notes / Delivery Location (Optional)</label>
                            <textarea name="Notes / Location" rows="2" placeholder="City/Country for sample courier or specific resin compatibility questions..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600"></textarea>
                        </div>

                        <p id="modal-form-error" class="hidden text-xs text-red-600 font-semibold"></p>

                        <div class="flex justify-end gap-3 pt-2">
                            <button type="button" onclick="closeInquiryModal()" class="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                            <button type="submit" id="modal-submit-btn" class="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold shadow-sm">Send Request</button>
                        </div>
                    </form>

                    <div id="modal-form-success" class="hidden py-6 text-center space-y-3">
                        <div class="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center mx-auto">
                            <i data-lucide="check" class="w-6 h-6"></i>
                        </div>
                        <h4 class="text-lg font-bold text-navy-900">Request Dispatched</h4>
                        <p class="text-sm text-slate-600">
                            Axxiom Chemicals has received your request for <strong id="modal-confirm-grade" class="text-navy-900"></strong> and will send the requested TDS/SDS dispatch details shortly.
                        </p>
                        <button onclick="closeInquiryModal()" class="mt-3 px-6 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold">Done</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');
    if (headerMount) headerMount.innerHTML = headerHTML;
    if (footerMount) footerMount.innerHTML = footerHTML;

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });
    }

    const modal = document.getElementById('inquiry-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.id === 'inquiry-modal') closeInquiryModal();
        });
    }
}

// Products Page Logic (Defaults to Specification Table)
let currentCategory = 'all';
let currentView = 'table';

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const tbody = document.getElementById('products-table-body');
    if (!grid || !tbody || typeof productsData === 'undefined') return;

    const filtered = currentCategory === 'all'
        ? productsData
        : productsData.filter(p => p.category === currentCategory);

    const meta = categoryMeta[currentCategory];
    document.getElementById('banner-tag').textContent = meta.tag;
    document.getElementById('banner-title').textContent = meta.title;
    document.getElementById('banner-desc').textContent = meta.desc;

    // Teal Card View (#0f766e matching Phenalkamines text color)
    grid.innerHTML = filtered.map(product => `
        <div class="bg-[#0f766e] text-white rounded-2xl border border-teal-500/40 shadow-md hover:shadow-xl hover:border-teal-300/60 transition-all flex flex-col justify-between overflow-hidden">
            <div class="p-6">
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-900/60 text-teal-100 border border-teal-400/30">
                        ${product.categoryLabel}
                    </span>
                    <span class="text-xs font-mono text-teal-100/90">Color: ${product.gardnerColor}</span>
                </div>

                <h3 class="text-xl font-extrabold text-white font-mono">${product.grade}</h3>
                <p class="text-sm text-teal-50/90 mt-1 leading-snug">${product.tagline}</p>

                <div class="mt-5 grid grid-cols-2 gap-2.5 p-3.5 rounded-xl bg-teal-900/45 border border-teal-400/25">
                    <div>
                        <span class="text-[11px] text-teal-200 block">Amine Value</span>
                        <span class="text-xs font-bold text-white font-mono">${product.amineValue} mg KOH/g</span>
                    </div>
                    <div>
                        <span class="text-[11px] text-teal-200 block">Viscosity @ 25°C</span>
                        <span class="text-xs font-bold text-white font-mono">${product.viscosity} cPs</span>
                    </div>
                    <div>
                        <span class="text-[11px] text-teal-200 block">AHEW</span>
                        <span class="text-xs font-bold text-white font-mono">${product.ahew}</span>
                    </div>
                    <div>
                        <span class="text-[11px] text-teal-200 block">Mix Ratio (EEW 190)</span>
                        <span class="text-xs font-bold text-white font-mono">${product.mixRatio}</span>
                    </div>
                </div>

                <div class="mt-5">
                    <span class="text-xs font-bold uppercase tracking-wider text-teal-200/80 block mb-2">Key Features</span>
                    <ul class="space-y-1.5">
                        ${product.features.map(f => `
                            <li class="flex items-start gap-2 text-xs text-teal-50">
                                <i data-lucide="check-circle-2" class="w-4 h-4 text-teal-200 shrink-0 mt-0.5"></i>
                                <span>${f}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>

            <div class="px-6 py-4 bg-teal-900/50 border-t border-teal-400/25 flex items-center justify-between gap-2.5">
                <button onclick="openInquiryModal('${product.grade}', 'TDS & SDS')" class="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-teal-50 text-[#0f766e] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                    <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
                    <span>Request TDS / SDS</span>
                </button>
                
            </div>
        </div>
    `).join('');

    // Specification Table View
    tbody.innerHTML = filtered.map(p => `
        <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-4 px-4 font-mono font-bold text-navy-900 whitespace-nowrap">${p.grade}</td>
            <td class="py-4 px-4 text-slate-600 text-xs font-medium">${p.categoryLabel}</td>
            <td class="py-4 px-4 font-mono text-xs text-slate-800">${p.amineValue}</td>
            <td class="py-4 px-4 font-mono text-xs text-slate-800">${p.viscosity}</td>
            <td class="py-4 px-4 font-mono text-xs text-slate-800">${p.ahew}</td>
            <td class="py-4 px-4 font-mono text-xs text-slate-800">${p.mixRatio}</td>
            <td class="py-4 px-4 font-mono text-xs text-slate-800">${p.gardnerColor}</td>
            <td class="py-4 px-4 text-right whitespace-nowrap space-x-1.5">
                <button onclick="openInquiryModal('${p.grade}', 'TDS & SDS')" class="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-navy-900 hover:bg-teal-600 text-white text-xs font-semibold">
                    TDS / SDS
                </button>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
}

function filterProducts(category) {
    currentCategory = category;
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.cat === category) {
            btn.classList.add('bg-navy-900', 'text-white');
            btn.classList.remove('text-slate-600', 'hover:bg-slate-100');
        } else {
            btn.classList.remove('bg-navy-900', 'text-white');
            btn.classList.add('text-slate-600', 'hover:bg-slate-100');
        }
    });
    renderProducts();
}

function setViewMode(mode) {
    currentView = mode;
    const grid = document.getElementById('products-grid');
    const table = document.getElementById('products-table-wrapper');
    const cardBtn = document.getElementById('view-cards-btn');
    const tableBtn = document.getElementById('view-table-btn');
    if (!grid || !table) return;

    if (mode === 'cards') {
        grid.classList.remove('hidden');
        table.classList.add('hidden');
        cardBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 flex items-center gap-1.5';
        tableBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center gap-1.5';
    } else {
        grid.classList.add('hidden');
        table.classList.remove('hidden');
        tableBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 flex items-center gap-1.5';
        cardBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center gap-1.5';
    }
}

function openInquiryModal(gradeName, requestType) {
    const modal = document.getElementById('inquiry-modal');
    document.getElementById('modal-selected-grade').textContent = gradeName;
    document.getElementById('modal-selected-type').textContent = requestType;
    document.getElementById('modal-confirm-grade').textContent = gradeName;
    const gradeInput = document.getElementById('modal-grade-input');
    if (gradeInput) gradeInput.value = gradeName;
    const errEl = document.getElementById('modal-form-error');
    if (errEl) errEl.classList.add('hidden');

    const typeSelect = document.getElementById('modal-type-select');
    if (requestType.includes('Sample')) {
        typeSelect.value = 'Sample Request';
    } else if (requestType.includes('Quote')) {
        typeSelect.value = 'Product Quote';
    } else {
        typeSelect.value = 'TDS & SDS';
    }

    document.getElementById('modal-inquiry-form').classList.remove('hidden');
    document.getElementById('modal-form-success').classList.add('hidden');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeInquiryModal() {
    const modal = document.getElementById('inquiry-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

const INQUIRY_RECIPIENT_EMAIL = '8fc2f8f6e482f1efa793ffb50fc66bbb';

async function handleFormSubmit(event, source) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Send Request';
    const errorEl = document.getElementById(source === 'main' ? 'main-form-error' : 'modal-form-error');

    if (errorEl) errorEl.classList.add('hidden');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }

    try {
        const formData = new FormData(form);
        const payload = {};
        formData.forEach((value, key) => {
            payload[key] = value;
        });

        const response = await fetch(`https://formsubmit.co/ajax/${INQUIRY_RECIPIENT_EMAIL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error('Submission failed');
        }

        if (source === 'main') {
            document.getElementById('main-inquiry-form').classList.add('hidden');
            document.getElementById('main-form-success').classList.remove('hidden');
        } else {
            document.getElementById('modal-inquiry-form').classList.add('hidden');
            document.getElementById('modal-form-success').classList.remove('hidden');
        }
        form.reset();
    } catch (err) {
        if (errorEl) {
            errorEl.textContent = 'Could not send request. Please email sales@axxiomchemicals.com directly.';
            errorEl.classList.remove('hidden');
        }
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    }
}

function resetForm(source) {
    if (source === 'main') {
        document.getElementById('main-inquiry-form').reset();
        document.getElementById('main-inquiry-form').classList.remove('hidden');
        document.getElementById('main-form-success').classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    injectSharedLayout();

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('cat');
    if (initialCat && ['phenalkamines', 'polyamide', 'adducts'].includes(initialCat)) {
        filterProducts(initialCat);
    } else {
        renderProducts();
    }

    setViewMode('table');
    lucide.createIcons();
});
