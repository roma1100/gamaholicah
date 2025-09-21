document.addEventListener('DOMContentLoaded', () => {
  const cart = [];

  const cards = document.querySelectorAll('.card');
  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');
  const closeCart = document.getElementById('closeCart');
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const closeCheckout = document.getElementById('closeCheckout');
  const checkoutForm = document.getElementById('checkoutForm');

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.title} - $${item.price} × ${item.qty}
      <button class="dec" data-i="${i}">-</button>
      <button class="inc" data-i="${i}">+</button>
      <button class="remove" data-i="${i}">X</button>
    `;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.textContent = `Итого: $${total}`;

  cartItems.querySelectorAll('.dec').forEach(btn => {
    btn.onclick = () => {
      const item = cart[btn.dataset.i];
      if (item.qty > 1) {
        item.qty--;
      } else {
        cart.splice(btn.dataset.i, 1);
      }
      updateCart();
    };
  });

  cartItems.querySelectorAll('.inc').forEach(btn => {
    btn.onclick = () => {
      cart[btn.dataset.i].qty++;
      updateCart();
    };
  });

  cartItems.querySelectorAll('.remove').forEach(btn => {
    btn.onclick = () => {
      cart.splice(btn.dataset.i, 1);
      updateCart();
    };
  });
}


  cards.forEach(card => {
    const id = +card.dataset.id;
    const title = card.querySelector('h3').textContent;
    const price = +card.querySelector('p').textContent.replace(/\D/g, '');
    const genre = card.dataset.genre;

    card.querySelector('.add-btn').onclick = e => {
      e.stopPropagation();
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ id, title, price, qty: 1 });
      }
      updateCart();
    };

    card.querySelector('.details-btn').onclick = e => {
      e.stopPropagation();
      alert(`${title}\nЖанр: ${genre}\nЦена: $${price}`);
    };

    card.onclick = () => alert(`${title}\nЖанр: ${genre}\nЦена: $${price}`);
  });

  cartBtn.onclick = () => cartModal.classList.add('active');
  closeCart.onclick = () => cartModal.classList.remove('active');

  checkoutBtn.onclick = () => {
    if (cart.length === 0) {
      alert('Корзина пуста!');
    } else {
      checkoutModal.classList.add('active');
    }
  };

  closeCheckout.onclick = () => checkoutModal.classList.remove('active');

  checkoutForm.onsubmit = e => {
    e.preventDefault();
    alert('Спасибо за покупку!');
    cart.length = 0;
    updateCart();
    cartModal.classList.remove('active');
    checkoutModal.classList.remove('active');
  };
});
document.addEventListener('DOMContentLoaded', () => {
  const genreButtons = document.querySelectorAll('.genre-btn');
  const cards = document.querySelectorAll('.card');

  genreButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.genre;

      genreButtons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      cards.forEach(card => {
        const genre = card.dataset.genre;
        if (selected === 'all' || genre === selected) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeLogin = document.getElementById('closeLogin');
  const loginOverlay = document.getElementById('loginOverlay');

  loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
    loginModal.setAttribute('aria-hidden', 'false');
  });

  function closeLoginFunc() {
    loginModal.classList.remove('active');
    loginModal.setAttribute('aria-hidden', 'true');
  }

  closeLogin.addEventListener('click', closeLoginFunc);
  loginOverlay.addEventListener('click', closeLoginFunc);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLoginFunc();
    }
  });
});

const doLogin = document.getElementById('doLogin');
const loginName = document.getElementById('loginName');
const loginPass = document.getElementById('loginPass');

doLogin.addEventListener('click', () => {
  const name = loginName.value.trim();
  const pass = loginPass.value.trim();

  if (!name || !pass) {
    alert('Введите логин и пароль!');
    return;
  }

  loginModal.classList.remove('active');
  loginModal.setAttribute('aria-hidden', 'true');

  loginBtn.textContent = `Привет, ${name}`;
  loginBtn.removeEventListener('click', openLogin);
  document.body.classList.add('logged-in');
});

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.title} - $${item.price} × ${item.qty}
      <button class="dec" data-i="${i}">-</button>
      <button class="inc" data-i="${i}">+</button>
      <button class="remove" data-i="${i}">X</button>
    `;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.textContent = `Итого: $${total}`;

  // обработчики на кнопки
  cartItems.querySelectorAll('.dec').forEach(btn => {
    btn.onclick = () => {
      const item = cart[btn.dataset.i];
      if (item.qty > 1) {
        item.qty--;
      } else {
        cart.splice(btn.dataset.i, 1);
      }
      updateCart();
    };
  });

  cartItems.querySelectorAll('.inc').forEach(btn => {
    btn.onclick = () => {
      cart[btn.dataset.i].qty++;
      updateCart();
    };
  });

  cartItems.querySelectorAll('.remove').forEach(btn => {
    btn.onclick = () => {
      cart.splice(btn.dataset.i, 1);
      updateCart();
    };
  });
}
card.querySelector('.add-btn').onclick = e => {
  e.stopPropagation();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, title, price, qty: 1 });
  }
  updateCart();
};



