fetch('products.json')
.then(response => response.json())
.then(data => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []

    // العناصر الحاوية لكل قسم
    const containers = {
        sale: document.getElementById("swiper_items_sale"),
        electronics: document.getElementById("swiper_elctronics"),
        appliances: document.getElementById("swiper_appliances"),
        mobiles: document.getElementById("swiper_mobiles")
    };

    // دالة لعرض المنتجات
    function renderProducts(products, container, filterCategory = null, saleOnly = false) {
        let html = '';
        products.forEach(product => {
            // فلترة حسب الفئة أو العروض
            if ((saleOnly && product.old_price) || (!saleOnly && (!filterCategory || product.catetory === filterCategory))) {
                const isInCart = cart.some(carItem => carItem.id === product.id);
                const oldPriceHtml = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : '';
                const discountHtml = product.old_price ? `<span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` : '';

                html += `
                    <div class="swiper-slide product">
                        ${discountHtml}
                        <div class="img_product">
                            <a href="#"><img src="${product.img}" alt=""></a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">${product.name}</a></p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${oldPriceHtml}
                        </div>
                        <div class="icons">
                            <span class="btn_add_cart ${isInCart ? 'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart':'add to cart'}
                            </span>
                            <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                        </div>
                    </div>
                `;
            }
        });
        container.innerHTML = html;
    }

    // عرض المنتجات لكل قسم
    renderProducts(data, containers.sale, null, true); // العروض فقط
    renderProducts(data, containers.electronics, 'electronics');
    renderProducts(data, containers.appliances, 'appliances');
    renderProducts(data, containers.mobiles, 'mobiles');
});
