# How to Run the Voter App

## ⚡ Fastest Way (Recommended)

```bash
/Users/mclement/Documents/cs260/voter/run.sh
```

This one command does everything:
1. Builds the React frontend
2. Copies files to the public folder
3. Installs backend dependencies
4. Starts the server

Then open your browser: **http://localhost:4000/**

---

## 📋 Step-by-Step Instructions

### Step 1: Build the Frontend
```bash
cd /Users/mclement/Documents/cs260/voter/ui
npm install
npm run build
cd ..
```

### Step 2: Copy Built Files
```bash
cp -r ui/dist/* public/
```

### Step 3: Install Backend Dependencies
```bash
npm install
```

### Step 4: Start the Server
```bash
node index.js
```

### Step 5: Open in Browser
```
http://localhost:4000/
```

---

## 🔐 Login Accounts

### Regular Voter
```
Email: any_email@example.com
Password: (none needed)
```
You'll be taken to `/voter` where you can:
- See all candidates
- Vote for up to 3 candidates
- See live vote rankings

### Admin User
```
Email: lsj@byu.edu
Password: (none needed)
```
You'll be taken to `/admin` where you can:
- View total votes for each candidate
- Upload new candidate lists
- Watch votes update in real-time

---

## 🌍 What You'll See

### Voter Page (`/voter`)
- List of candidates with their websites
- Vote/unvote buttons
- Your current votes (max 3)
- Live leaderboard with rankings

### Admin Page (`/admin`)
- Table showing all candidates and vote counts
- Rankings updated in real-time
- Upload button to add new candidates
- Success/error messages

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot find module 'express'" | Run `npm install` in root directory |
| "Database not configured" | Make sure `dbConfig.json` exists with MongoDB credentials |
| "Port 4000 already in use" | Kill the existing process or change port in `index.js` |
| "Cannot GET /admin" | Make sure UI was built and files copied to `public/` |
| WebSocket connection fails | Refresh the page or restart the server |

---

## 📚 More Information

- **Admin Interface Guide**: See [ADMIN_QUICKSTART.md](./ADMIN_QUICKSTART.md)
- **Full Documentation**: See [ADMIN_INTERFACE.md](./ADMIN_INTERFACE.md)
- **Implementation Details**: See [CHANGES_SUMMARY.md](./CHANGES_SUMMARY.md)

---

## 🎯 Testing the Features

### Test Voting
1. Open http://localhost:4000/ in one browser window
2. Login with any email
3. Vote for some candidates
4. Notice votes update in real-time

### Test Admin Dashboard
1. Open http://localhost:4000/admin in another browser window (or new tab)
2. Login with `lsj@byu.edu`
3. See all candidates and vote counts
4. Vote in the voter window → see counts update in admin window

### Test Upload Feature
1. Click "Choose JSON file" on admin page
2. Select `sample_candidates.json`
3. See success message
4. Table updates with new candidates
5. All votes reset to 0 (new round)

---

## 🎉 You're All Set!

The app is now running and ready to use. Happy voting! 🗳️
