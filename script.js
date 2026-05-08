function showPage(pageId) {
    // Barcha sahifalarni yashirish
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Tanlangan sahifani ko'rsatish
    const activePage = document.getElementById(pageId);
    activePage.classList.add('active');

    // Menyu yopilishi yoki boshqa effektlar (ixtiyoriy)
}

// Sahifa yuklanganda birinchi bo'lib 'home' ko'rinsin
window.onload = () => {
    showPage('home');
};