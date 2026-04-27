let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (error) {
    console.warn("LocalStorage недоступний.");
}

function addToCart(name, price) {
    cart.push({ name, price });
    save();
    render();
}

function removeItem(index) {
    cart.splice(index, 1);
    save();
    render();
}

function clearCart() {
    cart = [];
    save();
    render();
}

function save() {
    try {
        localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {}
}

function render() {
    const box = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    box.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price;
        box.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>${item.price} грн</span>
                <button onclick="removeItem(${i})">X</button>
            </div>
        `;
    });

    totalEl.textContent = total;
}

function filterMenu(type) {
    const items = document.querySelectorAll(".item");

    items.forEach(el => {
        el.style.display = (type === "all" || el.classList.contains(type)) ? "" : "none";
    });
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Ваш кошик порожній! Додайте щось смачненьке.");
        return;
    }
    
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById("modal-total").textContent = total;
    
    document.getElementById("checkout-modal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkout-modal").style.display = "none";
}

function submitOrder(event) {
    event.preventDefault(); 
    
    alert("✅ Оплата пройшла успішно! Ваше замовлення готується.");
    
    closeCheckout();
    clearCart();
}

render();