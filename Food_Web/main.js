// ===============================
// SWIPER INITIALIZATION
// ===============================
var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

// ===============================
// DOM ELEMENTS
// ===============================
const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const cardList = document.querySelector('.card-list');

const hamburger = document.querySelector('.hamburger'); 
const mobileMenu = document.querySelector('.mobile-menu'); 
const bars = document.querySelector('.fa-bars');

let productList = [];
let cartProduct = [];

// ===============================
// CART TOGGLE
// ===============================
cartIcon.addEventListener('click', () => {
  cartTab.classList.add('cart-tab-active');
  bars.classList.add('fa-xmark');
});

closeBtn.addEventListener('click', () => {
  cartTab.classList.remove('cart-tab-active');
  bars.classList.remove('fa-xmark');
});

// ===============================
// MOBILE MENU TOGGLE
// ===============================
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('mobile-menu-active');
});

// ===============================
// UPDATE CART TOTALS
// ===============================
const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll('.item').forEach(item => {
    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('₱',''));

    totalPrice += price;
    totalQuantity += quantity;
  });

  cartTotal.textContent = `₱${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
};

// ===============================
// TOAST NOTIFICATION
// ===============================
const showToast = (message) => {
  const toast = document.createElement('div');
  toast.classList.add('toast-notif');
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show-toast'), 10);
  setTimeout(() => {
    toast.classList.remove('show-toast');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
};

// ===============================
// ADD ITEM TO CART
// ===============================
const addToCart = (product) => {
  const existingProduct = cartProduct.find(item => item.id === product.id);
  if (existingProduct) {
    alert('Food is already in your cart!');
    return;
  }

  cartProduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace('₱',''));

  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}">
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex">
      <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
      <h4 class="quantity-value">${quantity}</h4>
      <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
    </div>
  `;

  cartList.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector('.plus');
  const minusBtn = cartItem.querySelector('.minus');
  const quantityValue = cartItem.querySelector('.quantity-value');
  const itemTotal = cartItem.querySelector('.item-total');

  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `₱${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `₱${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.remove();
      cartProduct = cartProduct.filter(item => item.id !== product.id);
      updateTotals();
    }
  });
};

// ===============================
// DISPLAY PRODUCT CARDS
// ===============================
const showCards = () => {
  productList.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `
      <div class="card-image">
        <img src="${product.image}">
      </div>
      <h4>${product.name}</h4>
      <h4 class="price">${product.price}</h4>
      <a href="#" class="btn card-btn">Add to cart</a>
    `;

    cardList.appendChild(orderCard);

    orderCard.querySelector('.card-btn').addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(product);
      showToast(`${product.name} added to cart!`);
    });
  });
};

// ===============================
// INITIALIZE APP
// ===============================
const initApp = () => {
  fetch('./products.json')
    .then(res => res.json())
    .then(data => {
      productList = data;
      showCards();
    })
    .catch(err => console.log("Fetch error:", err));
};
initApp();

// ===============================
// CHECKOUT FORM + RECEIPT
// ===============================

// Checkout form modal
const checkoutModal = document.createElement('div');
checkoutModal.classList.add('checkout-modal');
checkoutModal.innerHTML = `
  <div class="checkout-box">
      <h2>Checkout</h2>
      <form class="checkout-form">
          <label>
              Name:
              <input type="text" name="name" required>
          </label>
          <label>
              Address:
              <input type="text" name="address" required>
          </label>
          <label>
              Contact Number:
              <input type="text" name="contact" required>
          </label>
          <div class="form-actions">
              <button type="submit" class="btn">Submit</button>
              <button type="button" class="btn close-checkout">Cancel</button>
          </div>
      </form>
  </div>
`;
document.body.appendChild(checkoutModal);

// Receipt modal
const receiptModal = document.createElement('div');
receiptModal.classList.add('receipt-modal');
receiptModal.innerHTML = `
  <div class="receipt-box">
      <h2>ORDER RECEIPT</h2>
      <p><strong>Order No:</strong> <span class="order-number"></span></p>
      <p><strong>Date:</strong> <span class="order-date"></span></p>
      <p><strong>Name:</strong> <span class="customer-name"></span></p>
      <p><strong>Address:</strong> <span class="customer-address"></span></p>
      <p><strong>Contact:</strong> <span class="customer-contact"></span></p>
      <div class="receipt-items"></div>
      <h3 class="receipt-total"></h3>
      <div class="receipt-actions">
          <button class="btn print-btn">Print Receipt</button>
          <button class="btn close-receipt">Close</button>
      </div>
  </div>
`;
document.body.appendChild(receiptModal);

const checkoutBtn = document.querySelector('.btn-container .btn:last-child');

// Open Checkout Form
checkoutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  if (cartProduct.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  checkoutModal.classList.add('show-checkout');
});

// Close Checkout Form
checkoutModal.querySelector('.close-checkout').addEventListener('click', () => {
  checkoutModal.classList.remove('show-checkout');
});

// Handle Checkout Form Submission
checkoutModal.querySelector('.checkout-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = e.target.name.value;
  const address = e.target.address.value;
  const contact = e.target.contact.value;

  document.querySelector('.customer-name').textContent = name;
  document.querySelector('.customer-address').textContent = address;
  document.querySelector('.customer-contact').textContent = contact;
  document.querySelector('.order-number').textContent = Math.floor(100000 + Math.random() * 900000);
  document.querySelector('.order-date').textContent = new Date().toLocaleString();

  const receiptItems = document.querySelector('.receipt-items');
  receiptItems.innerHTML = "";
  let finalTotal = 0;

  document.querySelectorAll('.item').forEach(item => {
    const pname = item.querySelector('.detail h4').textContent;
    const qty = item.querySelector('.quantity-value').textContent;
    const total = item.querySelector('.item-total').textContent;

    const row = document.createElement('p');
    row.classList.add('receipt-row');
    row.innerHTML = `${pname} — Qty: ${qty} — ${total}`;
    receiptItems.appendChild(row);

    finalTotal += parseFloat(total.replace('₱', ''));
  });

  document.querySelector('.receipt-total').textContent = "TOTAL: ₱" + finalTotal.toFixed(2);

  checkoutModal.classList.remove('show-checkout');
  receiptModal.classList.add('show-receipt');

  // Clear cart
  cartList.innerHTML = "";
  cartProduct = [];
  updateTotals();
});

// Close receipt
document.querySelector('.close-receipt').addEventListener('click', () => {
  receiptModal.classList.remove('show-receipt');
});

// Print receipt
document.querySelector('.print-btn').addEventListener('click', () => {
  window.print();
});

