# URL Shortener with Analytics

A backend URL shortener application built using **Node.js, Express.js, MongoDB, and Redis**. It allows authenticated users to create and manage short URLs, track clicks, and view URL analytics.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.

### URL Management
- Create short URLs with randomly generated short codes.
- Redirect short URLs to their original URLs.
- Retrieve individual URLs.
- Delete URLs.
- Optional URL expiration.

### Analytics
- Track the total number of clicks.
- Store individual click records.
- Track referrers.
- Retrieve click analytics for individual URLs.
- Paginated analytics results.

### Redis Caching
- Redis integration using ioredis.
- Cache-aside pattern for URL redirection.
- Cache hit and cache miss handling.
- Cache expiration using TTL.
- Cache invalidation when a URL is deleted.
- Fallback to MongoDB when Redis is unavailable.

## Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Caching:** Redis with ioredis
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcrypt
- **API Testing:** Postman

## Project Structure

```text
backend/
├── config/
│   ├── db.js
│   └── redis.js
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/KushagraKedia/url-shortener-with-analytics.git
cd url-shortener-with-analytics/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
BASE_URL=http://localhost:5000

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=
```

Update the values according to your configuration.

### 4. Start Redis

Make sure your Redis server is running before starting the application.

### 5. Start the server

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get user profile |
| POST | `/api/urls/create` | Create a short URL |
| GET | `/api/urls/:urlId` | Get URL details |
| DELETE | `/api/urls/:urlId` | Delete a URL |
| GET | `/api/analytics/my-urls` | Get user's URLs |
| GET | `/api/analytics/:urlId/clicks` | Get click analytics |
| GET | `/:shortCode` | Redirect to original URL |

Protected endpoints require a JWT in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Redis Caching Workflow

The application uses the cache-aside pattern for URL redirection.

1. When a short URL is requested, the application checks Redis first.
2. If the URL exists in Redis, it retrieves the cached data (cache hit).
3. If the URL is not cached, it fetches the data from MongoDB (cache miss).
4. The fetched data is stored in Redis with a TTL.
5. When a URL is deleted, its corresponding Redis cache entry is invalidated.

Click counts and individual click analytics are still persisted in MongoDB.

## Future Improvements

- Redis-based rate limiting.
- Automated testing.
- API documentation using Swagger.
- Cloud deployment.

## Author

Kushagra Kedia

GitHub: [KushagraKedia](https://github.com/KushagraKedia)
