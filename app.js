let products = [
    {
        id: 1,
        title: "Гамбургер макси",
        image: "./images/burger.png",
        price: 100
    },
    {
        id: 2,
        title: "Чизбургер",
        image: "https://cdn.smt.bz/uploads/media/photo/6068808/12aa11ca6cd538da4e733a9be6ef390f.webp",
        price: 120
    },
    {
        id: 3,
        title: "ДвойнойБургер",
        image: "https://menu2go.ru/images/food/122/122_20210507185745_8281.jpg",
        price: 150
    },
];

let category = document.querySelector(".cards")
let show = products.map((data) => {
    return `
        <div class="card">
            <div class="card-image">
                <img src="${data.image}" alt="">
                <span>420</span>
            </div>
            <b>${data.title}</b>
            <p>Максимально толстый <br> слой мяса</p>
            <button onclick="addcart(${data.id})">ЗАКАЗАТЬ</button>
        </div>
    `;
});

category.innerHTML = show.join("");

category.innerHTML = show
// ---------------------------------------
let cart = document.getElementById("cart")
let close = document.getElementById("close")
let modal = document.querySelector(".modal")

cart.onclick = function() {
    modal.style.display = "block"
}
close.onclick = function() {
    modal.style.display = "none"
}

// ----------------------------------------------------------
let array = []

function addcart(id) {
    let findproduct = products.find((item) => item.id == id)
    if(findproduct){
        array.push(findproduct)
    }
    Counter()
    displaycard()
}
// -------------------------------------------------------
let count = document.querySelector(".count")

function Counter() {
    count.innerHTML = array.length
}
// -------------------------------------------------------
let modalcard = document.querySelector(".modal-card")

function displaycard() {
    const mapProduct = array.map((product, index) => {
        return `
            <div class="product">
                <img src="${product.image}" alt="">
                <div class="p-text">
                    <h2>${product.title}</h2>
                    <p>${product.price} сом</p>
                    <button onclick="removeMinus(${index})">remove</button>
                </div>
            </div>
        `;
    });

    modalcard.innerHTML = mapProduct.join("");
}


let value = 0;

const icon = document.getElementById("icon");
const text = document.querySelector(".p-text");
const modall = document.getElementById("modal-btn");

modall.onclick = function() {
    value = 0;
    icon.innerHTML = value;
}

text.onclick = function() {
    if (value > 0) {
        value--;
        icon.innerHTML = value;
    }
}

function removeMinus(minus) {
    array.splice(minus, 1);
    Counter();
    displaycard();
}