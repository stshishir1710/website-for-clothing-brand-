let threeBar = document.getElementById("threeBar");
let navBtn = document.querySelector("ul");
let cartIcon = document.getElementById("cart");
let cartBox = document.querySelector(".cart");
let cartBoxHide = document.getElementById("hide");
let hiddenNav = document.querySelector(".hidden-nav");
let navButtons = document.querySelectorAll("nav ul li a")
let hidenavbtn = document.querySelectorAll(".hidden-nav ul li")
let logo = document.getElementById("name");
const box = document.getElementById("successNotif");
let search = document.getElementById("search");
let container = document.querySelector(".container");
const slides = document.getElementById("slides");
const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".sojib-dot");
let addWishlist = document.querySelectorAll("#addWidh");
let notiMessage = document.querySelector(".message");
let addCardBtns = document.querySelectorAll(".addCardBtn");
let itCard = document.querySelectorAll(".it-card");
let pItemBox = document.querySelector(".p-item-box");
let trush = document.querySelectorAll(".trush");
let pItem = document.querySelector(".p-item");
let searchContainer = document.querySelector(".search-con");
let searchInput = document.getElementById("searchInput");
let product = document.querySelectorAll(".item");
let dayInput = document.querySelector(".nowDays");

const today = new Date();
const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(today);
dayInput.innerText = weekday;
dayInput.style.color = "yellow";

let hours = 24;
let minutes = 0;
let seconds = 0;
let timer = document.querySelector(".timer");

function updateTimer(){
    seconds--;
    if(seconds < 0){
        seconds = 59;
        minutes--;
    }
    if(minutes < 0){
        minutes = 59;
        hours--;
    }
    if(hours < 0){
        timer.textContent ="00:00:00";
        clearInterval(countdown);
        return;
    }

    let h = hours.toString().padStart(2, '0');
    let m = minutes.toString().padStart(2, '0');
    let s = seconds.toString().padStart(2, '0');
    
    timer.textContent = `${h}:${m}:${s}`;
}
let countdown = setInterval(updateTimer, 1000);



let index = 1;
let isSliding = false;
let autoSlide;







// this is for loading 
window.addEventListener("load", function () {
    const loader = document.getElementById("preloader");
    const content = document.querySelector(".content");

    // Fade out loader smoothly
    loader.style.opacity = "0";
    setTimeout(() => {
    loader.style.display = "none";
    content.classList.add("show");
    }, 400); // match with CSS transition time
});

let navBox = document.querySelector("nav");
threeBar.addEventListener("click", ()=>{
    hiddenNav.classList.toggle("vis")
    searchContainer.classList.remove("scsc");   
            search.classList.remove("fa-xmark");
        searchContainer.classList.remove("scsc");
        search.classList.add("fa-magnifying-glass");
        search.style.color = "black";
    if(hiddenNav.classList.contains("vis")){
        threeBar.classList.remove("fa-bars");
        threeBar.classList.add("fa-xmark");
        threeBar.style.color = 'red';
    }else{
        threeBar.classList.add("fa-bars");
        threeBar.classList.remove("fa-xmark");
        threeBar.style.color = 'black';
    }
});

cartIcon.addEventListener("click", ()=>{
    cartBox.classList.add("open");
    setTimeout(() => {
        notiBox.classList.remove("not")
    }, 5000);
    notiBox.classList.add("not")
});
cartBoxHide.addEventListener("click", ()=>{
    searchContainer.classList.remove("scsc");
    cartBox.classList.remove("open");
});

navButtons.forEach(link => {
link.addEventListener("click", function () {
    navButtons.forEach(l => l.classList.remove("active")); // sobar active remove
    this.classList.add("active"); // clicked element e add
    });
    
});

hidenavbtn.forEach(link => {
link.addEventListener("click", function () {
    hidenavbtn.forEach(l => l.classList.remove("active")); // sobar active remove
    this.classList.add("active"); // clicked element e add
    });
});

logo.addEventListener("click", ()=>{
    window.location.reload();
})
search.addEventListener("click", ()=>{
    if(search.classList.contains("fa-magnifying-glass")){
        search.classList.remove("fa-magnifying-glass");
        search.style.color = "red";
        search.classList.add("fa-xmark");
        searchContainer.classList.add("scsc");
    }
    else{
        search.classList.add("fa-magnifying-glass");
        search.classList.remove("fa-xmark");
        searchContainer.classList.remove("scsc");
        search.style.color = "black";
    }
})

addWishlist.forEach(wish => {
wish.addEventListener("click", () => {
if (wish.classList.contains("fa-regular")) {
    // Add to wishlist
    wish.classList.remove("fa-regular");
    wish.classList.add("fa-solid");

    // Show popup
    notiMessage.textContent = "Product added to wishlist!";
    box.classList.add("show");

    setTimeout(() => {
    box.classList.remove("show");
    }, 2000);
} else {
    // Remove from wishlist silently
    wish.classList.remove("fa-solid");
    wish.classList.add("fa-regular");
    // No popup
}
});
});

addCardBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
    // Change icon to check
    btn.classList.remove("fa-cart-plus");
    btn.classList.add("fa-check");

    notiMessage.textContent = "Product added to cart!";
    box.classList.add("show");
    setTimeout(() => {
    box.classList.remove("show");
    }, 3000);

    // Optional: Disable button so it can't be clicked again
    btn.style.pointerEvents = "none";

    // Change parent card background
    let card = btn.closest(".it-card");
    if (card) {
    card.style.background = "#4CAF50"; // green
    card.style.transition = "0.3s ease";
    card.style.opacity = "1";
    }

    // Get parent .item
    const item = btn.closest(".item");

    // Get image src
    const image = item.querySelector(".image img").src;

    // Get product tag
    const tag = item.querySelector(".product-tag").textContent;

    // Get price
    const price = item.querySelector(".tag p:nth-child(2)").textContent;

    // Create new p-item
    const pItem = document.createElement("div");
    pItem.classList.add("p-item");

    const pImage = document.createElement("img");
    pImage.src = image;
    pItem.appendChild(pImage);

    const details = document.createElement("div");
    details.classList.add("det");

    const tagName = document.createElement("h4");
    tagName.textContent = tag;
    details.appendChild(tagName);

    const priceEl = document.createElement("p");
    priceEl.textContent = `1 x ${price}`;
    details.appendChild(priceEl);

    pItem.appendChild(details);

    const trash = document.createElement("i");
    trash.classList.add("fa-solid", "fa-trash", "trush");
    pItem.appendChild(trash);

    // Finally append to cart box
    pItemBox.appendChild(pItem);

});
});

trush.forEach(del =>{
    del.addEventListener("click", ()=>{
        pItem.removeChild(pItemBox);
    })
})


// for slider 
function updateDots() {
dots.forEach(dot => dot.classList.remove("active"));
dots[index - 1].classList.add("active");
}

function moveSlide(step) {
if (isSliding) return;
isSliding = true;
index += step;
slides.style.transition = "transform 0.5s ease-in-out";
slides.style.transform = `translateX(-${index * 100}%)`;

setTimeout(() => {
    if (index === 0) {
    slides.style.transition = "none";
    index = 3;
    slides.style.transform = `translateX(-${index * 100}%)`;
    } else if (index === 4) {
    slides.style.transition = "none";
    index = 1;
    slides.style.transform = `translateX(-${index * 100}%)`;
    }
    updateDots();
    isSliding = false;
}, 500);
}

function goToSlide(i) {
index = i;
slides.style.transition = "transform 0.5s ease-in-out";
slides.style.transform = `translateX(-${index * 100}%)`;
updateDots();
}

function startAutoSlide() {
autoSlide = setInterval(() => {
    moveSlide(1);
}, 4000);
}

function stopAutoSlide() {
clearInterval(autoSlide);
}

// Start
slides.style.transform = `translateX(-${index * 100}%)`;
updateDots();
startAutoSlide();

// Pause on hover
slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

// search 
searchInput.addEventListener("keyup", ()=>{
const value = searchInput.value.toLowerCase();
    product.forEach(tag =>{
        const tagName = tag.querySelector(".product-tag").innerText.toLowerCase();
        if(tagName.includes(value)){
            tag.classList.remove("hidden");
        }
        else{
            tag.classList.add("hidden");
        }
    })
});