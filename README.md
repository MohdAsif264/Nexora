# Nexora - Mock E-Commerce Shopping Cart

Full-stack shopping cart application built with React, Node/Express, and MongoDB.

## Tech Stack

- **Frontend**: React 18
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **API**: RESTful APIs

## Features

- Browse products catalog
- Add/remove items from cart
- Update quantities
- Checkout with receipt generation
- Responsive design
- Database persistence

## Getting Started

See [SETUP.md](SETUP.md) for detailed installation and setup instructions.

### Quick Start

1. **Install dependencies:**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Configure MongoDB:**
   Create `backend/.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/nexora
   ```

3. **Start the application:**
   
   Terminal 1 (Backend):
   ```bash
   cd backend && npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend && npm start
   ```

4. **Open your browser:** `http://localhost:3000`

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/cart` - Get cart items and total
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/checkout` - Process checkout

## Project Structure

```
nexora/
├── backend/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   └── public/
└── README.md
```

## License

MIT

