document.addEventListener('DOMContentLoaded', () => {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout');
    let cart = {}; // Objek untuk grouped cart: {id: {name, price, quantity}}
    let totalItems = 0;
    let totalPrice = 0;

    // Function to update cart display
    function updateCart() {
        cartItems.innerHTML = '';
        totalItems = 0;
        totalPrice = 0;
        for (const id in cart) {
            const item = cart[id];
            const itemTotal = item.price * item.quantity;
            totalItems += item.quantity;
            totalPrice += itemTotal;
            const li = document.createElement('li');
            li.textContent = `${item.name} (x${item.quantity}) - Rp${itemTotal.toFixed(2)}`;
            // Tombol remove per item di cart
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.style.marginLeft = '10px';
            removeBtn.addEventListener('click', () => {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    delete cart[id];
                }
                updateCart();
            });
            li.appendChild(removeBtn);
            cartItems.appendChild(li);
        }
        cartCount.textContent = totalItems;
        cartTotal.textContent = totalPrice.toFixed(2);
    }

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const product = e.target.closest('.product');
            const id = product.dataset.id;
            const name = product.dataset.name;
            const price = parseFloat(product.dataset.price);
            const quantityInput = product.querySelector('.quantity-input');
            const quantity = parseInt(quantityInput.value);

            if (isNaN(quantity) || quantity < 1) {
                alert('Please enter a valid quantity.');
                return;
            }

            if (!cart[id]) {
                cart[id] = { name, price, quantity: 0 };
            }
            cart[id].quantity += quantity;
            updateCart();
        });
    });

    // Remove from cart functionality (per produk, kurangi 1)
    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const product = e.target.closest('.product');
            const id = product.dataset.id;

            if (cart[id]) {
                if (cart[id].quantity > 1) {
                    cart[id].quantity -= 1;
                } else {
                    delete cart[id];
                }
                updateCart();
            }
        });
    });

    // Checkout functionality (simple alert)
    checkoutBtn.addEventListener('click', () => {
        if (totalItems > 0) {
            alert(`Checkout successful! Total: Rp${totalPrice.toFixed(2)}`);
            cart = {};
            updateCart();
        } else {
            alert('Your cart is empty!');
        }
    });
});