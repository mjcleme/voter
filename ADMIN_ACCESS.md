# How to Access the Admin Dashboard

## ⚡ Quick Answer

The `/admin` route is **protected**. You must **login first** with the admin email.

### Follow These Steps:

1. **Go to login page:**
   ```
   http://localhost:4000/
   ```

2. **Enter admin email:**
   ```
   lsj@byu.edu
   ```

3. **Click "Log In"**

4. **You'll be redirected to:**
   ```
   http://localhost:4000/admin
   ```

5. **You should see the Admin Dashboard!**

---

## 🎯 Why Can't I Access /admin Directly?

The `/admin` route is **protected by authorization checks**. If you try to go directly to `/admin` without logging in first:

- ❌ You won't see the admin page
- ❌ You may see a blank page
- ✅ The login page will load instead (the app redirects you)

This is **correct behavior** - it protects the admin interface from unauthorized access.

---

## 📊 Expected Result

After logging in with `lsj@byu.edu`, you should see:

```
Admin Dashboard                              [Logout]

Upload Candidates
┌──────────────────────────────────┐
│ [Choose JSON file]               │
└──────────────────────────────────┘

Candidate Vote Totals
┌──────────────────────────────────┐
│ Rank │ Name              │ Votes │
├──────┼───────────────────┼───────┤
│  -   │ No candidates... │   -   │
└──────────────────────────────────┘
```

(If no candidates have been uploaded yet, that's normal!)

---

## 🧪 Testing Steps

### Test 1: Login as Admin
```
1. http://localhost:4000/
2. Email: lsj@byu.edu
3. Click Log In
4. Should go to /admin
5. Should see Admin Dashboard
```

### Test 2: Login as Regular Voter
```
1. http://localhost:4000/
2. Email: test@example.com (or any email)
3. Click Log In
4. Should go to /voter (not /admin)
5. Should see voting page
```

### Test 3: Upload Candidates
```
1. Login as admin (lsj@byu.edu)
2. Click "Choose JSON file"
3. Select: sample_candidates.json
4. See success message
5. Table shows candidates and votes
```

---

## ⚠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Blank page at /admin | Login first at http://localhost:4000/ |
| Can't login | Check server logs, make sure database is connected |
| Login fails | Try refreshing, check dbConfig.json |
| Login works but no admin page | Make sure you used lsj@byu.edu exactly |
| "No candidates loaded" in admin | This is normal - upload sample_candidates.json |

---

## 🔍 How It Works

The admin authorization is handled in `ui/src/model/user.js`:

```javascript
get isAdmin() {
  return this.loggedIn && _user.email === 'lsj@byu.edu';
}
```

Only the email `lsj@byu.edu` has admin access. All other emails are redirected to the voter page.

---

## 💡 Remember

- **Admin email:** `lsj@byu.edu`
- **Other emails:** Treated as regular voters
- **No password needed:** Authentication is email-based
- **Login required:** You cannot access /admin without logging in first

That's it! Try logging in with `lsj@byu.edu` and you'll have full access to the admin dashboard. 🎉
