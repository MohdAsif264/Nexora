# Setup Instructions

## Prerequisites

- **Node.js** (v14 or higher) - Download from [nodejs.org](https://nodejs.org)
- **MongoDB** - Either:
  - Local installation from [mongodb.com](https://www.mongodb.com/try/download/community)
  - OR MongoDB Atlas (free cloud instance) - [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

## Quick Start

### 1. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Configure Environment

Create `backend/.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexora
```

**For MongoDB Atlas (Cloud):**
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexora
```

### 3. Start the Application

#### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```

The server will start on `http://localhost:5000`

#### Terminal 2 - Frontend (React App)
```bash
cd frontend
npm start
```

The app will open at `http://localhost:3000`

### 4. Usage

1. Browse products on the homepage
2. Click "Add to Cart" to add items
3. Click the cart icon in the header to view your cart
4. Adjust quantities or remove items
5. Click "Proceed to Checkout"
6. Fill in name and email
7. Complete order to see receipt

## Troubleshooting

### MongoDB Connection Issues

**Local MongoDB:**
- Make sure MongoDB is running: `mongod`
- Check if connection string is correct

**MongoDB Atlas:**
- Whitelist your IP address (0.0.0.0/0 for development)
- Check username/password in connection string

### Port Already in Use

Change the port in `backend/.env`:
```
PORT=5001
```

And update the API URL in `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

### CORS Errors

Make sure the backend server is running before starting the frontend.

## Project Structure

```
nexora/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API utilities
│   │   └── App.js       # Main component
│   └── package.json
└── README.md
```

## Technologies Used

- **Frontend**: React 18, Axios, CSS3
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB
- **Features**: Responsive design, Modern UI

## Bonus Features Implemented

- ✅ Database persistence with MongoDB
- ✅ Error handling throughout
- ✅ Responsive design for mobile/tablet/desktop
- ✅ Beautiful gradient UI
- ✅ Cart quantity management
- ✅ Receipt generation with order ID and timestamp

