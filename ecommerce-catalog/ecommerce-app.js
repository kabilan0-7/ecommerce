const productContainer =
document.getElementById("productContainer");

const searchInput =
document.getElementById("searchInput");

const categoryFilter =
document.getElementById("categoryFilter");

const cartItems =
document.getElementById("cartItems");

const cartCount =
document.getElementById("cartCount");

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

updateCartUI();

renderProducts(products);
function renderProducts(productList){

    productContainer.innerHTML = "";

    productList.forEach(product => {

        productContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p>₹${product.price}</p>

            <button
             onclick="addToCart(${product.id})">

             Add To Cart

            </button>

        </div>

        `;
    });
}
function addToCart(id){

    const product =
    products.find(
    p => p.id === id
    );

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartUI();
}
function updateCartUI(){

    cartItems.innerHTML = "";

    cart.forEach((item,index)=>{

        cartItems.innerHTML += `

        <div>

            ${item.name}

            ₹${item.price}

            <button
            onclick="removeCartItem(${index})">

            Remove

            </button>

        </div>

        `;
    });

    cartCount.textContent =
    cart.length;
}
function removeCartItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartUI();
}
searchInput.addEventListener(
"input",
()=>{

const searchTerm =
searchInput.value.toLowerCase();

const filtered =
products.filter(product =>

product.name
.toLowerCase()
.includes(searchTerm)

);

renderProducts(filtered);

});
categoryFilter.addEventListener(
"change",
()=>{

const category =
categoryFilter.value;

if(category === "all"){

    renderProducts(products);

    return;
}

const filtered =
products.filter(product =>

product.category === category

);

renderProducts(filtered);

});
