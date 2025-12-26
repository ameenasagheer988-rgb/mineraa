// CART SYSTEM WITH PROPER TOTAL CALCULATION
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Toast Notification Function
    function showToast(message, type = "success") {
        const toast = document.getElementById("toast");
        if (!toast) return;
        
        toast.textContent = message;
        toast.className = `show ${type}`;
        
        setTimeout(() => {
            toast.className = toast.className.replace("show", "");
        }, 3000);
    }
    
    // 2. Get cart from storage
    function getCart() {
        const cart = localStorage.getItem("cart");
        return cart ? JSON.parse(cart) : [];
    }
    
    // 3. Save cart to storage
    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
    
    // 4. Update ALL cart counts
    function updateCartCounts() {
        const cart = getCart();
        const count = cart.length;
        
        // Update desktop cart badge
        const desktopBadge = document.querySelector(".cart-badge");
        if (desktopBadge) {
            desktopBadge.textContent = count;
            desktopBadge.style.display = count > 0 ? "flex" : "none";
        }
        
        // Update floating cart count
        const floatingCount = document.getElementById("floatingCartCount");
        if (floatingCount) {
            floatingCount.textContent = count;
        }
    }
    
    // 5. Calculate cart total
    function calculateCartTotal() {
        const cart = getCart();
        let subtotal = 0;
        
        cart.forEach(item => {
            subtotal += item.price * (item.qty || 1);
        });
        
        return subtotal;
    }
    
    // 6. ADD TO CART functionality
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach(button => {
        button.addEventListener("click", function() {
            const card = this.closest(".card");
            const name = card.querySelector(".title").textContent;
            const priceText = card.querySelector(".amount").textContent;
            const price = parseInt(priceText.replace(/\D/g, "")) || 0;
            const image = card.querySelector("img").src;
            
            const cart = getCart();
            cart.push({ name, price, image, qty: 1 });
            saveCart(cart);
            
            updateCartCounts();
            showToast(`${name} added to cart! ❤️`, "success");
            
            this.textContent = "✓ ADDED";
            this.style.background = "#28a745";
            setTimeout(() => {
                this.textContent = "ADD TO CART";
                this.style.background = "";
            }, 1000);
        });
    });
    
    // 7. CART PAGE: Load and remove items
    const cartContainer = document.querySelector(".cart-items-container");
    if (cartContainer) {
        
        function displayCart() {
            const cart = getCart();
            cartContainer.innerHTML = "";
            
            if (cart.length === 0) {
                cartContainer.innerHTML = '<p style="text-align:center; padding: 2rem;">Your cart is empty 🛒<br><a href="index.html">Continue Shopping</a></p>';
                updateCartSummary(0);
                return;
            }
            
            cart.forEach((item, index) => {
                const div = document.createElement("div");
                div.className = "cart-item";
                div.innerHTML = `
                    <img src="${item.image}" width="80">
                    <div class="cart-details">
                        <h4>${item.name}</h4>
                        <p class="price">Rs ${item.price}</p>
                    </div>
                    <button class="remove-btn" data-index="${index}">Remove</button>
                `;
                cartContainer.appendChild(div);
            });
            
            // Calculate and update total
            const subtotal = calculateCartTotal();
            updateCartSummary(subtotal);
            
            // Add remove functionality
            document.querySelectorAll(".remove-btn").forEach(btn => {
                btn.addEventListener("click", function() {
                    const index = parseInt(this.getAttribute("data-index"));
                    const cart = getCart();
                    const itemName = cart[index]?.name || "Item";
                    
                    cart.splice(index, 1);
                    saveCart(cart);
                    
                    updateCartCounts();
                    showToast(`${itemName} removed from cart ❌`, "error");
                    
                    // Re-display cart with updated total
                    displayCart();
                });
            });
        }
        
        function updateCartSummary(subtotal) {
            const cartSummary = document.querySelector(".cart-summary");
            if (!cartSummary) return;
            
            const shipping = 250;
            const total = subtotal + shipping;
            
            cartSummary.innerHTML = `
                <div class="summary-content">
                    <p>Subtotal: <span>Rs ${subtotal}</span></p>
                    <p>Shipping: <span>Rs ${shipping}</span></p>
                    <p class="total">Total: <span>Rs ${total}</span></p>
                    <a href="checkout.html" class="checkout-btn">Proceed to Checkout</a>
                </div>
            `;
        }
        
        // Initial display
        displayCart();
    }
    
    // 8. CHECKOUT page
    const checkoutBtn = document.getElementById("placeOrder");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function() {
            const name = document.getElementById("name")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            
            if (!name || !email) {
                showToast("Please fill all billing details", "error");
                return;
            }
            
            localStorage.removeItem("cart");
            updateCartCounts();
            showToast("Order placed successfully! Redirecting...", "success");
            
            setTimeout(() => {
                window.location.href = "success.html";
            }, 1000);
        });
    }
    
    // 9. Initialize cart counts
    updateCartCounts();
});