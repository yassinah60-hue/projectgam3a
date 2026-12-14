# Everwear – Online Clothing Store

## Project idea
Everwear is a small e-commerce website for a fictional clothing brand that sells simple everyday basics.
Visitors can browse clothing, search/filter/sort, view product details, pick a size, add items to a cart and place an order.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home page with hero, new arrivals and store benefits |
| `shop.html` | All products with search, category filter and sorting |
| `product.html?id=1` | Product detail page with size picker (the `id` in the link decides which product shows) |
| `cart.html` | Cart with quantity buttons, remove, totals and checkout form |
| `contact.html` | Contact form with validation |

## Features (JavaScript)
- Products stored in one array (`PRODUCTS`) and shown on pages dynamically
- Live search, category filter and sorting
- Size picker (must choose a size before adding to cart); the same item in two sizes becomes two cart lines
- Cart saved in `localStorage` (survives refresh and works across pages)
- Cart badge in the header, quantity change, remove item, free shipping over $60
- Form validation with error messages (checkout and contact)
- Order confirmation with a random order number
- Mobile menu and "added to cart" notification

## Folder structure
```
everwear/
├── index.html
├── shop.html
├── product.html
├── cart.html
├── contact.html
├── css/style.css      (all styles)
├── js/main.js         (all JavaScript)
├── images/            (logo + product images, SVG)
└── README.md
```

## How to run
No installation needed. Unzip the folder and double-click `index.html` to open it in a browser.
Optional: in VS Code, right-click `index.html` and choose "Open with Live Server".
The internet is only used for Google Fonts; without it the site uses fallback fonts.

## Responsive design
CSS Grid and Flexbox adapt the layout for desktop, tablet and mobile. Below 800px the menu becomes a hamburger button
and columns stack vertically.

## Screenshots
Add screenshots (home, shop, product, cart, contact, mobile view) to a `screenshots/` folder before submitting.
