document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Add any specific functionality for navigation link clicks here
            console.log(`Navigating to ${this.getAttribute('href')}`);
        });
    });

    // E-Waste Popup Feature
    const ewasteBtn = document.getElementById('ewaste-popup-btn');
    const ewastePopup = document.getElementById('ewaste-popup');
    const ewasteClose = document.getElementById('ewaste-popup-close');

    if (ewasteBtn && ewastePopup && ewasteClose) {
        ewasteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            ewastePopup.classList.add('active');
        });
        ewasteClose.addEventListener('click', function() {
            ewastePopup.classList.remove('active');
        });
        window.addEventListener('click', function(e) {
            if (e.target === ewastePopup) {
                ewastePopup.classList.remove('active');
            }
        });
    }
        // Impact counter animation
        const devicesRecycled = document.getElementById('devices-recycled');
        const ewasteDiverted = document.getElementById('ewaste-diverted');
        setTimeout(() => {
            if (devicesRecycled) devicesRecycled.textContent = '2,500';
            if (ewasteDiverted) ewasteDiverted.textContent = '1,500';
        }, 2000);
    });

// --- Search Suggestion Feature ---
const barangays = [
    // Davao City barangays (sample)
    "Barangay 1-A", "Barangay 2-A", "Barangay 3-A", "Barangay 4-A", "Barangay 5-A", "Barangay 6-A", "Barangay 7-A", "Barangay 8-A", "Barangay 9-A", "Barangay 10-B", "Barangay 11-B", "Barangay 12-B", "Barangay 13-B", "Barangay 14-B", "Barangay 15-G", "Barangay 16-B", "Barangay 17-B", "Barangay 18-B", "Barangay 19-B", "Barangay 20-B", "Barangay 21-C", "Barangay 22-C", "Barangay 23-F", "Barangay 24-B", "Barangay 25-B", "Barangay 26-C", "Barangay 27-C", "Barangay 28-C", "Barangay 29-C", "Barangay 30-C", "Barangay 31-D", "Barangay 32-D", "Barangay 33-D", "Barangay 34-D", "Barangay 35-D", "Barangay 36-D", "Barangay 37-D", "Barangay 38-D", "Barangay 39-D", "Barangay 40-D", "Barangay 41-D", "Barangay 42-D", "Barangay 43-D", "Barangay 44-D", "Barangay 45-D", "Barangay 46-D", "Barangay 47-D", "Barangay 48-D", "Barangay 49-D", "Barangay 50-D", "Barangay 51-D", "Barangay 52-D", "Barangay 53-D", "Barangay 54-D", "Barangay 55-D", "Barangay 56-D", "Barangay 57-D", "Barangay 58-D", "Barangay 59-D", "Barangay 60-D", "Barangay 61-D", "Barangay 62-D", "Barangay 63-D", "Barangay 64-D", "Barangay 65-D", "Barangay 66-D", "Barangay 67-D", "Barangay 68-D", "Barangay 69-D", "Barangay 70-D", "Barangay 71-D", "Barangay 72-D", "Barangay 73-D", "Barangay 74-D", "Barangay 75-D", "Barangay 76-D", "Barangay 77-D", "Barangay 78-D", "Barangay 79-D", "Barangay 80-D",
    // Davao City districts
    "Agdao", "Buhangin", "Talomo", "Toril", "Sasa", "Bunawan", "Calinan", "Marilog", "Paquibato", "Tugbok", "Poblacion", "Davao City", "Mandug", "Catalunan Grande", "Catalunan Pequeño", "Bago Oshiro", "Bajada", "Bangkal", "Bucana", "Carmen", "Glan", "Lizada", "Magtuod", "Matina", "Mintal", "Pangyan", "Puan", "Sampaguita Village", "Talomo Proper", "Tibungco", "Piapi Boulevard", "Toril Proper", "V. Mapa", "Waan", "Agdao Proper", "Buhangin Proper", "Calinan Proper", "Marilog Proper", "Paquibato Proper", "Tugbok Proper", "Sandawa", "Bunawan Proper", "Sasa Proper", "Toril Proper", "Tugbok Proper", "Bugac Maa",
    // Other major Mindanao cities
    "Cagayan de Oro", "Iligan City", "Butuan City", "Zamboanga City", "General Santos City", "Cotabato City", "Tagum City", "Kidapawan City", "Malaybalay City", "Dipolog City", "Pagadian City", "Ozamiz City", "Digos City", "Panabo City", "Koronadal City", "Valencia City", "Surigao City", "Bislig City", "Tacurong City", "Gingoog City", "Mati City", "Polomolok", "Isulan", "San Francisco (Agusan del Sur)", "Midsayap", "Marawi City", "Jolo", "Tandag City", "Davao Occidental", "Davao del Norte", "Davao de Oro", "Davao del Sur",
    // Sample barangays from other cities
    "Barangay Carmen (Cagayan de Oro)", "Barangay Lapasan (Cagayan de Oro)", "Barangay Balulang (Cagayan de Oro)", "Barangay Poblacion (Butuan)", "Barangay San Roque (Zamboanga City)", "Barangay Tetuan (Zamboanga City)", "Barangay Fatima (General Santos)", "Barangay Lagao (General Santos)", "Barangay Rosary Heights (Cotabato City)", "Barangay Bagumbayan (Tagum City)", "Barangay Amas (Kidapawan City)", "Barangay Sumpong (Malaybalay City)", "Barangay Sta. Cruz (Dipolog City)", "Barangay Balangasan (Pagadian City)", "Barangay Carmen (Ozamiz City)", "Barangay San Jose (Digos City)", "Barangay New Visayas (Panabo City)", "Barangay Zone III (Koronadal City)", "Barangay Poblacion (Valencia City)", "Barangay Washington (Surigao City)", "Barangay Mangagoy (Bislig City)", "Barangay Poblacion (Tacurong City)", "Barangay 19 (Gingoog City)", "Barangay Central (Mati City)", "Barangay Cannery Site (Polomolok)", "Barangay Kalawag (Isulan)", "Barangay 1 (San Francisco)", "Barangay Poblacion (Midsayap)", "Barangay Banggolo (Marawi City)", "Barangay Asturias (Jolo)", "Barangay Bag-ong Lungsod (Tandag City)"
];

const searchInput = document.getElementById('search');
let suggestionBox;

// Create suggestion box
function createSuggestionBox() {
    suggestionBox = document.createElement('div');
    suggestionBox.className = 'suggestion-box';
    suggestionBox.style.position = 'absolute';
    suggestionBox.style.background = '#fff';
    suggestionBox.style.border = '1px solid #e0f2e9';
    suggestionBox.style.width = searchInput.offsetWidth + 'px';
    suggestionBox.style.maxHeight = '180px';
    suggestionBox.style.overflowY = 'auto';
    suggestionBox.style.zIndex = '100';
    suggestionBox.style.top = (searchInput.offsetTop + searchInput.offsetHeight) + 'px';
    suggestionBox.style.left = searchInput.offsetLeft + 'px';
    suggestionBox.style.borderRadius = '8px';
    suggestionBox.style.boxShadow = '0 2px 8px rgba(33,150,83,0.08)';
    suggestionBox.style.fontSize = '1rem';
    suggestionBox.style.padding = '4px 0';
    searchInput.parentNode.appendChild(suggestionBox);
}

const mapIframe = document.getElementById('map-iframe');

function getMapSrc(location) {
    // Use Google Maps search query for the location
    const query = encodeURIComponent(location + ', Mindanao, Philippines');
    return `https://www.google.com/maps?q=${query}&output=embed`;
}

function showSuggestions(value) {
    if (!suggestionBox) createSuggestionBox();
    suggestionBox.innerHTML = '';
    if (!value) {
        suggestionBox.style.display = 'none';
        return;
    }
    const matches = barangays.filter(b => b.toLowerCase().includes(value.toLowerCase()));
    if (matches.length === 0) {
        suggestionBox.style.display = 'none';
        return;
    }
    matches.forEach(match => {
        const item = document.createElement('div');
        item.textContent = match;
        item.style.padding = '8px 16px';
        item.style.cursor = 'pointer';
        item.style.color = '#219653';
        item.onmouseover = () => item.style.background = '#eafaf1';
        item.onmouseout = () => item.style.background = '#fff';
        item.onclick = () => {
            searchInput.value = match;
            suggestionBox.style.display = 'none';
            // Update map location
            mapIframe.src = getMapSrc(match);
        };
        suggestionBox.appendChild(item);
    });
    suggestionBox.style.display = 'block';
}

searchInput.addEventListener('input', function() {
    showSuggestions(this.value);
});

document.addEventListener('click', function(e) {
    if (suggestionBox && !suggestionBox.contains(e.target) && e.target !== searchInput) {
        suggestionBox.style.display = 'none';
    }
});

// Position suggestion box on window resize
window.addEventListener('resize', function() {
    if (suggestionBox) {
        suggestionBox.style.width = searchInput.offsetWidth + 'px';
        suggestionBox.style.left = searchInput.offsetLeft + 'px';
        suggestionBox.style.top = (searchInput.offsetTop + searchInput.offsetHeight) + 'px';
    }
});

// Simple slider logic
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const leftArrow = document.querySelector('.slider-arrow-left');
    const rightArrow = document.querySelector('.slider-arrow-right');
    let current = 0;
    let interval;

    // Create dots
    slides.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        if(idx === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showSlide(idx));
        dotsContainer.appendChild(dot);
    });
    const dots = document.querySelectorAll('.slider-dot');

    function showSlide(idx) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = idx;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function nextSlide() {
        showSlide((current + 1) % slides.length);
    }

    function prevSlide() {
        showSlide((current - 1 + slides.length) % slides.length);
    }

    // Auto-slide every 5 seconds (slower)
    function startInterval() {
        interval = setInterval(nextSlide, 5000);
    }
    function stopInterval() {
        clearInterval(interval);
    }
    startInterval();

    // Pause on hover
    document.querySelector('.slider-container').addEventListener('mouseenter', stopInterval);
    document.querySelector('.slider-container').addEventListener('mouseleave', startInterval);

    // Arrow navigation
    leftArrow.addEventListener('click', () => {
        prevSlide();
        stopInterval();
        startInterval();
    });
    rightArrow.addEventListener('click', () => {
        nextSlide();
        stopInterval();
        startInterval();
    });
});

// FAQ Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion functionality
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = this.parentElement;
            item.classList.toggle('active');
        });
    });
});