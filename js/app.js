/* ================================================================
   TRAVIO — Main Application JavaScript
   Navigation, Globe, Gallery, Lightbox, Contact
   ================================================================ */

'use strict';

// ================================================================
// GLOBALS
// ================================================================
let globeInstance = null;
let globeReady = false;
let mapInstance = null;
let mapTilesTracker = null;
let currentLBIndex = 0;
let currentLBSet = [];
let statsAnimated = false;

// ================================================================
// INSTANT PAGE RESTORE (runs synchronously before loader delay)
// Prevents dashboard flash on refresh
// ================================================================
(function restorePageInstantly() {
    const saved = localStorage.getItem('travio-active-page');
    if (!saved || saved === 'dashboard') return;

    // Remove active from default dashboard
    const dashPage = document.getElementById('page-dashboard');
    const dashNav  = document.querySelector('[data-page="dashboard"]');
    if (dashPage) dashPage.classList.remove('active');
    if (dashNav)  dashNav.classList.remove('active');

    // Activate saved page
    const targetPage = document.getElementById('page-' + saved);
    const targetNav  = document.querySelector('[data-page="' + saved + '"]');
    if (targetPage) targetPage.classList.add('active');
    if (targetNav)  targetNav.classList.add('active');
})();

// ================================================================
// LOADER
// ================================================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
            bootstrapApp();
        }, 700);
    }, 2400);
});

function bootstrapApp() {
    initFeaturedDestinations();

    // Determine which page was restored synchronously
    const savedPage = localStorage.getItem('travio-active-page') || 'dashboard';
    const targetPage = pages[savedPage] ? savedPage : 'dashboard';

    // Silently init the restored page's content (no visual nav switch needed,
    // restorePageInstantly() already set the correct active classes)
    if (!pages[targetPage].init) {
        pages[targetPage].init = true;
        switch (targetPage) {
            case 'photos':  initPhotoGallery(); break;
            case 'videos':  initVideoGallery(); break;
            case 'trips':   initTrips(); break;
            case 'globe':   initGlobe(); break;
        }
    }

    if (targetPage === 'dashboard') {
        if (!statsAnimated) { animateStats(); statsAnimated = true; }
    }
}

// ================================================================
// NAVIGATION ROUTER
// ================================================================
const pages = {
    dashboard: { el: null, init: false },
    globe:     { el: null, init: false },
    photos:    { el: null, init: false },
    videos:    { el: null, init: false },
    trips:     { el: null, init: false },
    services:  { el: null, init: false },
    about:     { el: null, init: false },
    contact:   { el: null, init: false },
};

// Cache page elements
Object.keys(pages).forEach(k => {
    pages[k].el = document.getElementById('page-' + k);
});

// Page display names for top navbar
const PAGE_TITLES = {
    dashboard: 'Dashboard',
    globe:     'Explore Globe',
    photos:    'Photo Gallery',
    videos:    'Video Gallery',
    trips:     'My Trips',
    services:  'Services',
    about:     'About Me',
    contact:   'Contact',
};

function navigateTo(pageKey) {
    if (!pages[pageKey]) return;

    // Deactivate all
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    // Activate target page & nav
    pages[pageKey].el.classList.add('active');
    const navEl = document.querySelector('[data-page="' + pageKey + '"]');
    if (navEl) navEl.classList.add('active');

    // Scroll to top
    document.getElementById('mainContent').scrollTop = 0;

    // Close mobile sidebar
    closeMobileSidebar();

    // Save active page to localStorage so refresh restores it
    localStorage.setItem('travio-active-page', pageKey);

    // Lazy-init page content
    if (!pages[pageKey].init) {
        pages[pageKey].init = true;
        switch (pageKey) {
            case 'photos':  initPhotoGallery(); break;
            case 'videos':  initVideoGallery(); break;
            case 'trips':   initTrips(); break;
            case 'globe':   initGlobe(); break;
        }
    }

    // Animate stats when revisiting dashboard
    if (pageKey === 'dashboard' && !statsAnimated) {
        animateStats();
        statsAnimated = true;
    }
}

// Bind nav clicks
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(item.getAttribute('data-page'));
    });
});

// ================================================================
// SIDEBAR TOGGLE
// ================================================================
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

document.getElementById('sidebarToggle').addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

// Mobile
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    sidebar.classList.add('mobile-open');
    sidebarOverlay.classList.add('active');
});

sidebarOverlay.addEventListener('click', closeMobileSidebar);

function closeMobileSidebar() {
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');
}



// ================================================================
// STATS COUNTER ANIMATION
// ================================================================
function animateStats() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const isLarge = target >= 100;
        let current = 0;
        const dur = 1800;
        const steps = 60;
        const increment = target / steps;
        let frame = 0;

        const tick = () => {
            frame++;
            current = Math.min(current + increment, target);
            el.textContent = Math.floor(current) + (isLarge ? '+' : '');
            if (frame < steps) requestAnimationFrame(tick);
            else el.textContent = target + (isLarge ? '+' : '');
        };
        setTimeout(() => requestAnimationFrame(tick), Math.random() * 400);
    });
}

// ================================================================
// FEATURED DESTINATIONS (Dashboard)
// ================================================================
function initFeaturedDestinations() {
    const grid = document.getElementById('featuredDestinations');
    if (!grid) return;
    const featured = PLACES.filter(p => p.featured).slice(0, 6);
    grid.innerHTML = featured.map(p => destCardHTML(p)).join('');
}

function destCardHTML(p) {
    return `
    <div class="dest-card" onclick="navigateTo('trips')" title="${p.name}">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80'">
        <div class="dest-overlay">
            <div class="dest-region">${p.region}</div>
            <div class="dest-name">${p.name}</div>
            <div class="dest-tagline">${p.description.slice(0, 60)}…</div>
        </div>
    </div>`;
}

// ================================================================
// PHOTO GALLERY
// ================================================================
function initPhotoGallery() {
    currentLBSet = [...PLACES];
    renderPhotos(PLACES);

    document.getElementById('photoFilters').addEventListener('click', e => {
        if (!e.target.classList.contains('filter-btn')) return;
        document.querySelectorAll('#photoFilters .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const filter = e.target.getAttribute('data-filter');
        const filtered = filter === 'all' ? PLACES : PLACES.filter(p => p.category === filter);
        currentLBSet = [...filtered];
        renderPhotos(filtered);
    });
}

function renderPhotos(list) {
    const grid = document.getElementById('photoGrid');
    grid.innerHTML = list.map((p, i) => `
        <div class="photo-item" onclick="openLightbox(${i})" data-cat="${p.category}">
            <img src="${p.image}" alt="${p.name}" loading="lazy"
                 onerror="this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80'">
            <div class="photo-hover"><i class="fas fa-expand"></i></div>
            <div class="photo-label">
                <div class="photo-label-name">${p.name}</div>
                <div class="photo-label-region">${p.region}</div>
            </div>
        </div>
    `).join('');
}

// ================================================================
// LIGHTBOX
// ================================================================
function openLightbox(idx) {
    currentLBIndex = idx;
    updateLightbox();
    document.getElementById('lightbox').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function updateLightbox() {
    const item = currentLBSet[currentLBIndex];
    if (!item) return;
    const img = document.getElementById('lbImg');
    img.src = item.image;
    img.alt = item.name;
    document.getElementById('lbCaption').textContent = `${item.name} — ${item.region}`;
    document.getElementById('lbCounter').textContent = `${currentLBIndex + 1} / ${currentLBSet.length}`;
}

function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
    document.body.style.overflow = '';
}

document.getElementById('lbPrev').addEventListener('click', () => {
    currentLBIndex = (currentLBIndex - 1 + currentLBSet.length) % currentLBSet.length;
    updateLightbox();
});
document.getElementById('lbNext').addEventListener('click', () => {
    currentLBIndex = (currentLBIndex + 1) % currentLBSet.length;
    updateLightbox();
});
document.addEventListener('keydown', e => {
    if (document.getElementById('lightbox').classList.contains('hidden')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  document.getElementById('lbPrev').click();
    if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
});

// ================================================================
// VIDEO GALLERY
// ================================================================
function initVideoGallery() {
    const grid = document.getElementById('videoGrid');
    grid.innerHTML = VIDEOS.map(v => `
        <div class="video-card">
            <div class="video-thumb">
                <img src="${v.thumbnail}" alt="${v.title}" loading="lazy"
                     onerror="this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=700&q=80'">
                <div class="video-play">
                    <div class="play-btn"><i class="fas fa-play"></i></div>
                </div>
                <div class="video-duration">${v.duration}</div>
            </div>
            <div class="video-body">
                <div class="video-cat">${v.category}</div>
                <div class="video-title">${v.title}</div>
                <div class="video-meta">📍 ${v.location}</div>
            </div>
        </div>
    `).join('');
}

// ================================================================
// TRIPS GRID
// ================================================================
function initTrips() {
    const grid = document.getElementById('tripsGrid');
    grid.innerHTML = PLACES.map(p => `
        <div class="trip-card">
            <div class="trip-img">
                <img src="${p.image}" alt="${p.name}" loading="lazy"
                     onerror="this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80'">
            </div>
            <div class="trip-body">
                <div class="trip-region">${p.region}</div>
                <div class="trip-name">${p.name}</div>
                <div class="trip-desc">${p.description}</div>
                <div class="trip-tags">
                    ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ================================================================
// ================================================================
// MAP
// ================================================================
function initGlobe() {
    if (globeReady) return;
    globeReady = true;

    const container = document.getElementById('globeCanvas');
    if (!container || typeof L === 'undefined') {
        container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:rgba(255,255,255,0.5);font-size:16px;">Map loading failed. Please check internet connection.</div>';
        return;
    }

    // Clear content
    container.innerHTML = '';

    // Initialize Map centered on Pakistan (Naran/Hunza region)
    mapInstance = L.map(container, {
        center: [34.5, 73.8],
        zoom: 6.5,
        zoomControl: false
    });

    // Add zoom control
    L.control.zoom({
        position: 'bottomright'
    }).addTo(mapInstance);

    // Apply tiles based on active theme
    const isLight = document.body.classList.contains('light-mode');
    const tileUrl = isLight 
        ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

    mapTilesTracker = L.tileLayer(tileUrl, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(mapInstance);

    // Populate markers
    PLACES.forEach(p => {
        const markerHtml = `
            <div class="custom-map-marker">
                <div class="marker-pulse"></div>
                <div class="marker-dot"></div>
            </div>
        `;
        
        const customIcon = L.divIcon({
            html: markerHtml,
            className: 'custom-leaflet-icon',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        const marker = L.marker([p.lat, p.lng], { icon: customIcon }).addTo(mapInstance);

        // Bind Popup (opens next to marker on click, has close button)
        const tagsHtml = p.tags.map(t => `<span class="mp-tag">${t}</span>`).join('');
        const popupHtml = `
            <div class="map-popup">
                <div class="mp-header">
                    <div class="mp-icon">📍</div>
                    <div>
                        <div class="mp-name">${p.name}</div>
                        <div class="mp-region">${p.region}</div>
                    </div>
                </div>
                <p class="mp-desc">${p.description}</p>
                <div class="mp-tags">${tagsHtml}</div>
                <button class="mp-trip-btn" onclick="navigateTo('trips')"><i class="fas fa-map-marked-alt"></i> View Trip</button>
            </div>
        `;
        marker.bindPopup(popupHtml, {
            offset: [0, -14],
            maxWidth: 260,
            className: 'travio-popup'
        });
        marker.on('click', () => {
            mapInstance.panTo([p.lat, p.lng], { animate: true });
        });
    });
}

// showGlobeInfo is no longer used — popups handle info display directly

// ================================================================
// CONTACT FORM
// ================================================================
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const success = document.getElementById('formSuccess');

    // Validate
    const name = document.getElementById('fName').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const msg = document.getElementById('fMessage').value.trim();
    if (!name || !email || !msg) return;

    // Loading state
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    // Simulate send (replace with real backend/Firebase later)
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        success.classList.remove('hidden');
        this.reset();

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            btn.disabled = false;
            success.classList.add('hidden');
        }, 5000);
    }, 1600);
});

// ================================================================
// GLOBE TAG HELPER (reuse tag style)
// ================================================================
function tagHTML(text) {
    return `<span class="tag">${text}</span>`;
}

// ================================================================
// INIT ON DOM READY (fallback)
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Only mark dashboard nav active if no other page was restored
    const saved = localStorage.getItem('travio-active-page');
    if (!saved || saved === 'dashboard') {
        const dashNav = document.querySelector('[data-page="dashboard"]');
        if (dashNav) dashNav.classList.add('active');
    }
});

// ================================================================
// THEME TOGGLE — Dark / Light Mode
// Sidebar stays permanently dark in BOTH modes.
// ================================================================
(function initTheme() {
    const toggle  = document.getElementById('themeToggle');
    if (!toggle) return;

    // Apply theme to <body>
    function applyTheme(isLight) {
        if (isLight) {
            document.body.classList.add('light-mode');
            toggle.checked = true;
        } else {
            document.body.classList.remove('light-mode');
            toggle.checked = false;
        }
    }

    // Load saved preference (default = dark)
    const saved = localStorage.getItem('travio-theme');
    applyTheme(saved === 'light');

    // Listen for toggle changes
    toggle.addEventListener('change', () => {
        const isLight = toggle.checked;
        applyTheme(isLight);
        localStorage.setItem('travio-theme', isLight ? 'light' : 'dark');
        
        // Update Leaflet map tile layer url dynamically if initialized
        if (mapInstance && mapTilesTracker) {
            const nextUrl = isLight 
                ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
                : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
            mapTilesTracker.setUrl(nextUrl);
        }
    });
})();

// ================================================================
// ABOUT PROFILE PHOTO UPLOAD
// ================================================================
(function initProfilePhotoUpload() {
    const photoInput = document.getElementById('aboutPhotoInput');
    const photoPlaceholder = document.getElementById('aboutPhotoPlaceholder');
    if (!photoInput || !photoPlaceholder) return;

    // Load saved photo from localStorage if it exists
    const savedPhoto = localStorage.getItem('travio-profile-photo');
    if (savedPhoto) {
        applyProfilePhoto(savedPhoto);
    }

    photoPlaceholder.addEventListener('click', () => {
        photoInput.click();
    });

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const dataUrl = event.target.result;
                applyProfilePhoto(dataUrl);
                localStorage.setItem('travio-profile-photo', dataUrl);
            };
            reader.readAsDataURL(file);
        }
    });

    function applyProfilePhoto(dataUrl) {
        photoPlaceholder.style.backgroundImage = `url(${dataUrl})`;
        photoPlaceholder.style.backgroundSize = 'cover';
        photoPlaceholder.style.backgroundPosition = 'center';
        photoPlaceholder.style.borderStyle = 'solid';
        photoPlaceholder.style.borderColor = 'var(--border-blue)';
        photoPlaceholder.classList.add('has-image');
        
        // Hide initial placeholders
        Array.from(photoPlaceholder.children).forEach(child => {
            child.style.display = 'none';
        });
    }
})();
