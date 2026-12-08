# Admin Interface - Features Guide

## 🎯 Access Point
- **URL**: `/admin`
- **Required Email**: `lsj@byu.edu`
- **Authentication**: Via login page

## 📊 Feature 1: View Vote Totals

### Display Format
```
Admin Dashboard

Rank | Name              | Votes
-----|-------------------|------
 1   | Alice Johnson     | 42
 2   | Bob Smith         | 38
 3   | Charlie Brown     | 35
 4   | Diana Prince      | 28
 5   | Eve Martinez      | 15
```

### Real-Time Updates
- Vote counts update automatically as voters cast ballots
- WebSocket connection ensures real-time synchronization
- No page refresh required
- Rankings update instantly

### Display Features
- Automatic sorting by vote count (descending)
- Clear ranking numbers
- Candidate names and vote totals
- Loading state while data is fetched
- Empty state message if no candidates loaded

## 📁 Feature 2: Upload Candidates

### File Format
Upload a JSON file with the following structure:

```json
{
  "candidate": [
    {
      "name": "Candidate Name",
      "url": "https://example.com/profile",
      "votes": 0,
      "id": "unique_id"
    }
  ]
}
```

### Upload Process
1. Click "Choose JSON file" button
2. Select your candidate list JSON file
3. File is validated for correct format
4. Data is sent to server
5. Success message shows number of candidates uploaded
6. Table automatically updates

### Sample File
A `sample_candidates.json` file is provided in the root directory with 5 example candidates.

### What Gets Reset
When you upload candidates:
- ✅ All existing candidates are replaced
- ✅ All vote counts reset to 0
- ✅ All user voting history is cleared
- ⚠️ **This cannot be undone** - use with caution

## 🎨 User Interface

### Layout
```
┌─────────────────────────────────────┐
│  Admin Dashboard        [Logout]    │
├─────────────────────────────────────┤
│                                     │
│  Upload Candidates                  │
│  ┌─────────────────────────────┐   │
│  │ [Choose JSON file]          │   │
│  └─────────────────────────────┘   │
│  ✓ Upload successful message        │
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Candidate Vote Totals              │
│  ┌─────────────────────────────┐   │
│  │ Rank │ Name  │ Votes       │   │
│  ├──────┼───────┼─────────────┤   │
│  │  1   │ Alice │ 42          │   │
│  │  2   │ Bob   │ 38          │   │
│  │  3   │ Eve   │ 35          │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

### Color Scheme
- **Background**: Dark gray (#313131)
- **Cards**: Purple-gray (rgb(89, 88, 106))
- **Vote numbers**: Yellow (#ffde69)
- **Success messages**: Green (#76d77c)
- **Error messages**: Orange (#d77c16)

## 🔐 Security Features

- ✅ Email-based authorization
- ✅ File format validation (must be valid JSON)
- ✅ Candidate data structure validation
- ✅ Server-side API protection
- ✅ WebSocket message validation
- ✅ Automatic session logout capability

## 🔄 Real-Time Behavior

### How It Works
1. Admin dashboard loads all candidates
2. Subscribes to candidate updates via WebSocket
3. As voters cast votes, messages broadcast to all connected clients
4. Admin interface receives updates and refreshes the table
5. Rankings recalculate automatically based on new vote counts

### Example Flow
```
Voter clicks "Vote" for Alice
    ↓
Vote message sent via WebSocket
    ↓
Backend updates database (Alice votes: 41 → 42)
    ↓
Message broadcast to all clients including admin
    ↓
Admin interface updates:
  - Alice's vote count changes from 41 to 42
  - Rankings potentially shift if vote counts change order
  - Table refreshes instantly
```

## 📝 Candidate Data Structure

Each candidate record contains:

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| name  | string | Yes | Candidate's full name |
| url   | string | Yes | Link to candidate's portfolio/website |
| votes | number | Yes | Initial vote count (typically 0) |
| id    | string | Yes | Unique identifier, used in backend |

### Example
```json
{
  "name": "Sarah Chen",
  "url": "https://sarahchen.dev",
  "votes": 0,
  "id": "sarah-chen"
}
```

## ⚠️ Error Handling

The admin interface gracefully handles:

- **Invalid JSON**: "Failed to parse JSON file"
- **Wrong format**: "Invalid file format. Expected {"candidate": [...]}"
- **Network error**: "Failed to upload candidates"
- **Empty file**: User is prompted to select a valid file
- **Missing fields**: Validation error message

All errors are displayed clearly so the admin can fix and retry.

## 🚀 Usage Tips

1. **Create Template**: Use `sample_candidates.json` as a template
2. **Validate Before Upload**: Ensure all required fields are present
3. **Test Upload**: Try with the sample file first
4. **Monitor Live**: Keep the dashboard open to watch votes accumulate
5. **Plan Resets**: Only upload new candidates when you're ready to reset voting

## 📱 Responsive Design

The admin interface works on:
- Desktop browsers (1920px and above)
- Tablets (768px - 1024px)
- Mobile devices (320px - 767px)

Table scrolls horizontally on small screens.
