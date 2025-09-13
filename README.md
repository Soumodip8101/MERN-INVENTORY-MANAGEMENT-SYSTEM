# 📦 Inventory Management System

A simple CRUD (Create, Read, Update, Delete) inventory management application built with the MERN stack (MongoDB, Express.js, Node.js, and vanilla JavaScript frontend).

## 🚀 Features

- **Add Items**: Create new inventory items with name, quantity, price, and optional category
- **View Items**: Display all items in a responsive table with total value calculation
- **Edit Items**: Update existing items with new information
- **Delete Items**: Remove items from inventory with confirmation
- **Real-time Updates**: Changes are immediately reflected in the UI
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup language
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - No frameworks, pure JS
- **Fetch API** - For HTTP requests

## 📁 Project Structure

```
inventory-management-system/
├── public/
│   ├── index.html          # Main HTML file
│   ├── style.css           # CSS styles
│   └── script.js           # Frontend JavaScript
├── models/
│   └── Item.js             # Mongoose model
├── routes/
│   └── items.js            # API routes
├── server.js               # Express server
├── package.json            # Dependencies
├── config.env              # Environment variables
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **npm** (comes with Node.js)

### Installation

1. **Clone or download this project**
   ```bash
   cd inventory-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Start MongoDB service
   - The app will connect to `mongodb://localhost:27017/inventory_db`

   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get your connection string
   - Update `config.env` with your MongoDB URI

4. **Start the application**
   ```bash
   npm start
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5000`
   - Start managing your inventory!

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update item by ID |
| DELETE | `/api/items/:id` | Delete item by ID |

### Example API Usage

**Create Item:**
```javascript
fetch('http://localhost:5000/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Laptop',
    quantity: 5,
    price: 999.99,
    category: 'Electronics'
  })
});
```

## 🎯 How to Use

1. **Add Items**: Fill out the form with item details and click "Add Item"
2. **View Items**: All items are displayed in the table below the form
3. **Edit Items**: Click the "Edit" button next to any item to modify it
4. **Delete Items**: Click the "Delete" button and confirm to remove an item
5. **Categories**: Use categories to organize your items (optional)

## 🔧 Customization

### Adding New Fields
1. Update the `Item` model in `models/Item.js`
2. Add the field to the HTML form in `public/index.html`
3. Update the form handling in `public/script.js`
4. Modify the table display in the `displayItems()` function

### Styling
- Modify `public/style.css` to change the appearance
- The design is responsive and uses modern CSS features
- Color scheme can be easily customized

## 🐛 Troubleshooting

### Common Issues

1. **"Cannot connect to MongoDB"**
   - Ensure MongoDB is running locally
   - Check the connection string in `config.env`
   - Verify MongoDB service is started

2. **"Failed to load items"**
   - Check if the server is running on port 5000
   - Verify the API endpoints are working
   - Check browser console for errors

3. **CORS errors**
   - The app includes CORS middleware
   - Ensure you're accessing via `http://localhost:5000`

## 📝 Learning Objectives

This project demonstrates:
- **RESTful API design** with Express.js
- **Database operations** with MongoDB and Mongoose
- **Frontend-backend communication** using Fetch API
- **CRUD operations** in a full-stack application
- **Form handling** and validation
- **Responsive web design**
- **Error handling** and user feedback

## 🎓 College Project Features

- **Clean, well-commented code** for easy understanding
- **Modular structure** separating concerns
- **Professional UI/UX** with modern design
- **Comprehensive documentation**
- **Error handling** and validation
- **Responsive design** for all devices

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Happy Coding! 🚀**
