// Mock Data
// Products state
let products = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');

// Render Products
async function renderProducts() {
    try {
        const response = await fetch('/api/products');
        products = await response.json();

        productGrid.innerHTML = products.map(product => `
            <div class="glass-panel" style="overflow: hidden; transition: transform 0.3s ease;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
                <div style="height: 240px; overflow: hidden;">
                    <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                </div>
                <div style="padding: 1.5rem;">
                    <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                        <h3 style="font-size: 1.25rem;">${product.title}</h3>
                        <span style="font-weight: 700; color: var(--color-primary);">${product.price}</span>
                    </div>
                    <div class="flex items-center gap-sm" style="margin-top: 1rem; color: var(--color-text-muted); font-size: 0.9rem;">
                        <div class="flex items-center gap-xs">
                            <span>${product.seller}</span>
                            ${product.verified ? `
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--color-primary)" stroke="none">
                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                                </svg>
                            ` : ''}
                        </div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem; font-size: 0.9rem; padding: 0.5rem;" onclick="openModal(${product.id})">
                        Connect to Buy
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching products:', error);
        productGrid.innerHTML = '<p style="color: white; text-align: center;">Failed to load products.</p>';
    }
}

// Modal Logic
const modal = document.getElementById('connection-modal');
const modalContent = modal.querySelector('.glass-panel');
const modalProductInfo = document.getElementById('modal-product-info');

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalProductInfo.innerHTML = `
        <div class="flex items-center gap-sm">
            <img src="${product.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
            <div>
                <div style="font-weight: 600;">${product.title}</div>
                <div style="color: var(--color-primary);">${product.price}</div>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
    // Trigger reflow
    modal.offsetHeight;
    modal.style.opacity = '1';
    modalContent.style.transform = 'scale(1)';
}

function closeModal() {
    modal.style.opacity = '0';
    modalContent.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

function sendMessage() {
    const btn = modal.querySelector('.btn-primary');
    const originalText = btn.innerText;

    btn.innerText = 'Sending...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        btn.innerText = 'Sent Securely!';
        btn.style.background = 'var(--color-success)';

        setTimeout(() => {
            closeModal();
            // Reset button
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'var(--color-primary)';
                btn.style.opacity = '1';
            }, 300);
        }, 1000);
    }, 1500);
}

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Add scroll effect to nav
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 15, 0.8)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.background = 'var(--color-surface-glass)';
            nav.style.backdropFilter = 'blur(12px)';
        }
    });
});
