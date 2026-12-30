// Cargar carrito guardado o iniciar vacío
let cart = JSON.parse(localStorage.getItem('sellBlueCart')) || [];

// Elementos del DOM
const cartDrawer = document.getElementById('cart-drawer');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const addButtons = document.querySelectorAll('.btn-add');

// Abrir y cerrar panel del carrito
openCartBtn.addEventListener('click', (e) => {
  e.preventDefault();
  cartDrawer.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
  cartDrawer.classList.remove('active');
});

// Agregar producto al hacer clic en "Agregar al carrito"
addButtons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.getAttribute('data-name');
    const price = parseInt(button.getAttribute('data-price'));

    cart.push({ name, price });
    saveAndRender();
    cartDrawer.classList.add('active'); // Abre el carrito automáticamente
  });
});

// Eliminar producto del carrito
function removeItem(index) {
  cart.splice(index, 1);
  saveAndRender();
}

// Guardar en memoria y actualizar pantalla
function saveAndRender() {
  localStorage.setItem('sellBlueCart', JSON.stringify(cart));
  
  // Actualizar contador naranja del menú
  cartCount.textContent = cart.length;

  // Limpiar lista actual
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío.</p>';
    cartTotal.textContent = '$0';
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item');
    itemDiv.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>$${item.price.toLocaleString('es-CO')}</p>
      </div>
      <button class="btn-remove" onclick="removeItem(${index})">Eliminar</button>
    `;
    cartItemsContainer.appendChild(itemDiv);
  });

  // Mostrar total formateado en pesos
  cartTotal.textContent = `$${total.toLocaleString('es-CO')}`;
}

// Inicializar carrito al cargar la página
saveAndRender();
