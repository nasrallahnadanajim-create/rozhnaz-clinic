/* =========================
   STAR PHONE - FINAL CLEAN SCRIPT
========================= */

/* =========================
   TOAST NOTIFICATION
========================= */

function showToast(msg){

let toast = document.getElementById("toast");

if(!toast) return;

toast.innerText = msg;
toast.style.display = "block";

setTimeout(()=>{
toast.style.display = "none";
},2000);

}


/* =========================
   SAFE CLICK (ANTI SPAM)
========================= */

let lastClick = 0;

function safeClick(callback){

let now = Date.now();

if(now - lastClick < 700){
showToast("انتظر قليلاً ⏳");
return;
}

lastClick = now;
callback();

}


/* =========================
   CART SYSTEM (LOCAL STORAGE ONLY)
========================= */

function getCart(){
return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price){

let cart = getCart();

cart.push({name, price});

saveCart(cart);

updateCartCount();

showToast("تمت الإضافة للسلة 🛒");

}

function updateCartCount(){

let cart = getCart();

let el = document.getElementById("cartCount");

if(el){
el.innerText = cart.length;
}

}


/* =========================
   SEND ORDER (WHATSAPP)
========================= */

function sendOrder(){

let cart = getCart();

if(cart.length === 0){
showToast("السلة فارغة");
return;
}

let msg = "🛒 طلب جديد STAR PHONE%0A%0A";
let total = 0;

cart.forEach(item=>{
msg += "▪ " + item.name + " - " + item.price + " IQD%0A";
total += item.price;
});

msg += "%0A💰 المجموع: " + total + " IQD";

window.open(
"https://wa.me/9647843009005?text=" + msg,
"_blank"
);

}


/* =========================
   PRODUCTS (FROM ADMIN PANEL)
========================= */

function loadProducts(){

let products = JSON.parse(localStorage.getItem("products")) || [];

let container = document.querySelector(".product-grid");

if(!container) return;

container.innerHTML = "";

products.forEach(p=>{

container.innerHTML += `
<div class="product-card" data-category="${p.category}">
<img src="${p.image}" loading="lazy">
<h3>${p.name}</h3>
<p>${p.price} IQD</p>

<button class="add-cart"
onclick="safeClick(()=>addToCart('${p.name}',${p.price}))">
🛒 إضافة للسلة
</button>

</div>
`;

});

}


/* =========================
   FILTER SYSTEM (AMAZON STYLE)
========================= */

function filterProducts(category){

let items = document.querySelectorAll(".product-card");

items.forEach(item=>{

if(category === "all"){
item.style.display = "block";
return;
}

item.style.display =
item.dataset.category === category
? "block"
: "none";

});

}


/* =========================
   FAVORITES
========================= */

function getFavorites(){
return JSON.parse(localStorage.getItem("favorites")) || [];
}

function toggleFavorite(name){

let fav = getFavorites();

if(fav.includes(name)){
fav = fav.filter(i=>i!==name);
showToast("تم الحذف من المفضلة");
}else{
fav.push(name);
showToast("تمت الإضافة للمفضلة ❤️");
}

localStorage.setItem("favorites", JSON.stringify(fav));

}


/* =========================
   LANGUAGE FIX INIT
========================= */

window.addEventListener("load",()=>{

let lang = localStorage.getItem("lang") || "ar";

if(typeof changeLanguage === "function"){
changeLanguage(lang);
}

loadProducts();
updateCartCount();

});


/* =========================
   AUTO SLIDER
========================= */

setInterval(()=>{

let slider = document.querySelector(".slider");

if(!slider) return;

slider.scrollBy({left:250,behavior:"smooth"});

if(slider.scrollLeft + slider.clientWidth >= slider.scrollWidth){
slider.scrollTo({left:0,behavior:"smooth"});
}

},3000);


/* =========================
   SCROLL TO TOP BUTTON
========================= */

let scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll",()=>{

if(!scrollBtn) return;

scrollBtn.style.display =
window.scrollY > 300 ? "block" : "none";

});

if(scrollBtn){
scrollBtn.onclick = ()=>{
window.scrollTo({top:0,behavior:"smooth"});
}
}


/* =========================
   INTERSECTION ANIMATION
========================= */

const observer = new IntersectionObserver(entries=>{

entries.forEach(e=>{
if(e.isIntersecting){
e.target.classList.add("show");
}
});

});

document.querySelectorAll(
".product-card,.service-card,.review,.stat-box"
).forEach(el=>{
observer.observe(el);
});

/* =========================
   MOBILE MENU (MISSING)
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav ul");

if(menuToggle && menu){

menuToggle.addEventListener("click",()=>{

menu.style.display =
menu.style.display === "flex" ? "none" : "flex";

});

}


/* =========================
   SEARCH FIX (MISSING FEATURE)
========================= */

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

let value = searchInput.value.toLowerCase();

document.querySelectorAll(".product-card").forEach(card=>{

card.style.display =
card.innerText.toLowerCase().includes(value)
? "block"
: "none";

});

});

}


/* =========================
   COUNTER ANIMATION FIX
========================= */

document.querySelectorAll(".counter").forEach(counter=>{

let target = +counter.innerText;
let count = 0;

let step = Math.ceil(target / 60);

let interval = setInterval(()=>{

count += step;

if(count >= target){
counter.innerText = target + "+";
clearInterval(interval);
}else{
counter.innerText = count + "+";
}

},30);

});


/* =========================
   PRELOADER FIX (MISSING)
========================= */

window.addEventListener("load",()=>{

let preloader = document.getElementById("preloader");

if(preloader){

setTimeout(()=>{

preloader.style.opacity = "0";

setTimeout(()=>{
preloader.style.display = "none";
},500);

},1000);

}

});


/* =========================
   OFFER NOTIFICATION (OPTIONAL)
========================= */

setTimeout(()=>{

let offer = document.getElementById("offerNotification");

if(offer){
offer.style.display = "block";

setTimeout(()=>{
offer.style.display = "none";
},5000);

}

},2000);


/* =========================
   LIGHTBOX (IMAGES FIX)
========================= */

const images = document.querySelectorAll(".slider img");

if(images.length){

images.forEach(img=>{

img.addEventListener("click",()=>{

let lightbox = document.getElementById("lightbox");

let lightImg = document.getElementById("lightbox-img");

if(lightbox && lightImg){

lightImg.src = img.src;
lightbox.style.display = "flex";

}

});

});

}


/* close lightbox */

const closeBtn = document.querySelector(".close-lightbox");

if(closeBtn){

closeBtn.addEventListener("click",()=>{

document.getElementById("lightbox").style.display = "none";

});

}


/* =========================
   IMPROVED SAFE CLICK
========================= */

function safeClick(callback, delay = 800){

let now = Date.now();

if(now - lastClick < delay){
showToast("انتظر قليلاً ⏳");
return;
}

lastClick = now;
callback();

}