// =========================================
// 1. XỬ LÝ HEADER & MENU
// =========================================
const siteHeader = document.querySelector(".site-header");
const headerTop = document.querySelector(".header-top");
const headerActions = document.querySelector(".header-actions");
const searchToggle = document.querySelector(".search-toggle");
const searchInput = document.querySelector(".search-input");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const productDropdown = document.querySelector(".nav-dropdown");
const productDropdownToggle = document.querySelector(".nav-dropdown-toggle");

function updateHeaderPosition() {
    siteHeader.classList.toggle("main-fixed", window.scrollY >= headerTop.offsetHeight);
}
window.addEventListener("scroll", updateHeaderPosition);
window.addEventListener("resize", updateHeaderPosition);
updateHeaderPosition();

searchToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = headerActions.classList.toggle("search-open");
    searchToggle.setAttribute("aria-expanded", isOpen);
    if (isOpen) searchInput.focus();
});

menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

productDropdownToggle.addEventListener("click", (event) => {
    event.stopPropagation(); 
    const isOpen = productDropdown.classList.toggle("is-open");
    productDropdownToggle.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", (event) => {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    if (!productDropdown.contains(event.target)) {
        productDropdown.classList.remove("is-open");
        productDropdownToggle.setAttribute("aria-expanded", "false");
    }
    if (!headerActions.contains(event.target)) {
        headerActions.classList.remove("search-open");
        searchToggle.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        const wasMenuOpen = mainNav.classList.contains("is-open");
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        productDropdown.classList.remove("is-open");
        productDropdownToggle.setAttribute("aria-expanded", "false");
        headerActions.classList.remove("search-open");

        if (wasMenuOpen) {
            menuToggle.focus();
        } else {
            productDropdownToggle.focus();
        }
    }
});

// =========================================
// 2. XỬ LÝ BANNER SLIDER TỰ ĐỘNG CHẠY
// =========================================
const bannerTrack = document.querySelector(".banner-track");
const bannerSlides = document.querySelectorAll(".banner-slide");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

if (bannerTrack && bannerSlides.length > 0) {
    let currentSlide = 0;
    const totalSlides = bannerSlides.length;
    let slideInterval;

    const updateSlide = () => {
        bannerTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlide();
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlide();
    };

    const startAutoSlide = () => {
        slideInterval = setInterval(nextSlide, 5000);
    };

    const resetAutoSlide = () => {
        clearInterval(slideInterval);
        startAutoSlide();
    };

    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    startAutoSlide();
}

// =========================================
// 3. XỬ LÝ SLIDER SẢN PHẨM (BẰNG NÚT BẤM ĐIỀU HƯỚNG)
// =========================================
function initButtonSlider(wrapperSelector, trackId) {
    const track = document.getElementById(trackId);
    const wrapper = document.querySelector(wrapperSelector);
    
    if (!track || !wrapper) return;

    const prevSliderBtn = wrapper.querySelector('.prev-slider-btn');
    const nextSliderBtn = wrapper.querySelector('.next-slider-btn');
    
    // Tính khoảng cách cần trượt (Bằng chiều rộng 1 thẻ sản phẩm + gap 20px)
    const getScrollAmount = () => {
        const firstCard = track.querySelector('.product-card, .product-card-static');
        return firstCard ? firstCard.offsetWidth + 20 : 300;
    };

    if (nextSliderBtn) {
        nextSliderBtn.addEventListener('click', () => {
            // Sử dụng scrollBy để trượt mượt mà thay vì cộng dồn scrollLeft
            track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }

    if (prevSliderBtn) {
        prevSliderBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }
}

// Khởi chạy thanh trượt cho Phần 1 và Phần 2
initButtonSlider('.featured-section .product-slider-wrapper', 'featured-track');
initButtonSlider('.bestseller-section .product-slider-wrapper', 'bestseller-track');

// =========================================
// 4. XỬ LÝ CHỨC NĂNG LỌC SẢN PHẨM (FILTER TABS)
// =========================================
const filterTabs = document.querySelectorAll(".product-tabs .tab-btn");
const filterProducts = document.querySelectorAll("#filterable-product-grid .product-card-static");

if (filterTabs.length > 0 && filterProducts.length > 0) {
    filterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            
            // Xóa class active ở tất cả tab và gán cho tab được bấm
            filterTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // Lấy từ khóa bộ lọc
            const filterValue = tab.getAttribute("data-filter");

            // Lọc sản phẩm
            filterProducts.forEach(product => {
                if (filterValue === "all" || product.classList.contains(filterValue)) {
                    product.classList.remove("hide-product");
                } else {
                    product.classList.add("hide-product");
                }
            });
        });
    });
}