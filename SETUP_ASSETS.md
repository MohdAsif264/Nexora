# Asset Setup Instructions

## Product Images Location
Place your product images in: `frontend/public/assets/`

## Image Requirements
- **Format**: JPG or PNG
- **Dimensions**: 400x400px (recommended)
- **Naming**: Use descriptive names (e.g., `wireless-headphones.jpg`)

## Current Implementation
The app currently uses Unsplash images for products. To use your own images:

1. Place images in `frontend/public/assets/`
2. Update `backend/routes/products.js` with your image paths:
   ```javascript
   image: '/assets/wireless-headphones.jpg'
   ```

## Image File Names
For reference, here are the product image names:
- wireless-headphones.jpg
- smart-watch.jpg
- laptop-stand.jpg
- mechanical-keyboard.jpg
- wireless-mouse.jpg
- usb-c-hub.jpg
- webcam-hd.jpg
- desk-lamp.jpg

## Testing Images
After adding images, restart the backend server to see changes:
```bash
cd backend && npm run dev
```

