const adminSidebar = document.getElementById('sidebar');
const adminOverlay = document.getElementById('sidebarOverlay');
const adminMenuButton = document.getElementById('menuBtn');

function closeAdminSidebar() {
    adminSidebar?.classList.add('-translate-x-full');
    adminOverlay?.classList.add('hidden');
}

adminMenuButton?.addEventListener('click', () => {
    adminSidebar?.classList.remove('-translate-x-full');
    adminOverlay?.classList.remove('hidden');
});

adminOverlay?.addEventListener('click', closeAdminSidebar);
adminSidebar?.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', closeAdminSidebar);
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAdminSidebar();
});

const recordSearch = document.getElementById('recordSearch');
if (recordSearch) {
    const rows = [...document.querySelectorAll('.record-row')];
    const emptyState = document.getElementById('emptyState');
    const recordCount = document.getElementById('recordCount');
    recordSearch.addEventListener('input', () => {
        const query = recordSearch.value.trim().toLocaleLowerCase();
        let visibleCount = 0;
        rows.forEach((row) => {
            const visible = row.textContent.toLocaleLowerCase().includes(query);
            row.classList.toggle('hidden', !visible);
            if (visible) visibleCount += 1;
        });
        if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
        if (recordCount) recordCount.textContent = String(visibleCount);
    });
}
