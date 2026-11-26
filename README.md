# 🛒 E-Commerce Store

> A responsive e-commerce shopping app built with React and TypeScript. Browse products, search and filter the catalog, view product details, manage your cart with quantity controls, and see a live order summary, all powered by a real REST API.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://hamza-leon120.github.io/e-commerce-store/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/hamza-leon120/e-commerce-store)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## 🚀 Live Demo

👉 [https://hamza-leon120.github.io/e-commerce-store/](https://hamza-leon120.github.io/e-commerce-store/)

---

## 📸 Preview

### 📦 Products
![Products Preview](/src/img/Screenshot%202026-11-26%20234223.png)

### 🔍 Product Details
![Product Preview](/src/img/Screenshot%202026-11-26%20234308.png)

### 🛒 Cart
![Cart Preview](/src/img/Screenshot%202026-11-26%20234340.png)

---

## ✨ Features

- 🛍️ Browse all products fetched from a live REST API, with loading and error states
- 🔎 Search products by title from the header search bar
- 🎛️ Filter by category and by minimum / maximum price, with a "Clear all" button
- 🔍 Click any product to view full details (title, description, category, rating, price)
- ⭐ Visual star rating based on real product rating data
- 🛒 Add products to the cart from both the product grid and the product detail page
- ➕➖ Increase or decrease quantity directly from the grid, the detail page, or the cart
- 🗑️ Remove items from the cart with one click (decreasing from 1 also removes the item)
- 🔴 Live cart counter badge in the header
- 💰 Live order summary with subtotal, delivery fee, and total
- 📌 Sticky header that follows you as you scroll
- 🚫 Friendly messages for empty cart, no search results, and unknown product URLs
- 📱 Fully responsive: works on mobile, tablet, and desktop
- 🔗 Multi-page navigation with React Router

---

## 🛠️ Built With

| Technology | Purpose |
|------------|---------|
| **React** | UI framework |
| **TypeScript** | Static typing for props, state, and API data |
| **React Router DOM** | Client-side routing & navigation |
| **Custom Hooks** | Reusable cart logic (`useAddToCart`, `useCartQuantity`) |
| **SCSS** | Styling & responsive layout |
| **FakeStore API** | Product data source |
| **Font Awesome** | Icons (cart, stars, trash, arrow, sliders) |
| **GitHub Pages** | Hosting & deployment |

---

## 📂 Project Structure

```
e-commerce-store/
├── public/
├── src/
│   ├── component/
│   │   ├── Header.tsx           # Navigation bar, search input & cart badge
│   │   └── Product.tsx          # Single product detail page
│   ├── pages/
│   │   ├── Products.tsx         # Product grid with search & filters (home page)
│   │   └── Cart.tsx             # Shopping cart page & order summary
│   ├── custom hook/
│   │   ├── useAddToCart.tsx     # Add a product to the cart (or bump its quantity)
│   │   └── useCartQuantity.tsx  # Increase / decrease item quantity
│   ├── types/
│   │   └── product.ts           # Product & cart item TypeScript types
│   ├── scss/
│   │   ├── style.scss           # SCSS source styles
│   │   ├── style.css            # Compiled CSS
│   │   └── style.css.map        # Source map
│   ├── App.tsx                  # Root component, global state & routing
│   └── main.tsx                 # App entry point
├── .gitignore
├── package.json
└── README.md
```

---

## 🧭 Routes

| Path | Page |
|------|------|
| `/` | Product grid with search and filters |
| `/product/:id` | Product details |
| `/cart` | Shopping cart & order summary |

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/hamza-leon120/e-commerce-store.git

# 2. Navigate into the project folder
cd e-commerce-store

# 3. Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open the local URL shown in your terminal (usually [http://localhost:5173](http://localhost:5173)) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Runs the app in development mode |
| `npm run build` | Builds the app for production |
| `npm run preview` | Previews the production build locally |
| `npm run deploy` | Deploys to GitHub Pages |

---

## 🔌 API Used

This project uses the **[FakeStore API](https://fakestoreapi.com/)**, a free REST API that provides real e-commerce product data including titles, prices, images, categories, and ratings.

```
GET https://fakestoreapi.com/products
```

---

## 🔮 Future Improvements

- 🔐 User authentication (login / register)
- 💳 Checkout and payment integration
- 💾 Persist the cart between visits (localStorage)
- 📦 Order history page
- 🌙 Dark mode support

---

## 👤 Author

**Aymen (Hamza)**

- 🐙 GitHub: [@hamza-leon120](https://github.com/hamza-leon120)
- 📧 Email: [haaymen20@gmail.com](mailto:haaymen20@gmail.com)
- 🌐 Portfolio: [hamza-leon120.github.io/my-profail](https://hamza-leon120.github.io/my-profail/)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">Made with ❤️ by <a href="https://github.com/hamza-leon120">Aymen</a></p>
