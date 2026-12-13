# URL Shortener with Analytics

A backend application built using **Node.js, Express.js, and MongoDB** that allows users to create shortened URLs, redirect visitors to original URLs, and track link activity.

## Features

- **User Authentication:** Register and log in using email and password.
- **JWT Authorization:** Protect private routes using JSON Web Tokens.
- **URL Shortening:** Generate unique short codes for long URLs.
- **URL Redirection:** Redirect visitors to the original URL using the generated short link.
- **Click Tracking:** Track the number of clicks on each shortened URL.
- **Click Analytics:** Store click timestamps and referral sources.
- **User-specific URLs:** Retrieve URLs created by the authenticated user.
- **MVC Architecture:** Organized codebase with models, controllers, routes, services, middleware, and utilities.

## Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JWT
- **Password Hashing:** bcryptjs
- **API Testing:** Postman

## Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── analyticsController.js
│   ├── authController.js
│   └── urlController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── Click.js
│   ├── Url.js
│   └── Users.js
│
├── routes/
│   ├── analyticsRoutes.js
│   ├── authRoutes.js
│   ├── redirectRoutes.js
│   └── urlRoutes.js
│
├── services/
│   ├── analyticsService.js
│   ├── authServices.js
│   └── urlServices.js
│
├── utils/
│   └── generateShortCode.js
│
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/KushagraKedia/url-shortener-with-analytics.git
```

### 2. Navigate to the backend directory

```bash
cd url-shortener-with-analytics/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
BASE_URL=http://localhost:5000
```

### 5. Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Log in a user | No |
| GET | `/api/auth/profile` | Access user profile | Yes |
| POST | `/api/urls/create` | Create a shortened URL | Yes |
| GET | `/:shortCode` | Redirect to original URL | No |
| GET | `/api/analytics/my-urls` | Get URLs created by the logged-in user | Yes |

### Example: Create a Short URL

**Request**

```http
POST /api/urls/create
```

Include a Bearer JWT token in the Authorization header.

**Request Body**

```json
{
  "originalUrl": "https://www.youtube.com"
}
```

The API returns the generated short code and short URL.

## Analytics

Each click on a shortened URL is recorded with:

- Associated URL
- Click timestamp
- Referral source

The application also maintains a click counter for each shortened URL.

## Security

- Passwords are hashed before being stored.
- JWT authentication protects private endpoints.
- Users can access their own URL resources through authenticated routes.
- Environment variables are used for sensitive configuration.

## Future Improvements

- Redis caching for faster URL redirection.
- Rate limiting to prevent API abuse.
- URL expiration functionality.
- Advanced analytics and dashboard.
- Deployment on AWS.

---

**Author:** Kushagra Kedia

**Project:** URL Shortener with Analytics