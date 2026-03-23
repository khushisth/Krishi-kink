# Krishi-link

A farm-to-consumer platform connecting local farmers with consumers for fresh, organic produce.

## Tech Stack

- **Frontend**: React 18, React Router DOM 6, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MySQL 8.x

## Project Structure

```
krishi-link/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       ├── pages/          # Page components
│       ├── context/        # React Context (Auth)
│       ├── services/       # API services
│       └── styles/         # Global styles
├── server/                 # Express backend
│   ├── config/             # Database config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── routes/             # API routes
│   └── utils/              # Helper functions
└── database/               # SQL schema and seeds
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- MySQL 8.x
- npm or yarn

### Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE krishi_link;
```

2. Run the schema file:
```bash
mysql -u root -p krishi_link < database/schema.sql
```

3. (Optional) Seed the database:
```bash
mysql -u root -p krishi_link < database/seed.sql
```

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Start the server:
```bash
npm run dev
```

The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The app will run on http://localhost:3000

## Default Credentials (from seed data)

- **Admin**: admin@krishi-link.com / admin123
- **Farmer**: farmer1@krishi-link.com / farmer123

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login
- GET `/api/auth/me` - Get current user

### Products
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get single product
- POST `/api/products` - Create product (Admin/Farmer)
- PUT `/api/products/:id` - Update product (Admin/Farmer)
- DELETE `/api/products/:id` - Delete product (Admin)

### Categories
- GET `/api/categories` - Get all categories
- POST `/api/categories` - Create category (Admin)
- PUT `/api/categories/:id` - Update category (Admin)
- DELETE `/api/categories/:id` - Delete category (Admin)

### Team Members
- GET `/api/team` - Get all team members
- POST `/api/team` - Create team member (Admin)
- PUT `/api/team/:id` - Update team member (Admin)
- DELETE `/api/team/:id` - Delete team member (Admin)

### Farmer Stories
- GET `/api/stories` - Get all stories
- POST `/api/stories` - Create story (Admin)
- PUT `/api/stories/:id` - Update story (Admin)
- DELETE `/api/stories/:id` - Delete story (Admin)

### Impact Stats
- GET `/api/stats` - Get all stats
- POST `/api/stats` - Create stat (Admin)
- PUT `/api/stats/:id` - Update stat (Admin)
- DELETE `/api/stats/:id` - Delete stat (Admin)

### Contact
- POST `/api/contact` - Send contact message
- GET `/api/contact` - Get all messages (Admin)
- PUT `/api/contact/:id/read` - Mark as read (Admin)

### Newsletter
- POST `/api/newsletter` - Subscribe to newsletter
- GET `/api/newsletter` - Get subscribers (Admin)

## Features

- 🛒 Product browsing with filters and search
- 👤 User authentication (JWT)
- 👨‍🌾 Farmer and Admin roles
- 📱 Responsive design
- 🌿 Organic product badges
- 📊 Impact statistics dashboard
- 📝 Farmer stories
- 📧 Contact form and newsletter
- 🔐 Admin dashboard for management

## License

MIT
