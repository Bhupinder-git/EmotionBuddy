# MongoDB Integration for Journal Entries

## Summary

Successfully integrated MongoDB to store journal entries when they are created via the API.

## Changes Made:

### 1. Database Model Created

**File:** `models/JournalEntry.js`

- Created a Mongoose schema for storing journal entries
- Fields:
  - `rawInput`: The scrambled words/text input from the user
  - `journalEntry`: The generated journal entry
  - `createdAt`: Timestamp (auto-generated)

### 2. Updated Main Server File

**File:** `index.js`

- Added MongoDB connection using mongoose
- Database URL from `.env` file: `mongodb://localhost:27017/EmotionBuddy`
- Modified `/api/journal` endpoint to save entries to MongoDB
- Added new endpoints:
  - `GET /api/journals` - Retrieve all journal entries (sorted by newest first)
  - `GET /api/journal/:id` - Retrieve a specific journal entry by ID

### 3. Enhanced Test File

**File:** `test.html`

- Improved UI with better styling
- Added button to create journal entries
- Added button to fetch and display all journal entries from database
- Shows entry details including ID, timestamps, and content

## API Endpoints:

### POST /api/journal

Creates a new journal entry and saves it to MongoDB.
**Request Body:**

```json
{
  "text": "stressed work deadlines meetings overwhelmed tired anxious"
}
```

**Response:**

```json
{
  "success": true,
  "journalEntry": "Today was really tough at work...",
  "id": "67xxxxxxxxxxxxxxxxxxxxxx"
}
```

### GET /api/journals

Retrieves all journal entries from the database.
**Response:**

```json
{
  "success": true,
  "count": 5,
  "journals": [...]
}
```

### GET /api/journal/:id

Retrieves a specific journal entry by its MongoDB ID.
**Response:**

```json
{
  "success": true,
  "journal": {...}
}
```

## How to Test:

### Option 1: Using the Test HTML File

1. Start your server: `node index.js`
2. Make sure MongoDB is running locally
3. Open `test.html` in a web browser
4. Click "Create Journal Entry" to test creation
5. Click "Get All Journals" to see all stored entries

### Option 2: Using PowerShell

```powershell
# Create a journal entry
$body = '{"text":"feeling tired after going to gym"}'
Invoke-RestMethod -Uri "http://localhost:3000/api/journal" -Method POST -ContentType "application/json" -Body $body

# Get all journals
Invoke-RestMethod -Uri "http://localhost:3000/api/journals" -Method GET
```

### Option 3: Using curl (from bash/terminal)

```bash
# Create a journal entry
curl -X POST http://localhost:3000/api/journal \
  -H "Content-Type: application/json" \
  -d '{"text": "stressed work deadlines meetings"}'

# Get all journals
curl http://localhost:3000/api/journals
```

## Database Setup:

- MongoDB URL: `mongodb://localhost:27017/EmotionBuddy`
- Database name: `EmotionBuddy`
- Collection: `journalentries`
- Make sure MongoDB is running locally on port 27017

## Console Logs:

When a journal entry is saved, you'll see:

```
✅ Connected to MongoDB
Generating journal...
💾 Journal entry saved to database
```
