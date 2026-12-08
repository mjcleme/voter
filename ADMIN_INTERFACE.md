# Admin Interface Documentation

## Overview

The admin interface provides authorized administrators with tools to manage the voting system. It includes:

1. **View Total Votes** - Display the current vote count for each candidate with real-time rankings
2. **Upload Candidates** - Import a list of candidates from a JSON file and reset the voting system

## Accessing the Admin Interface

The admin interface is accessible at `/admin` endpoint. Only users with the admin email address can access this page (currently configured as `lsj@byu.edu`).

### Authentication
1. Navigate to the login page (`/`)
2. Enter the admin email address
3. Click "Log In"
4. You will be redirected to the admin dashboard

If you log in with a non-admin email, you will be redirected to the voter page.

## Admin Dashboard Features

### 1. View Candidate Vote Totals

The dashboard displays a real-time table showing:
- **Rank**: Current ranking of the candidate (sorted by votes)
- **Name**: Candidate's name
- **Votes**: Total number of votes received

The table automatically updates as votes are cast by other users in real-time through WebSocket connections.

### 2. Upload Candidates

#### File Format

Candidates must be uploaded as a JSON file with the following structure:

```json
{
  "candidate": [
    {
      "name": "Candidate Name",
      "url": "https://example.com/candidate",
      "votes": 0,
      "id": "unique_id"
    },
    {
      "name": "Another Candidate",
      "url": "https://example.com/another",
      "votes": 0,
      "id": "another_id"
    }
  ]
}
```

#### Field Descriptions
- **name** (string): The full name of the candidate
- **url** (string): A URL to the candidate's portfolio, website, or social media
- **votes** (number): Initial vote count (typically 0)
- **id** (string): Unique identifier for the candidate (used internally, should be lowercase without spaces)

#### Upload Process
1. Click "Choose JSON file" button
2. Select your JSON file containing the candidate list
3. The system will validate the file format
4. If valid, the candidates will be uploaded and all previous data will be reset
5. A success message will display the number of uploaded candidates
6. The vote table will immediately update with the new candidates

#### Important Notes
- **Data Reset**: Uploading candidates will:
  - Replace all existing candidates with the new list
  - Reset all vote counts to 0
  - Clear all user voting history
  - This action cannot be undone, so be careful when uploading
  
- **File Validation**: The file must be valid JSON with exactly the structure shown above

### Sample Candidate File

A sample file is provided as `sample_candidates.json`. You can use this as a template:

```bash
curl -X PUT http://localhost:4000/api/candidate \
  -H "Content-Type:application/json" \
  --data '@sample_candidates.json'
```

## Real-Time Updates

The admin interface uses WebSocket technology to display real-time vote counts. As voters cast their votes, the rankings and vote totals will update automatically without requiring a page refresh.

## Styling

The admin interface follows the existing color scheme:
- **Dark background**: #313131
- **Card backgrounds**: rgb(89, 88, 106)
- **Accent colors**: #ffde69 (yellow), #d77c16 (orange), #76d77c (green)
- **Responsive layout**: Works on mobile and desktop devices

## Error Handling

The admin interface provides clear error messages for:
- Invalid file format
- Upload failures
- Server errors
- Network issues

All error messages appear in the error notification area, allowing you to retry with a corrected file.

## Security

- Admin access is restricted to authorized email addresses
- File uploads are validated on both client and server
- User voting history is cleared when candidates are uploaded to maintain data integrity
