var category_nav_list = document.querySelector(".category_nav_list");

function Open_Categ_list(){
    category_nav_list.classList.toggle("active");
}

let nav_links = document.querySelector('.nav_links');
function open_Menu(){
    nav_links.classList.toggle('active');
}

var cart = document.querySelector(".cart");
function open_close_cart(){
    cart.classList.toggle("active");
}

// fetch products and set event listeners
fetch('products.json')
  .then(response => response.json())
  .then(data => {
    const addToCartButtons = document.querySelectorAll(".btn_add_cart");

    addToCartButtons.forEach(button => {
      button.addEventListener("click", (event) => {
        const productId = event.target.closest('.btn_add_cart').getAttribute('data-id');
        const selectedProduct = data.find(product => product.id == productId);
        if (!selectedProduct) return; // safety check
        addToCart(selectedProduct);

        const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`);
        allMatchingButtons.forEach(btn =>{
          btn.classList.add("active");
          btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item in cart`;
        });
      });
    });
  });

// add product to cart
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingIndex = cart.findIndex(p => p.id === product.id);
    if(existingIndex !== -1){
        cart[existingIndex].quantity += 1; // increase quantity if already in cart
    } else {
        cart.push({...product, quantity: 1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// update cart display
function updateCart(){
    const cartItemsContainer = document.getElementById("cart_items");
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkout_items = document.getElementById('checkout_items');
    const items_input = document.getElementById("items");
    const total_Price_input = document.getElementById("total_price");
    const count_Items_input = document.getElementById("count_Items");

    if(items_input && total_Price_input && count_Items_input){
        items_input.value = "";
        total_Price_input.value = "";
        count_Items_input.value = "";
    }

    let total_Price = 0;
    let total_count = 0;

    cartItemsContainer.innerHTML = "";
    if(checkout_items) checkout_items.innerHTML = "";

    cart.forEach((item, index) => {
        const total_Price_item = item.price * item.quantity;
        total_Price += total_Price_item;
        total_count += item.quantity;

        if(items_input && total_Price_input && count_Items_input){
            items_input.value += `${item.name} --- price: ${total_Price_item} ---- count: ${item.quantity}\n`;
            total_Price_input.value = total_Price + 20;
            count_Items_input.value = total_count;
        }

        const cartItemHTML = `
        <div class="item_cart">
            <img src="${item.img}" alt="">
            <div class="container">
                <h4>${item.name}</h4>
                <p class="price_cart">$${total_Price_item}</p>
                <div class="quantity_control">
                    <button class="decrease_quantity" data-index="${index}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="Increase_quantity" data-index="${index}">+</button>
                </div>
            </div>
            <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
        </div>`;
        cartItemsContainer.innerHTML += cartItemHTML;

        if(checkout_items){
            const checkoutHTML = `
            <div class="item_cart">
                <div class="image_name">
                    <img src="${item.img}" alt="">
                    <div class="content">
                        <h4>${item.name}</h4>
                        <p class="price_cart">$${total_Price_item}</p>
                        <div class="quantity_control">
                            <button class="decrease_quantity" data-index="${index}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="Increase_quantity" data-index="${index}">+</button>
                        </div>
                    </div>
                </div>
                <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
            </div>`;
            checkout_items.innerHTML += checkoutHTML;
        }
    });

    // update totals
    document.querySelector('.price_cart_total').innerHTML = `$ ${total_Price}`;
    document.querySelector('.Count_item_cart').innerHTML = total_count;
    document.querySelector('.count_item_header').innerHTML = total_count;

    if(checkout_items){
        document.querySelector('.subtotal_checkout').innerHTML = `$ ${total_Price}`;
        document.querySelector('.total_checkout').innerHTML = `$ ${total_Price + 20}`;
    }

    // attach quantity & delete button events
    document.querySelectorAll(".Increase_quantity").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.getAttribute("data-index");
            increaseQuantity(index);
        });
    });

    document.querySelectorAll(".decrease_quantity").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.getAttribute("data-index");
            decreaseQuantity(index);
        });
    });

    document.querySelectorAll(".delete_item").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.closest('button').getAttribute('data-index');
            removeFromCart(index);
        });
    });
}

function increaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];
    if(cart[index]){
        cart[index].quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

function decreaseQuantity(index){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];
    if(cart[index] && cart[index].quantity > 1){
        cart[index].quantity -= 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

function removeFromCart(index){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];
    if(cart[index]){
        const removeProduct = cart.splice(index, 1)[0];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        if(removeProduct && removeProduct.id){
            updateButoonsState(removeProduct.id);
        }
    }
}

function updateButoonsState(productId){
    const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id="${productId}"]`);
    allMatchingButtons.forEach(button => {
        button.classList.remove('active');
        button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
    });
}

// initialize cart
updateCart();
