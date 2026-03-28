// Load navbar & footer
function loadHTML(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
            // Initialize search after navbar loads
            setTimeout(initSearchFunctionality, 100);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    loadHTML("navbar", "navbar.html");
    loadHTML("footer", "footer.html");

    // Mobile menu logic (after load)
    document.addEventListener("click", function (e) {
        const hamburger = document.querySelector('.nav-hamburger');
        const navLinks = document.querySelector('.nav-links');

        if (!hamburger || !navLinks) return;

        if (hamburger.contains(e.target)) {
            navLinks.classList.toggle("show");
        } else if (!navLinks.contains(e.target)) {
            navLinks.classList.remove("show");
        }
    });
});

// SEARCH FUNCTIONALITY
function initSearchFunctionality() {
    const searchBtn = document.querySelector(".search-btn");
    const overlay = document.getElementById("searchOverlay");
    const input = document.getElementById("searchInput");
    const searchResultsContainer = document.getElementById("searchResultsContainer");
    const defaultContent = document.getElementById("defaultContent");
    const categoryBox = document.getElementById("categoryResults");
    
    if (!searchBtn || !overlay) {
        console.log("Search elements not found - retrying...");
        setTimeout(initSearchFunctionality, 100);
        return;
    }

    // Product data
    const allProducts = [
        /* ================= PENDA ================= */
        { name: "Sihori Mawa Penda", price: 320, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Kesar Mawa Penda", price: 360, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Elaichi Penda", price: 340, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Pure Ghee Penda", price: 380, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Dry Fruit Penda", price: 420, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Milk Penda", price: 300, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Desi Ghee Penda", price: 390, weight: "kg", cat: "penda", img: "img/penda.jpg" },
        { name: "Royal Penda", price: 450, weight: "kg", cat: "penda", img: "img/penda.jpg" },

        /* ================= MITHAI ================= */
        { name: "Kaju Katli", price: 880, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Magas", price: 420, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Mohanthal", price: 460, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Milk Barfi", price: 520, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Malai Barfi", price: 540, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Kalakand", price: 500, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Besan Ladoo", price: 400, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },
        { name: "Motichoor Ladoo", price: 450, weight: "kg", cat: "mithai", img: "img/mithai.jpg" },

        /* ================= DAIRY ================= */
        { name: "Pure Desi Ghee", price: 650, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Fresh White Butter", price: 520, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Farm Fresh Milk", price: 70, weight: "ltr", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Homemade Curd", price: 90, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Fresh Paneer", price: 420, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Buttermilk", price: 50, weight: "ltr", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Malai", price: 380, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },
        { name: "Khoya", price: 450, weight: "kg", cat: "dairy", img: "img/dairy.jpg" },

        /* ================= NAMKEEN ================= */
        { name: "Bhavnagari Gathiya", price: 300, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Tikha Gathiya", price: 220, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Sev Mamra", price: 180, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Farsan Mix", price: 260, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Masala Sev", price: 230, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Butter Chakli", price: 290, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Premium Farsan", price: 320, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },
        { name: "Festival Namkeen Mix", price: 350, weight: "kg", cat: "namkeen", img: "img/namkeen.jpg" },

        /* ================= SHREEKHAND ================= */
        { name: "Kesar Shreekhand", price: 380, weight: "kg", cat: "shreekhand", img: "img/shreekhand.jpg" },
        { name: "Elaichi Shreekhand", price: 360, weight: "kg", cat: "shreekhand", img: "img/shreekhand.jpg" },
        { name: "Mango Shreekhand", price: 420, weight: "kg", cat: "shreekhand", img: "img/shreekhand.jpg" },
        { name: "Dry Fruit Shreekhand", price: 460, weight: "kg", cat: "shreekhand", img: "img/shreekhand.jpg" },
        { name: "Traditional Shreekhand", price: 350, weight: "kg", cat: "shreekhand", img: "img/shreekhand.jpg" }
    ];

    // Default categories (always shown)
    const defaultCategories = [
        { 
            name: "All", 
            cat: "all", 
            img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&auto=format&fit=crop",
            count: allProducts.length
        },
        { 
            name: "Sweets", 
            cat: "sweets", 
            img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&auto=format&fit=crop",
            count: allProducts.filter(p => ['penda', 'mithai', 'shreekhand'].includes(p.cat)).length
        },
        { 
            name: "Namkeen", 
            cat: "namkeen", 
            img: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&auto=format&fit=crop",
            count: allProducts.filter(p => p.cat === 'namkeen').length
        }
    ];

    /* OPEN SEARCH */
    searchBtn.addEventListener("click", () => {
        overlay.classList.add("show");
        input.focus();
        showDefaultContent();
    });

    /* CLOSE SEARCH */
    overlay.addEventListener("click", e => {
        if (e.target === overlay) {
            overlay.classList.remove("show");
            clearSearch();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('show')) {
            overlay.classList.remove("show");
            clearSearch();
        }
    });

    /* CLEAR SEARCH */
    function clearSearch() {
        input.value = "";
        showDefaultContent();
    }

    /* SHOW DEFAULT CONTENT (no search) */
    function showDefaultContent() {
        if (searchResultsContainer && defaultContent) {
            searchResultsContainer.innerHTML = "";
            defaultContent.style.display = "block";
            renderDefaultCategories();
        }
    }

    /* HIDE DEFAULT CONTENT (when searching) */
    function hideDefaultContent() {
        if (defaultContent) {
            defaultContent.style.display = "none";
        }
    }

    /* LIVE SEARCH */
    input.addEventListener("input", debounce(() => {
        const query = input.value.trim().toLowerCase();
        
        if (query === "") {
            showDefaultContent();
            return;
        }

        // Hide default content
        hideDefaultContent();

        // Filter products
        const results = allProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.cat.toLowerCase().includes(query)
        );

        // Render search results
        renderSearchResults(results, query);
    }, 200));

    /* RENDER SEARCH RESULTS */
    function renderSearchResults(products, query) {
        if (!searchResultsContainer) return;
        
        searchResultsContainer.innerHTML = "";
        
        if (products.length === 0) {
            searchResultsContainer.innerHTML = `
                <div class="products-section">
                    <div class="section-header">
                        <div class="section-title">Products</div>
                        <div class="results-count">0 results</div>
                    </div>
                    <div class="no-results">
                        <i class="fas fa-search"></i>
                        <p>No results for "${query}"</p>
                    </div>
                </div>
                
                <div class="section-separator"></div>
                
                <div class="categories-section">
                    <div class="section-header">
                        <div class="section-title">Categories</div>
                    </div>
                    ${renderDefaultCategoriesHTML()}
                </div>
            `;
            return;
        }
        
        // Create products section
        let productsHTML = `
            <div class="products-section">
                <div class="section-header">
                    <div class="section-title">Products</div>
                    <div class="results-count">${products.length} ${products.length === 1 ? 'result' : 'results'}</div>
                </div>
                <div class="product-list">
        `;
        
        products.forEach(p => {
            productsHTML += `
                <div class="product-item" onclick="window.location.href='productt.html?cat=${p.cat}'">
                    <img src="${p.img}" class="product-image" alt="${p.name}" onerror="this.src='https://via.placeholder.com/50?text=${p.name.substring(0,1)}'">
                    <div class="product-info">
                        <div class="product-name">${p.name}</div>
                        <div class="product-category">${getCategoryDisplay(p.cat)}</div>
                    </div>
                    <div class="product-price">₹${p.price}/${p.weight}</div>
                </div>
            `;
        });
        
        productsHTML += `
                </div>
            </div>
            
            <div class="section-separator"></div>
            
            <div class="categories-section">
                <div class="section-header">
                    <div class="section-title">Categories</div>
                </div>
                ${renderDefaultCategoriesHTML()}
            </div>
        `;
        
        searchResultsContainer.innerHTML = productsHTML;
        
        // Auto scroll products if many
        const productList = searchResultsContainer.querySelector('.product-list');
        if (productList && productList.scrollHeight > productList.clientHeight) {
            productList.scrollTop = 0;
        }
    }

    /* RENDER DEFAULT CATEGORIES (for category box) */
    function renderDefaultCategories() {
        if (!categoryBox) return;
        
        categoryBox.innerHTML = "";
        
        defaultCategories.forEach(c => {
            categoryBox.innerHTML += `
                <div class="category-item" onclick="window.location.href='productt.html?cat=${c.cat}'">
                    <img src="${c.img}" class="category-image" alt="${c.name}" onerror="this.src='https://via.placeholder.com/50?text=${c.name.substring(0,1)}'">
                    <div class="category-info">
                        <div class="category-name">${c.name}</div>
                        <div class="category-count">${c.count} products</div>
                    </div>
                </div>
            `;
        });
    }

    /* RENDER DEFAULT CATEGORIES HTML (for search results) */
    function renderDefaultCategoriesHTML() {
        let html = '';
        defaultCategories.forEach(c => {
            html += `
                <div class="category-item" onclick="window.location.href='productt.html?cat=${c.cat}'">
                    <img src="${c.img}" class="category-image" alt="${c.name}" onerror="this.src='https://via.placeholder.com/50?text=${c.name.substring(0,1)}'">
                    <div class="category-info">
                        <div class="category-name">${c.name}</div>
                        <div class="category-count">${c.count} products</div>
                    </div>
                </div>
            `;
        });
        return html;
    }

    /* HELPER FUNCTIONS */
    function getCategoryDisplay(cat) {
        const catMap = {
            'penda': 'Penda',
            'mithai': 'Mithai',
            'namkeen': 'Namkeen',
            'shreekhand': 'Shreekhand',
            'dairy': 'Dairy'
        };
        return catMap[cat] || cat;
    }

    /* DEBOUNCE FUNCTION FOR BETTER PERFORMANCE */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Prevent search input from closing when clicking inside popup
    document.addEventListener('click', (e) => {
        if (e.target.closest('.search-popup') || e.target.closest('.search-box-container')) {
            e.stopPropagation();
        }
    });

    // Initialize on page load
    renderDefaultCategories();
}