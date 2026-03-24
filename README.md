
# Neutral | Minimalist E‑Commerce Platform

A lightweight, full‑stack e‑commerce web application built with a monolithic architecture, focusing on clean UI/UX and core web fundamentals.

## Tech Stack

- Frontend
	- HTML5
	- CSS3 (Grid & Flexbox for layout)
	- Vanilla JavaScript (ES6+; no frontend frameworks to preserve a minimal footprint)
	- Client state: browser `localStorage` (shopping cart)
- Backend
	- Node.js (runtime)
	- Express.js (routing & REST API)
- Data
	- In‑repo JSON (`data.json`) used as a simple in‑memory/mock database
	- RESTful JSON API consumed by the frontend

## Core Features

- Edge‑to‑edge minimalist editorial design inspired by premium apparel brands
- Dynamic product rendering from a RESTful backend API
- Client‑side Category & Size filtering without page reloads
- Persistent shopping cart using native `localStorage`
- Interactive product detail modal windows (popups)
- Mock checkout flow (client side)

## Folder Structure

```
project-root/
├─ package.json
├─ server.js
├─ data.json
├─ README.md
└─ public/
	 ├─ index.html
	 ├─ category.html
	 ├─ cart.html
	 ├─ checkout.html
	 ├─ thankyou.html
	 ├─ css/
	 │  └─ styles.css
	 └─ js/
			├─ app.js
			└─ cart.js
```

## Setup & Installation

1. Clone the repository
```bash
git clone <repository-url>
cd <repository-folder>
```

2. Install dependencies
```bash
npm install
```

3. Start the server
```bash
npm start
# or
node server.js
```

- By default the server listens on the port defined by `process.env.PORT` or the default in `server.js`. To run on port 3000 explicitly:
```bash
PORT=3000 npm start
```

4. Open the app in your browser:
- http://localhost:3000 (or the port you set)

## API Endpoints

- GET /api/products
	- Returns the full array of product objects (JSON).
	- Optional query params:
		- `?category=men|women|kids` — filters by category
		- `?featured=true` — returns only featured items
	- Example: `/api/products?category=women`

- GET /api/products/:id
	- Returns a single product object matching `:id` or HTTP 404 if not found.
	- Example: `/api/products/w1`

## Data & Client State

- Product data is stored in `data.json` and loaded by the Express server on startup.
- Cart state is stored client‑side in `localStorage` under the key `cart` as a JSON array of items:
	- Each cart item includes `{ id, name, price, image, quantity }`.

## Notable Implementation Details

- Product cards are rendered client‑side by `public/js/app.js` using fetched JSON from `/api/products`.
- Filtering (category/type) is implemented purely on the client by toggling visibility of product card elements based on `data-` attributes.
- Product detail modal is a DOM‑injected overlay that populates on demand via `/api/products/:id`.
- Checkout is a mock client flow (no payment gateway or server‑side order persistence).

## Why this Stack?

Vanilla JavaScript and Express were chosen intentionally to highlight mastery of core web fundamentals:
- Minimal tooling keeps the bundle size small and the architecture visible.
- Building UI and interactivity with DOM APIs demonstrates practical knowledge of browser behavior, accessibility basics, and performance.
- Express provides a lightweight server and simple REST interface without the complexity of heavier backends — ideal for a college project showcasing full‑stack fundamentals.

## Development Notes

- To add or edit products, modify `data.json` (IDs are referenced by client code).
- The UI is intentionally framework‑free; adding a frontend framework will require adjusting how products are rendered and state is managed.
- For local debugging, use the browser devtools to inspect `localStorage.cart` and to watch network calls to the `/api` endpoints.

---

Feel free to fork and extend: this project is deliberately simple so it can be used as a learning base for routing, REST APIs, client‑side state, and responsive layout techniques.
