# MVC Architecture Documentation

This project follows the **Model-View-Controller (MVC)** architectural pattern for better code organization, maintainability, and scalability.

## 📁 Project Structure

```
backend/
├── config/                 # Configuration files
│   ├── database.js        # MongoDB connection setup
│   └── constants.js       # Application constants
│
├── controllers/           # Business logic layer
│   ├── journalController.js      # Journal CRUD operations
│   ├── emotionController.js      # Emotion detection & burnout
│   └── analyticsController.js    # Analytics & insights
│
├── models/               # Data models (Mongoose schemas)
│   └── JournalEntry.js  # Journal entry schema
│
├── routes/               # Route definitions
│   ├── journalRoutes.js        # Journal endpoints
│   ├── emotionRoutes.js        # Emotion endpoints
│   └── analyticsRoutes.js      # Analytics endpoints
│
├── services/             # External services & utilities
│   └── aiService.js     # AI/ML integration (Groq)
│
├── middleware/           # Custom middleware
│   ├── cors.js          # CORS configuration
│   ├── logger.js        # Request logging
│   └── errorHandler.js  # Error handling
│
├── index.js             # Application entry point
├── package.json         # Dependencies
└── .env                 # Environment variables
```

## 🏗️ Architecture Layers

### 1. **Models** (`/models`)

- Define data structure and database schemas
- Handle data validation
- Interact with MongoDB through Mongoose

**Example:**

```javascript
// models/JournalEntry.js
const journalEntrySchema = new mongoose.Schema({
  rawInput: String,
  journalEntry: String,
  createdAt: Date,
});
```

### 2. **Views** (API Responses)

- JSON responses sent to clients
- Handled implicitly through `res.json()`

### 3. **Controllers** (`/controllers`)

- Handle business logic
- Process requests and responses
- Call services and models
- No direct route definitions

**Example:**

```javascript
// controllers/journalController.js
const createJournalEntry = async (req, res) => {
  const journal = await generateJournal(text);
  await journalEntry.save();
  res.json({ success: true, journal });
};
```

### 4. **Routes** (`/routes`)

- Define API endpoints
- Map URLs to controller functions
- Keep routes clean and simple

**Example:**

```javascript
// routes/journalRoutes.js
router.post("/", createJournalEntry);
router.get("/", getAllJournals);
```

### 5. **Services** (`/services`)

- External API integrations
- Utility functions
- AI/ML operations
- Reusable business logic

### 6. **Middleware** (`/middleware`)

- Request/response processing
- Authentication (future)
- Logging
- Error handling
- CORS

### 7. **Config** (`/config`)

- Database connections
- Environment variables
- Application constants

## 🔄 Request Flow

```
Client Request
    ↓
index.js (Entry Point)
    ↓
Middleware (CORS, Logger)
    ↓
Routes (URL Mapping)
    ↓
Controllers (Business Logic)
    ↓
Services (AI/External APIs) ←→ Models (Database)
    ↓
Response to Client
```

## 📡 API Endpoints

### Journal Operations

- `POST /api/journal` - Create journal entry
- `GET /api/journals` - Get all journals
- `GET /api/journal/:id` - Get specific journal
- `DELETE /api/journal/:id` - Delete journal

### Emotion Analysis

- `POST /api/emotions` - Detect emotions from text
- `POST /api/burnout` - Calculate burnout score

### Analytics

- `GET /api/analyze` - Get comprehensive analytics

## 🎯 Benefits of MVC Structure

### ✅ **Separation of Concerns**

- Each layer has a single responsibility
- Easier to understand and maintain

### ✅ **Scalability**

- Easy to add new features
- Can grow without restructuring

### ✅ **Testability**

- Controllers and services can be unit tested
- Mock dependencies easily

### ✅ **Reusability**

- Services can be used across controllers
- Middleware can be applied to multiple routes

### ✅ **Maintainability**

- Changes in one layer don't affect others
- Clear structure for team collaboration

### ✅ **Code Organization**

- Easy to locate specific functionality
- Consistent patterns throughout

## 🚀 Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Server runs on http://localhost:3000
```

## 🔧 Environment Variables

Create a `.env` file:

```
DATABASE_URL=mongodb://...
GROQ_API_KEY=your_groq_api_key
PORT=3000
NODE_ENV=development
```

## 📝 Best Practices

1. **Controllers**: Keep them thin - delegate to services
2. **Services**: Pure business logic, no HTTP concerns
3. **Models**: Only database schema and validation
4. **Routes**: Just map URLs to controllers
5. **Middleware**: Reusable across multiple routes
6. **Error Handling**: Centralized in errorHandler middleware

## 🔮 Future Enhancements

- [ ] Add authentication middleware
- [ ] Implement validation middleware
- [ ] Add unit tests for controllers
- [ ] Add integration tests for routes
- [ ] Implement caching layer
- [ ] Add rate limiting
- [ ] API documentation (Swagger)

## 📚 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **groq-sdk**: AI service
- **dotenv**: Environment variables
- **nodemon**: Development auto-restart

---

**Created**: January 2026  
**Architecture**: MVC Pattern  
**Language**: Node.js + Express
