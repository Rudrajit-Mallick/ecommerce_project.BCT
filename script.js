/* ===============================
   PRODUCT DATA
================================= */
let products = [

{id:1, name:"Men T-Shirt", price:799, oldPrice:1499, rating:4.5, image:"image/Tshirt.png"},
{id:2, name:"Running Shoes", price:2499, oldPrice:3999, rating:4.4, image:"image/Running shoes.jpg"},
{id:3, name:"Smart Watch", price:2999, oldPrice:4999, rating:4.6, image:"image/Smart watch.jpeg"},
{id:4, name:"Laptop", price:54999, oldPrice:64999, rating:4.8, image:"image/Laptop.webp"},
{id:5, name:"Headphones", price:1999, oldPrice:2999, rating:4.3, image:"image/Headphones.webp"},
{id:6, name:"Backpack", price:1199, oldPrice:1999, rating:4.2, image:"image/Bag.webp"},
{id:7, name:"Mobile Phone", price:149900, oldPrice:200990, rating:4.5, image:"image/Mobile phone.jpg"},
{id:8, name:"Refrigerator", price:54990, oldPrice:110990, rating:4.1, image:"image/Refrigerator.webp"},
{id:9, name:"Jeans", price:1599, oldPrice:2499, rating:4.4, image:"image/Jeans.webp"},
{id:10, name:"Jacket", price:2999, oldPrice:4499, rating:4.6, image:"image/Jacket.webp"},
{id:11, name:"Keyboard", price:1299, oldPrice:1999, rating:4.3, image:"image/keyboard.jpeg"},
{id:12, name:"Mouse", price:699, oldPrice:999, rating:4.2, image:"image/Mouse.webp"},
{id:13, name:"Bluetooth Speaker", price:2499, oldPrice:3499, rating:4.5, image:"image/Blutooth speaker (2).webp"},
{id:14, name:"Camera", price:45999, oldPrice:55999, rating:4.7, image:"image/Camera.webp"},
{id:15, name:"Tablet", price:21999, oldPrice:26999, rating:4.4, image:"image/Tablet.jpeg"},
{id:16, name:"Office Chair", price:6999, oldPrice:8999, rating:4.3, image:"image/Office chair.webp"},
{id:17, name:"Gaming Console", price:39999, oldPrice:45999, rating:4.8, image:"image/Gaming console.webp"},
{id:18, name:"Power Bank", price:1499, oldPrice:1999, rating:4.2, image:"image/Power bank.webp"},
{id:19, name:"Water Bottle", price:399, oldPrice:699, rating:4.1, image:"image/Water bottle.webp"},
{id:20, name:"Perfume", price:499, oldPrice:899, rating:4.5, image:"image/Perfume.webp"},
{id:21, name:"Casual Shirt", price:999, oldPrice:1499, rating:4.2, image:"image/Casual Shirt.webp"},
{id:22, name:"Women Handbag", price:1999, oldPrice:2999, rating:4.4, image:"image/Women handbag.webp"},
{id:23, name:"LED TV", price:54999, oldPrice:62999, rating:4.7, image:"image/LED tv.webp"},
{id:24, name:"Washing Machine", price:35990, oldPrice:54990, rating:4.6, image:"image/Washing matchine.webp"}

];


/* ===============================
   SHOW PRODUCTS
================================= */

let productDiv = document.getElementById("product-list");

if(productDiv){
    products.forEach(product=>{
        productDiv.innerHTML += `
        <div class="card">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price} 
            <span class="old">₹${product.oldPrice}</span></p>
            <div class="rating">⭐ ${product.rating}</div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
        `;
    });
}


/* ===============================
   ADD TO CART
================================= */

function addToCart(id){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === id);

    if(existing){
        existing.qty += 1;
    } else {
        let product = products.find(p => p.id === id);
        product.qty = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart ✅");
    updateCartCount();
}


let cartDiv = document.getElementById("cart-items");

if(cartDiv){
    displayCart();
}

function displayCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item,index)=>{
        total += item.price * item.qty;

        cartDiv.innerHTML += `
        <div class="card">
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>

            <div>
                <button onclick="changeQty(${index}, -1)">-</button>
                <span> ${item.qty} </span>
                <button onclick="changeQty(${index}, 1)">+</button>
            </div>

            <p>Subtotal: ₹${item.price * item.qty}</p>

            <button onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    });

    document.getElementById("total").innerText =
    "Grand Total: ₹" + total;
}


/* ===============================
   REMOVE ITEM
================================= */

function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}


/* ===============================
   PAYMENT SYSTEM
================================= */

let selectedMethod="";

function selectMethod(method){
    selectedMethod = method;
    let form = document.getElementById("payment-form");

    if(method==="upi"){
        form.innerHTML =` <input type="text" placeholder="Enter UPI ID">`;
    }

    if(method==="card"){
        form.innerHTML = `
        <input type="text" placeholder="Card Number">
        <input type="text" placeholder="Expiry Date (MM/YY)">
        <input type="text" placeholder="CVV">
        `;
    }

    if(method==="netbanking"){
        form.innerHTML = `
        <select>
            <option>State Bank of India</option>
            <option>HDFC Bank</option>
            <option>Axis Bank</option>
            <option>ICICI Bank</option>
        </select>
        `;
    }
}
function startPayment(){
    if(!selectedMethod){
        alert("Select payment method first!");
        return;
    }

    alert("Payment Successful ✅");
    localStorage.removeItem("cart");
    window.location.href="success.html";
}
function changeQty(index, change){
    let cart = JSON.parse(localStorage.getItem("cart"));

    cart[index].qty += change;

    if(cart[index].qty <= 0){
        cart.splice(index,1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
function updateCartCount(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = 0;

    cart.forEach(item=>{
        totalItems += item.qty ? item.qty : 1;
    });

    let cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.innerText = totalItems;
    }
}