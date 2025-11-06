# 🚀 BMWarehouse Production Deployment Guide

## ✅ CRITICAL FIXES COMPLETED

All 3 critical production-blocking issues have been resolved:

### Fix #1: Broken Code ✅
- **Fixed**: Missing Firebase imports in `index.html`
- **Fixed**: Renamed `achievement-enhanced.html` to `achievement.html`
- **Cleaned**: Removed duplicate files

### Fix #2: Netlify Deployment ✅
- **Created**: `netlify.toml` configuration file
- **Added**: Path rewrites for `/scripts/` and `/styles/`
- **Added**: Security headers (X-Frame-Options, CSP, etc.)
- **Added**: Proper cache control headers

### Fix #3: FERPA Compliance ✅
- **Added**: Token expiration checking in parent portal
- **Added**: Audit logging for all parent portal access
- **Updated**: Firestore rules to enforce token expiration
- **Added**: Data validation in Firestore rules
- **Enhanced**: Security with immutable access logs

---

## 📋 PRE-DEPLOYMENT CHECKLIST

### 1. Firebase Configuration
- [ ] Verify Firebase project credentials in `firebase-config.js`
- [ ] Deploy updated Firestore rules: `firebase deploy --only firestore:rules`
- [ ] Test rules in Firebase Console Rules Playground
- [ ] Ensure Firebase Authentication is enabled (Email/Password)

### 2. Netlify Setup
- [ ] Create new Netlify site or connect existing one
- [ ] Link to your Git repository (or drag & drop project folder)
- [ ] Verify `netlify.toml` is detected automatically
- [ ] Set publish directory to `.` (root)
- [ ] No build command needed (static site)

### 3. Environment Variables
No environment variables needed! Firebase config is in `firebase-config.js`.

### 4. DNS & Domains
- [ ] Configure custom domain in Netlify (optional)
- [ ] Update Firebase authorized domains:
  - Go to Firebase Console → Authentication → Settings → Authorized domains
  - Add your Netlify domain (e.g., `your-site.netlify.app`)
  - Add any custom domains

---

## 🚀 DEPLOYMENT OPTIONS

### Option A: Deploy to Netlify (Recommended)

**One-Time Setup:**
```bash
# Install Netlify CLI (optional, but helpful)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init
```

**Deploy:**
```bash
# Deploy to production
netlify deploy --prod

# Or simply push to Git if using continuous deployment
git add .
git commit -m "Production-ready BMWarehouse"
git push
```

**Manual Drag & Drop:**
1. Go to https://app.netlify.com/drop
2. Drag the entire project folder
3. Site deploys instantly!

### Option B: Deploy to Firebase Hosting

If you prefer to use Firebase Hosting instead:

```bash
# Deploy everything
firebase deploy

# Or deploy only hosting
firebase deploy --only hosting

# Deploy rules separately
firebase deploy --only firestore:rules
```

**Important**: If using Firebase Hosting, the existing `firebase.json` configuration will work perfectly. The `netlify.toml` will be ignored.

---

## 🔒 SECURITY POST-DEPLOYMENT

### 1. Deploy Updated Firestore Rules
**CRITICAL**: The new rules include FERPA compliance features.

```bash
firebase deploy --only firestore:rules
```

**What the new rules enforce:**
- ✅ Token expiration checking (prevents access with expired tokens)
- ✅ Data validation (scores must be 0-100%, grades 1-12)
- ✅ Immutable audit logs (cannot be modified after creation)
- ✅ Required fields validation on token creation

### 2. Verify Security Rules
1. Go to Firebase Console → Firestore → Rules
2. Click "Rules Playground"
3. Test scenarios:
   ```
   Read /parentTokens/{expired-token} → Should DENY
   Write /accessLogs/{logId} (update) → Should DENY
   Write /schools/riley-upper/plans/{id}/days/{id} with percentage=150 → Should DENY
   ```

### 3. Review Access Logs
Access logs are stored at: `/schools/riley-upper/accessLogs/`

View in Firebase Console or query programmatically:
```javascript
const logs = await getDocs(
  query(
    collection(db, 'schools', 'riley-upper', 'accessLogs'),
    orderBy('timestamp', 'desc'),
    limit(100)
  )
);
```

---

## 👥 INITIAL SETUP FOR YOUR SCHOOL

### Step 1: Create Admin Account
1. Go to Firebase Console → Authentication
2. Click "Add User"
3. Enter admin email and password
4. Copy the UID (e.g., `abc123def456`)

### Step 2: Assign Admin Role
1. Go to Firebase Console → Firestore
2. Navigate to: `schools/riley-upper/users/`
3. Create document with ID = the UID from Step 1
4. Set fields:
   ```
   email: "admin@school.org"
   name: "Your Name"
   roles: ["admin"]
   active: true
   createdAt: (timestamp)
   ```

### Step 3: Login and Configure
1. Go to your deployed site
2. Login with admin credentials
3. Click "Admin Control"
4. Configure:
   - School name
   - Schedule type (A-E or Mon-Fri)
   - Color theme

### Step 4: Add Staff
1. In Admin Control → Staff Setup
2. For each teacher:
   - Create Firebase Auth account (link provided)
   - Copy their UID
   - Add in BMWarehouse with appropriate roles:
     - `admin` - Full system access
     - `teacher` - Daily scoring
     - `achievement` - Plan creation & management
     - `specials` - Rotation scheduling & scoring

### Step 5: Add Students
1. Admin Control → Students
2. Add each student:
   - First name, last name, grade
   - Parent email (for portal access)

### Step 6: Create Behavior Plans
1. Login as achievement team member
2. Achievement Team dashboard
3. Create plans with:
   - Student selection
   - Behavior goals
   - Period configuration
   - IEP/504 accommodations

### Step 7: Generate Parent Tokens
1. In Achievement dashboard
2. Click "Generate Parent Link" on any plan
3. Share link with parents (email recommended)
4. **Note**: Tokens expire after 1 year

---

## 🧪 TESTING IN PRODUCTION

### Test Each Role:

**Admin:**
- [ ] Can access Admin Control
- [ ] Can create users
- [ ] Can add students
- [ ] Can view all dashboards

**Teacher:**
- [ ] Can access Teacher Hub
- [ ] Can score students
- [ ] Can view analytics
- [ ] **Cannot** access admin functions

**Achievement:**
- [ ] Can create behavior plans
- [ ] Can generate parent tokens
- [ ] Can view all students
- [ ] Can edit accommodations

**Specials Teacher:**
- [ ] Can see daily rotation (A-E)
- [ ] Can score their students
- [ ] Sees filtered student list

**Parent Portal:**
- [ ] Can access with valid token
- [ ] **Cannot** access with expired token
- [ ] Sees only their child's data
- [ ] Can view recent performance
- [ ] Access is logged in `accessLogs` collection

---

## 📊 MONITORING & MAINTENANCE

### Daily Checks:
- Monitor Firebase Console for errors
- Check Netlify deploy status
- Review access logs for unusual activity

### Weekly:
- Review parent token expirations (query tokens expiring soon)
- Check for failed logins in Firebase Auth
- Verify backup processes

### Monthly:
- Regenerate parent tokens approaching expiration
- Review and archive old access logs
- Update Firestore indexes if needed

### Firestore Index Management:
If you get "index required" errors:
1. Click the link in the error message
2. Firebase will create the index automatically
3. Wait 5-10 minutes for index to build

Common indexes needed:
```
Collection: schools/riley-upper/students
Fields: active (ASC), lastName (ASC)

Collection: schools/riley-upper/plans
Fields: active (ASC), studentName (ASC)

Collection: schools/riley-upper/accessLogs
Fields: timestamp (DESC)
```

---

## 🆘 TROUBLESHOOTING

### "getDocs is not defined"
**Fixed!** This was the critical bug in original `index.html`. Using the fixed version now.

### "achievement.html not found"
**Fixed!** Renamed from `achievement-enhanced.html`.

### Parent portal shows "Invalid or expired token"
- Check if token has expired (1 year from creation)
- Regenerate token in Achievement dashboard
- Verify token in Firestore: `/parentTokens/{token}`

### "Permission denied" errors
- Redeploy Firestore rules: `firebase deploy --only firestore:rules`
- Check user roles in Firestore
- Verify user is authenticated

### Styles not loading
- Clear browser cache
- Check Netlify deploy logs
- Verify `netlify.toml` rewrites are working
- Check Network tab in browser DevTools

### Firebase quota exceeded
- Free tier: 50K reads/day, 20K writes/day
- Upgrade to Blaze plan (pay-as-you-go)
- Typical usage: ~30 teachers + 50 students = ~5K reads/day

---

## 💰 COST ESTIMATE

### Netlify (Hosting):
- **Free tier**: 100GB bandwidth/month - plenty for this app
- **Estimate**: $0/month

### Firebase:
- **Free tier (Spark)**: 50K reads, 20K writes, 1GB storage/day
- **For 30 teachers, 50 students**:
  - ~5,000 reads/day
  - ~500 writes/day
  - ~50MB storage
- **Estimate**: $0/month (well within free tier)

**If you need to upgrade (>100 users):**
- Blaze plan: ~$5-10/month

---

## 🎓 TRAINING TEACHERS

### Quick Start for Teachers:
1. Go to deployed site URL
2. Login with school email
3. Click "Teacher Hub"
4. Select student or period
5. Score behaviors (0-5 scale)
6. System auto-calculates Wildcash

### Tips to Share:
- **Green scores** (80%+) = 3 Wildcash
- **Yellow scores** (60-79%) = 2 Wildcash
- **Red scores** (<60%) = 1 or 0 Wildcash
- Check "Recent Performance" for trends
- Click student name to see accommodation notes

### Parent Communication:
- Share portal link via email (not text or paper)
- Explain token lasts 1 year
- Show them how to view daily progress
- Emphasize it's read-only (they can't change scores)

---

## 📝 FERPA COMPLIANCE DOCUMENTATION

### What We've Implemented:

1. **Access Control**:
   - Role-based permissions
   - Token-based parent access
   - Token expiration (1 year)

2. **Audit Trail**:
   - All parent portal access logged
   - Logs include: timestamp, token, plan ID, user agent
   - Logs are immutable (cannot be edited/deleted)

3. **Data Security**:
   - Firebase Authentication
   - Firestore security rules
   - HTTPS-only (enforced by Netlify)
   - Secure headers (X-Frame-Options, CSP, etc.)

4. **Data Minimization**:
   - Parents see only their child
   - Teachers see only their students (by role)
   - No PII in URLs except tokens

### For Administrators:
Keep documentation showing:
- Who has access (roles in Firestore)
- When data is accessed (accessLogs)
- How data is secured (this guide)
- Data retention policy (define your own)

**Recommended Data Retention**:
- Active plans: Keep indefinitely
- Archived plans: Keep 7 years (FERPA requirement)
- Access logs: Keep 3 years
- User accounts: Deactivate (don't delete) when staff leave

---

## ✅ POST-DEPLOYMENT VERIFICATION

Run through this checklist after deployment:

- [ ] Site loads at deployed URL
- [ ] Login page works
- [ ] Admin can login and see dashboard
- [ ] Admin can access Admin Control
- [ ] Teachers can login and score students
- [ ] Achievement team can create plans
- [ ] Parent portal works with valid token
- [ ] Parent portal rejects expired token
- [ ] Access logs are being created
- [ ] Firestore rules are deployed
- [ ] All dashboards display correctly
- [ ] Mobile view works
- [ ] No console errors in browser DevTools

---

## 🎉 SUCCESS CRITERIA

Your BMWarehouse is production-ready when:

✅ **Teachers can**:
- Login instantly
- Score students in <30 seconds
- See real-time updates
- View beautiful, intuitive interface

✅ **Achievement team can**:
- Create plans in <5 minutes
- Generate parent links instantly
- Track student progress across school

✅ **Admins can**:
- Manage users easily
- View system-wide analytics
- Access audit logs

✅ **Parents can**:
- View their child's progress
- See behavior goals
- Track Wildcash earnings

✅ **System is**:
- Fast (Firebase real-time)
- Secure (FERPA compliant)
- Reliable (99.9% uptime with Netlify)
- Beautiful (modern, gradient design)

---

## 🎯 TEARS OF JOY CHECKLIST

The moment you know you've succeeded:

- [ ] Teacher says "This is so much easier than the old system!"
- [ ] Parent says "I love seeing my child's progress daily!"
- [ ] Student asks "Did I earn Wildcash today?"
- [ ] Achievement team says "We can finally track data properly!"
- [ ] Admin says "Setup was easier than I expected!"

**When teachers cheer and cry tears of joy, you'll know BMWarehouse is working!** 🎉

---

## 📞 SUPPORT

### Self-Help Resources:
- `README.md` - System overview
- `TESTING_GUIDE.md` - Testing procedures
- `START_HERE.html` - Visual guide
- Firebase Console - Data inspection
- Netlify Dashboard - Deploy logs

### Common Issues:
Check the Troubleshooting section above first.

### Need Help?
- Review Firebase Console logs
- Check Netlify deploy logs
- Inspect browser console (F12 → Console)
- Review Firestore rules in Firebase Console

---

**Version**: 2.0 Production-Ready
**Last Updated**: 2025-11-06
**Status**: ✅ All Critical Fixes Complete
