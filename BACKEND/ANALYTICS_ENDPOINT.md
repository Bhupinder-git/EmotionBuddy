# Analytics Endpoint Documentation

## Updated `/api/analyze` Endpoint

The `/api/analyze` endpoint has been changed from POST to GET and now generates analytics data based on ALL saved journal entries in the MongoDB database.

### Endpoint Details

**Method:** `GET`  
**URL:** `/api/analyze`  
**Authentication:** None required

### Response Format

The endpoint returns three types of analytics data:

```json
{
  "success": true,
  "totalJournals": 5,
  "emotionalData": [
    {
      "day": "Mon",
      "happiness": 65,
      "sadness": 35,
      "anger": 20,
      "contentment": 70
    },
    {
      "day": "Tue",
      "happiness": 72,
      "sadness": 28,
      "anger": 15,
      "contentment": 75
    },
    {
      "day": "Wed",
      "happiness": 68,
      "sadness": 32,
      "anger": 25,
      "contentment": 72
    },
    {
      "day": "Thu",
      "happiness": 78,
      "sadness": 22,
      "anger": 10,
      "contentment": 80
    },
    {
      "day": "Fri",
      "happiness": 85,
      "sadness": 15,
      "anger": 8,
      "contentment": 88
    },
    {
      "day": "Sat",
      "happiness": 88,
      "sadness": 12,
      "anger": 5,
      "contentment": 90
    },
    {
      "day": "Sun",
      "happiness": 75,
      "sadness": 25,
      "anger": 15,
      "contentment": 78
    }
  ],
  "moodData": [
    {
      "time": "6 AM",
      "energetic": 40,
      "calm": 60,
      "anxious": 20,
      "focused": 35
    },
    {
      "time": "9 AM",
      "energetic": 70,
      "calm": 55,
      "anxious": 15,
      "focused": 75
    },
    {
      "time": "12 PM",
      "energetic": 65,
      "calm": 50,
      "anxious": 25,
      "focused": 70
    },
    {
      "time": "3 PM",
      "energetic": 50,
      "calm": 45,
      "anxious": 40,
      "focused": 55
    },
    {
      "time": "6 PM",
      "energetic": 75,
      "calm": 65,
      "anxious": 20,
      "focused": 60
    },
    {
      "time": "9 PM",
      "energetic": 45,
      "calm": 80,
      "anxious": 15,
      "focused": 35
    }
  ],
  "stressData": [
    {
      "week": "Week 1",
      "stressLevel": 62,
      "sleepHours": 6.5,
      "exerciseMin": 30
    },
    { "week": "Week 2", "stressLevel": 58, "sleepHours": 7, "exerciseMin": 45 },
    {
      "week": "Week 3",
      "stressLevel": 70,
      "sleepHours": 5.5,
      "exerciseMin": 20
    },
    { "week": "Week 4", "stressLevel": 45, "sleepHours": 8, "exerciseMin": 60 },
    {
      "week": "Week 5",
      "stressLevel": 52,
      "sleepHours": 7.5,
      "exerciseMin": 50
    }
  ]
}
```

### Data Explanation

#### 1. Emotional Data (By Day of Week)

Shows average emotional scores for each day of the week based on journal entries created on those days.

- **happiness**: Score 0-100 based on positive emotions (happy, excited, confident)
- **sadness**: Score 0-100 based on negative emotions (sad, tired)
- **anger**: Score 0-100 based on anger-related emotions (frustrated, angry)
- **contentment**: Score 0-100 based on calm emotions (calm, content)

#### 2. Mood Data (By Time of Day)

Shows average mood scores grouped by time brackets throughout the day.

- **energetic**: Energy level 0-100
- **calm**: Calmness level 0-100
- **anxious**: Anxiety level 0-100
- **focused**: Focus level 0-100

Time brackets:

- 6 AM: 5:00-7:59
- 9 AM: 8:00-10:59
- 12 PM: 11:00-13:59
- 3 PM: 14:00-16:59
- 6 PM: 17:00-19:59
- 9 PM: 20:00-4:59

#### 3. Stress Data (Last 5 Weeks)

Shows stress trends over the past 5 weeks.

- **stressLevel**: Average stress score 0-100 based on stress-related emotions
- **sleepHours**: Estimated sleep hours (inverse relationship with stress)
- **exerciseMin**: Estimated exercise minutes (inverse relationship with stress)

### How It Works

1. **Fetches all journals** from MongoDB sorted by creation date
2. **Analyzes emotions** in each journal entry using the AI emotion detection
3. **Groups data** by:
   - Day of week for emotional trends
   - Time of day for mood patterns
   - Week for stress tracking
4. **Calculates averages** for each group
5. **Returns aggregated data** for visualization

### Usage Examples

#### PowerShell

```powershell
# Get analytics
$analytics = Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" -Method GET

# View emotional data
$analytics.emotionalData

# View mood data
$analytics.moodData

# View stress data
$analytics.stressData
```

#### JavaScript/Fetch

```javascript
const response = await fetch("http://localhost:3000/api/analyze");
const data = await response.json();

console.log("Total journals analyzed:", data.totalJournals);
console.log("Emotional data:", data.emotionalData);
console.log("Mood data:", data.moodData);
console.log("Stress data:", data.stressData);
```

#### curl

```bash
curl http://localhost:3000/api/analyze
```

### Notes

- If no journal entries exist, returns empty arrays for all data types
- Emotion detection uses the AI service for each journal entry
- Default values are provided for days/times with no entries
- All scores are normalized to 0-100 scale for consistency

### Performance

The endpoint processes all saved journals, so response time may increase with more entries. The AI emotion detection is called for each journal entry, which may take several seconds for large datasets.
