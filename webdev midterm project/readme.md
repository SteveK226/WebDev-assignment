FoodXpress - Restaurant Website

FoodXpress is a simple multi-page frontend website for a restaurant, made for my web development midterm project. It uses only basic HTML, CSS and JavaScript.

Pages

The website has 6 pages. The home page (home.html) shows a welcome section with a big image and a Get Started button. The Menu page (menu.html) shows the dishes with their prices and an Order button. The Chef page (chef.html) presents the chef. The Reviews page (reviews.html) shows reviews from clients. The Contact page (contact.html) has a contact form. The Cart page (cart.html) shows the number of items ordered and the total price.

Every page has the same navbar and footer.

Features

The contact form is checked with JavaScript. All the fields (name, email, subject and message) are required, and the email must contain an @. A red error message is shown if something is wrong, and a green message is shown when the form is correct.

The shopping cart works like this. The Order buttons on the Menu page add a dish to the cart. The Cart button in the navbar shows the number of items. The cart page shows the number of items and the total price, with a Clear Cart button and a Checkout button. The cart is saved in the browser with localStorage, so it stays when you change pages.

The layout uses Flexbox for the navbar, the cards, the chef section and the footer. The footer always stays at the bottom of the page, even on short pages. The website is also responsive: on small screens the navbar, the chef section and the footer are stacked, using a media query.

Files

The project folder contains the 6 HTML pages (home.html, menu.html, chef.html, reviews.html, contact.html and cart.html), one CSS file called style.css, one JavaScript file called script.js, an images folder, and this readme.md file. The CSS and the JavaScript are in external files, shared by every page, and are linked in each page with a link tag and a script tag.

How the cart works

Only two numbers are saved in localStorage: count, which is the number of dishes ordered, and total, which is the total price. The file script.js has four small functions. showCart() shows the numbers on the page. addToCart() adds one dish. clearCart() resets the cart. checkout() confirms the order and empties the cart.