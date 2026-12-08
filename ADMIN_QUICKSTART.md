# Admin Interface - Quick Start Guide

## 🎯 What Was Added

Your voting application now has a complete admin dashboard that allows you to:
1. **View real-time vote totals** for each candidate with rankings
2. **Upload candidate lists** from JSON files

## 📋 Modified/Created Files

### Modified Files
- **`ui/src/views/AdminView.jsx`** - Now displays full admin dashboard with vote tracking and file upload
- **`ui/src/style.css`** - Added styling for the admin interface

### New Files
- **`sample_candidates.json`** - Example candidate list you can use to test
- **`ADMIN_INTERFACE.md`** - Complete admin interface documentation
- **`ADMIN_FEATURES.md`** - Feature guide with examples
- **`CHANGES_SUMMARY.md`** - Technical summary of all changes

## 🚀 Getting Started

### Step 1: Build the UI
```bash
cd ui
npm install
npm run build
cd ..
```

### Step 2: Prepare for Production
```bash
cp -r ui/dist/* public/
npm install
```

### Step 3: Start the Server
```bash
node index.js
```

### Step 4: Access the Admin Interface
1. Go to `http://localhost:4000/`
2. Login with: `lsj@byu.edu`
3. You'll be automatically redirected to `/admin`

## 📊 Using the Admin Dashboard

### View Votes
Once logged in as admin, you'll see a table showing:
- Rank (sorted by vote count)
- Candidate names
- Current vote totals
- Real-time updates as voters vote

### Upload Candidates
1. Click "Choose JSON file" button
2. Select `sample_candidates.json` or your own candidate list
3. The system will upload and display candidates
4. Table will automatically refresh

### JSON File Format
```json
{
  "candidate": [
    {
      "name": "Alice Johnson",
      "url": "https://example.com/alice",
      "votes": 0,
      "id": "alice"
    },
    {
      "name": "Bob Smith",
      "url": "https://example.com/bob",
      "votes": 0,
      "id": "bob"
    }
  ]
}
```

## 🔄 Real-Time Features

The admin dashboard:
- Automatically loads candidates on page load
- Updates vote counts in real-time as users vote
- Recalculates rankings instantly
- Shows success/error messages for uploads

## ⚠️ Important Notes

### Admin Access
- Only the email `lsj@byu.edu` can access `/admin`
- Change this in `ui/src/model/user.js` line 59 if needed
- Other users are redirected to the voter page

### Uploading Candidates
- **Resets all data**: Clears all candidates, votes, and user voting history
- **Cannot be undone**: Make sure you want to reset before uploading
- **File validation**: Must be valid JSON with the correct structure

### Real-Time Updates
- Uses WebSocket connections for live vote updates
- Requires the server to be running
- Multiple admin windows will sync automatically

## 🎨 Styling

The admin interface matches your existing app:
- Dark theme with purple accents
- Yellow highlighted vote counts
- Green success messages
- Orange error messages
- Fully responsive design

## 📱 Multi-Device Support

Works on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Tablets (iPad, Android tablets)
- Mobile phones (iPhone, Android phones)

## 🔐 Security

- Email-based admin authorization
- File validation (JSON format and structure)
- Server-side API validation
- WebSocket message validation
- No sensitive data exposed

## 📞 Troubleshooting

### "Invalid file format" error
- Ensure your JSON file has the structure shown above
- Check that all required fields are present (name, url, votes, id)
- Use `sample_candidates.json` as a template

### No candidates showing
- Upload a candidate list using the file upload feature
- Wait for the success message
- Table will automatically populate

### Votes not updating in real-time
- Check if WebSocket connection is active
- Refresh the page if connection is lost
- Multiple browser windows should sync automatically

### Not seeing admin page
- Verify you logged in with `lsj@byu.edu`
- Check that `/admin` route is accessible
- Try logging out and logging back in

## 📚 Additional Resources

For more detailed information, see:
- `ADMIN_INTERFACE.md` - Complete documentation
- `ADMIN_FEATURES.md` - Feature guide with examples
- `CHANGES_SUMMARY.md` - Technical implementation details

## 💡 Tips

1. **Test First**: Use `sample_candidates.json` to test the feature
2. **Keep Running**: Leave admin dashboard open to monitor votes
3. **Plan Uploads**: Only upload when ready to reset voting
4. **Backup Data**: Export vote totals before uploading new candidates
5. **Multiple Admins**: Share the admin email for team access

## 🎓 Admin Workflow

Typical workflow:
1. Add candidates via JSON upload
2. Share voter page URL with participants
3. Monitor votes in real-time on admin dashboard
4. See rankings update live as people vote
5. Download vote totals at the end

Enjoy your admin dashboard! 🎉
