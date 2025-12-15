// =================================================================
// THEME SWITCHING LOGIC (Copied from your original script.js)
// =================================================================
function setTheme(category) {
    const root = document.documentElement.style;
    let primaryColor, secondaryColor, backgroundGradient;

    switch (category) {
        case 'devotional':
            primaryColor = '#ff9100'; secondaryColor = '#e65100'; 
            backgroundGradient = 'radial-gradient(circle at top right, #331a00 0%, #000000 100%)';
            break;
        case 'romantic':
            primaryColor = '#ff3333'; secondaryColor = '#8b0000'; 
            backgroundGradient = 'radial-gradient(circle at top right, #5c0000 0%, #000000 100%)';
            break;
        case 'solo':
            primaryColor = '#4a90e2'; secondaryColor = '#2d689b'; 
            backgroundGradient = 'radial-gradient(circle at top right, #0a1f44 0%, #000000 100%)';
            break;
        case 'adventurous':
            primaryColor = '#a0522d'; secondaryColor = '#8b4513'; 
            backgroundGradient = 'radial-gradient(circle at top right, #382414 0%, #000000 100%)';
            break;
        case 'family':
            primaryColor = '#4caf50'; secondaryColor = '#388e3c'; 
            backgroundGradient = 'radial-gradient(circle at top right, #1a331a 0%, #000000 100%)';
            break;
        default: // devotional as default
            primaryColor = '#ff9100'; secondaryColor = '#e65100'; 
            backgroundGradient = 'radial-gradient(circle at top right, #331a00 0%, #000000 100%)';
            break;
    }

    root.setProperty('--primary-color', primaryColor);
    root.setProperty('--secondary-color', secondaryColor);
    root.setProperty('--background-gradient', backgroundGradient);
}

// =================================================================
// CATEGORY FILTERING LOGIC
// =================================================================
function setupCategoryFilter() {
    const categories = ['devotional', 'romantic', 'family']; 
    const filterContainer = document.getElementById('category-filter');
    const hotelSections = document.querySelectorAll('.hotel-category-section');

    // 1. Generate Filter Buttons
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'dest-btn';
        button.setAttribute('data-category', category);
        
        // Simple capitalization for display
        const displayText = category.charAt(0).toUpperCase() + category.slice(1);
        button.textContent = `${displayText} Hotels`;

        // Set 'devotional' as active by default
        if (category === 'devotional') {
            button.classList.add('active');
        }

        button.addEventListener('click', () => filterHotels(category));
        filterContainer.appendChild(button);
    });

    // 2. Filter Function
    function filterHotels(selectedCategory) {
        // Update button active state
        document.querySelectorAll('.dest-btn').forEach(btn => {
            if (btn.getAttribute('data-category') === selectedCategory) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Toggle sections visibility
        hotelSections.forEach(section => {
            if (section.id === `${selectedCategory}-hotels`) {
                section.classList.remove('hidden');
            } else {
                section.classList.add('hidden');
            }
        });
    }
}


// =================================================================
// INITIAL PAGE LOAD
// =================================================================
window.onload = () => {
    // 1. Initialize Default Theme (e.g., devotional)
    setTheme('devotional');
    
    // 2. Setup Theme Switcher links in the header
    document.querySelectorAll('.theme-selector').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const theme = e.currentTarget.getAttribute('data-theme');
            setTheme(theme);
        });
    });

    // 3. Setup Hotel Category Filters
    setupCategoryFilter();
};