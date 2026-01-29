# Emotion Buddy Backend

AI-powered backend service for Emotion Buddy - a mental wellness journaling application.

## Features

- 📝 Smart journal entry generation using AI
- 😊 Emotion detection and analysis
- 🔥 Burnout score calculation
- 🤖 Powered by GROQ AI

## Tech Stack

- Node.js
- Express.js
- GROQ SDK
- MongoDB (optional)
- dotenv

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- GROQ API key

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd BACKEND/backend
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

```bash
cp .env.example .env
```

4. Edit `.env` file and add your credentials:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
DATABASE_URL=mongodb://localhost:27017/EmotionBuddy
```

### Running the Server

Development mode with auto-reload:

```bash
npm run dev
```

Production mode:

```bash
node index.js
```

The server will start on `http://localhost:3000`

## API Endpoints

### 1. POST `/api/journal`

Generate AI-enhanced journal entry from raw text.

**Request:**

```json
{
  "text": "I had a stressful day at work today"
}
```

**Response:**

```json
{
  "success": true,
  "journalEntry": "Enhanced journal entry text..."
}
```

### 2. POST `/api/emotions`

Detect emotions from text.

**Request:**

```json
{
  "text": "I feel overwhelmed and anxious"
}
```

**Response:**

```json
{
  "success": true,
  "emotions": [
    { "name": "anxious", "intensity": 8 },
    { "name": "overwhelmed", "intensity": 7 }
  ]
}
```

### 3. POST `/api/analyze`

Complete analysis including journal, emotions, and burnout score.

**Request:**

```json
{
  "text": "Work has been exhausting lately"
}
```

**Response:**

```json
{
  "success": true,
  "journal": "...",
  "emotions": [...],
  "burnoutScore": 65
}
```

### 4. POST `/api/burnout`

Calculate burnout score from emotions.

**Request:**

```json
{
  "emotions": [
    { "name": "stressed", "intensity": 8 },
    { "name": "tired", "intensity": 7 }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "burnoutScore": 75
}
```

## Environment Variables

| Variable     | Description                 | Required |
| ------------ | --------------------------- | -------- |
| GROQ_API_KEY | Your GROQ API key           | Yes      |
| PORT         | Server port (default: 3000) | No       |
| DATABASE_URL | MongoDB connection string   | No       |

## Error Handling

All endpoints return errors in the following format:

```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

## CORS Configuration

CORS is enabled for all origins. For production, update the CORS settings in `index.js`:

```javascript
res.header("Access-Control-Allow-Origin", "your-frontend-domain.com");
```

## License

ISC
