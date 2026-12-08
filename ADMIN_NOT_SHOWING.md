# Admin Dashboard Not Showing - Quick Fix

## Problem
You logged in with `lsj@byu.edu` but the admin dashboard didn't appear. Instead you see:
- A blank page
- The login page again  
- The voter page

## Solution

### The Issue
I found a bug in the AdminView component. When authorization fails, it was showing a blank page instead of an error message. I've fixed this, but **you need to restart the server** to get the new code.

### Quick Fix (Do This Now)

#### Step 1: Stop the Server
In the terminal where you're running the server:
```
Press: Ctrl+C
```

Wait for it to stop completely.

#### Step 2: Restart the Server
```bash
cd /Users/mclement/Documents/cs260/voter
node index.js
```

You should see: `Listening on 4000`

#### Step 3: Clear Browser Cache
Press: **Cmd+Shift+Delete** (Mac) or **Ctrl+Shift+Delete** (Windows)
- Select "All time"
- Check "Cookies and cached images"
- Click "Clear data"

#### Step 4: Hard Refresh Browser
Press: **Cmd+Shift+R** (Mac) or **Ctrl+F5** (Windows)

#### Step 5: Try Again
1. Go to: `http://localhost:4000/`
2. Enter: `lsj@byu.edu`
3. Click: "Log In"
4. Wait 1-2 seconds
5. You should now see the **Admin Dashboard** ✓

---

## If It Still Doesn't Work

### Debug Step 1: Check Browser Console
1. Press: **F12**
2. Go to: **Console** tab
3. Look for red error messages
4. Copy any errors and report them

### Debug Step 2: Check Stored Email
In the browser console, paste:
```javascript
localStorage.getItem('email')
```

You should see: `"lsj@byu.edu"`

If it shows something else or `null`, the email wasn't saved correctly.

### Debug Step 3: Check Server Logs
Look at the terminal where the server is running.
Any red error messages? Copy them and report.

### Debug Step 4: Verify Network Tab
1. Press: **F12**
2. Go to: **Network** tab
3. Reload the page
4. Look for `.js` and `.css` files
5. Do they load successfully (status 200)?

---

## What Was Fixed

The AdminView component now:
- Shows an error message if authorization fails
- Provides a "Return to login" link
- Doesn't show a blank page

### Code Change
**Before:**
```javascript
return authorized ? (admin dashboard) : null;  // Shows blank page!
```

**After:**
```javascript
if (error) return <p role="alert">{error} <Link to="/">Return to login</Link></p>;
if (!authorized) return <p><Link to="/">Return to login</Link></p>;
return (admin dashboard);  // Now shows helpful message
```

---

## Common Issues

| Symptom | Cause | Fix |
|---------|-------|-----|
| Still blank page | Old code cached | Restart server + hard refresh |
| Shows login page | Email not stored | Check localStorage, re-login |
| Shows voter page | Email isn't admin | Use `lsj@byu.edu` exactly |
| Red console errors | Missing file | Check Network tab, restart server |

---

## Need Help?

If this still doesn't work, please provide:
1. What you see on screen after logging in
2. Any red error messages from browser console (F12)
3. What `localStorage.getItem('email')` shows
4. Any error messages from the server console

---

## Files Modified
- `ui/src/views/AdminView.jsx` - Added error handling for better debugging

## Files Rebuilt
- UI needs to be rebuilt and server restarted for changes to take effect
- Already done: Run the steps above
