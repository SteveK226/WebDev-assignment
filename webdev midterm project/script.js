function getCart() {
    let saved = localStorage.getItem("cart");
    if (saved == null) {
        return [];
    }
    return JSON.parse(saved);
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function updateCount() {
    let count = document.getElementById("cart-count");
    if (count) {
        count.innerHTML = getCart().length;
    }
}


function addToCart(dish, price) {
    let cart = getCart();
    cart.push({ name: dish, price: price });
    saveCart(cart);
    updateCount();
    alert(dish + " was added to your cart.");
}


function showCartPage() {
    let box = document.getElementById("cart-items");
    if (!box) {
        return;
    }

    let cart = getCart();
    let total = 0;
    let html = "";

    if (cart.length == 0) {
        html = "<p>Your cart is empty.</p>";
    }

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
        html = html + "<div class='cart_row'>" +
            "<span>" + cart[i].name + " - $" + cart[i].price + "</span>" +
            "<button class='btn' onclick='removeItem(" + i + ")'>Remove</button>" +
            "</div>";
    }

    box.innerHTML = html;
    document.getElementById("cart-total").innerHTML = total;
}

function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCount();
    showCartPage();
}

function clearCart() {
    saveCart([]);
    updateCount();
    showCartPage();
    document.getElementById("cart-message").innerHTML = "";
}

function checkout() {
    let message = document.getElementById("cart-message");
    if (getCart().length == 0) {
        message.style.color = "red";
        message.innerHTML = "Your cart is empty.";
    } else {
        saveCart([]);
        updateCount();
        showCartPage();
        message.style.color = "green";
        message.innerHTML = "Thank you for your order!";
    }
}

updateCount();
showCartPage();

let form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let subject = document.getElementById("subject").value;
        let message = document.getElementById("message").value;
        let result = document.getElementById("result");

        if (name == "" || email == "" || subject == "" || message == "") {
            result.style.color = "red";
            result.innerHTML = "Please fill in all the fields.";
        } else if (email.indexOf("@") < 0 || email.indexOf(".") < 0) {
            result.style.color = "red";
            result.innerHTML = "Please enter a valid email.";
        } else {
            result.innerHTML = "";
            alert("Thank you " + name + "! Your message was sent.");
            form.reset();
        }
    });
}




      

