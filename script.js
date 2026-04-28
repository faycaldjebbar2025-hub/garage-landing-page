// =====================
// MOBILE MENU
// =====================
function openMenu() {
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
        drawer.classList.add('active');
        overlay.classList.add('active');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

function closeMenu() {
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {

    // =====================
    // TABS
    // =====================
    const tabs = document.querySelectorAll('.tab-link');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(tab.getAttribute('data-tab'));
            if (target) target.classList.add('active');
        });
    });

    // =====================
    // MOBILE MENU TOGGLE
    // =====================
    const menuToggle = document.getElementById('menuToggle');
    const drawerClose = document.getElementById('drawerClose');
    const drawerOverlay = document.getElementById('drawerOverlay');

    if (menuToggle) menuToggle.addEventListener('click', openMenu);
    if (drawerClose) drawerClose.addEventListener('click', closeMenu);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);

    // Close drawer on drawer nav link click
    document.querySelectorAll('.drawer-link, .drawer-btn').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close drawer on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // =====================
    // TAB FADE INDICATOR
    // Show right-fade only when tabs overflow (mobile)
    // =====================
    const tabList = document.querySelector('.tab-list');
    const tabWrapper = document.querySelector('.tab-list-wrapper');

    function checkTabOverflow() {
        if (!tabList || !tabWrapper) return;
        const isOverflowing = tabList.scrollWidth > tabList.clientWidth;
        tabWrapper.style.setProperty('--show-fade', isOverflowing ? '1' : '0');
        // Update ::after visibility via class
        if (isOverflowing) {
            tabWrapper.classList.add('tabs-overflow');
        } else {
            tabWrapper.classList.remove('tabs-overflow');
        }
    }

    checkTabOverflow();
    window.addEventListener('resize', checkTabOverflow);

    // Hide fade when scrolled to end of tab list
    if (tabList) {
        tabList.addEventListener('scroll', () => {
            const atEnd = tabList.scrollLeft + tabList.clientWidth >= tabList.scrollWidth - 10;
            if (atEnd) {
                tabWrapper.classList.remove('tabs-overflow');
            } else {
                checkTabOverflow();
            }
        });
    }

});