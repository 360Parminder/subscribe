# Subscribe API

API for collecting email subscriptions for upcoming/coming soon projects.

## Features

- ✅ Save email and project name to MongoDB
- ✅ Email validation
- ✅ Prevent duplicate subscriptions
- ✅ Track subscription timestamp
- ✅ CORS enabled
- ✅ RESTful API endpoints

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update `MONGODB_URI` with your MongoDB connection string

3. **Start the server:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Subscribe to a project
```
POST /api/subscribe
Content-Type: application/json

{
  "email": "user@example.com",
  "projectName": "My Awesome Project"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Successfully subscribed! We will notify you when the project launches.",
  "data": {
    "email": "user@example.com",
    "projectName": "My Awesome Project",
    "subscribedAt": "2026-01-13T10:30:00.000Z"
  }
}
```

### Get all subscriptions (Admin)
```
GET /api/subscriptions
GET /api/subscriptions?projectName=My%20Awesome%20Project
```

### Get single subscription
```
GET /api/subscriptions/:id
```

### Delete subscription (Unsubscribe)
```
DELETE /api/subscriptions/:id
```

### Health check
```
GET /health
```

## Database Schema

**Subscription Model:**
- `email` (String, required, validated)
- `projectName` (String, required)
- `subscribedAt` (Date, auto-generated)
- `isNotified` (Boolean, default: false)
- Compound unique index on `email` + `projectName`

## Example Usage

```bash
# Subscribe a user
curl -X POST http://localhost:3000/api/subscribe \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "projectName": "New SaaS Launch"
  }'

# Get all subscriptions for a project
curl http://localhost:3000/api/subscriptions?projectName=New%20SaaS%20Launch
```

## Technologies

- Node.js
- Express.js
- MongoDB + Mongoose
- CORS
- dotenv

## License

ISC
