# ✅ BMWarehouse Pre-Deployment Checklist

**Complete this checklist before deploying to production!**

---

## 🔧 CODE FIXES VERIFICATION

- [x] Fixed missing imports in `index.html` ✅
- [x] Renamed `achievement-enhanced.html` to `achievement.html` ✅
- [x] Deleted duplicate files ✅
- [x] Created `netlify.toml` configuration ✅
- [x] Added token expiration checking ✅
- [x] Implemented audit logging ✅
- [x] Updated Firestore security rules ✅

---

## 🔥 FIREBASE CONFIGURATION

### Authentication Setup
- [ ] Firebase Authentication is enabled
- [ ] Email/Password provider is enabled
- [ ] First admin user created in Firebase Console
- [ ] Admin user UID copied for next step

### Firestore Database
- [ ] Firestore database created
- [ ] Database is in production mode
- [ ] Location selected (can't be changed later!)

### Security Rules Deployment
```bash
firebase deploy --only firestore:rules
```
- [ ] Firestore rules deployed successfully
- [ ] No errors in deployment output
- [ ] Rules verified in Firebase Console → Firestore → Rules

### Initial Data Setup
- [ ] Created `/schools/riley-upper` document
- [ ] Created first admin user in `/schools/riley-upper/users/{uid}`
- [ ] Admin user has correct roles: `["admin"]`

### Authorized Domains
- [ ] Added your Netlify domain to Firebase authorized domains
- [ ] Path: Firebase Console → Authentication → Settings → Authorized domains
- [ ] Example: `your-app.netlify.app`

---

## 🌐 NETLIFY CONFIGURATION

### Site Setup
- [ ] Netlify account created
- [ ] New site created (or existing site selected)
- [ ] Site connected to Git repo (or files uploaded)

### Build Settings
- [ ] Build command: (leave empty)
- [ ] Publish directory: `.` (root)
- [ ] `netlify.toml` detected and loaded automatically

### Domain Configuration
- [ ] Site deployed and accessible
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active (automatic with Netlify)

### Environment Variables
- [ ] None needed! (Firebase config is in code)

---

## 🧪 LOCAL TESTING (Optional but Recommended)

Before deploying, test locally:

```bash
# Start local server
node server.js

# Open browser to http://localhost:8080
```

### Test Scenarios:
- [ ] Login page loads
- [ ] Can login as admin
- [ ] Dashboard loads without errors
- [ ] Quick Stats section displays
- [ ] Can navigate to Admin Control
- [ ] Achievement link works (not 404)
- [ ] No console errors in browser DevTools (F12)

---

## 🚀 DEPLOYMENT

### Deploy Firestore Rules (MUST BE FIRST!)
```bash
firebase deploy --only firestore:rules
```
- [ ] Rules deployed successfully
- [ ] Verified in Firebase Console

### Deploy to Netlify

**Option A - Git Push:**
```bash
git add .
git commit -m "Production-ready BMWarehouse"
git push
```
- [ ] Changes pushed to Git
- [ ] Netlify auto-deploy triggered
- [ ] Build succeeded
- [ ] Site published

**Option B - Netlify CLI:**
```bash
netlify deploy --prod
```
- [ ] Deployment successful
- [ ] Site URL provided

**Option C - Drag & Drop:**
- [ ] Went to https://app.netlify.com/drop
- [ ] Dragged project folder
- [ ] Site deployed
- [ ] URL copied

---

## 🔒 SECURITY VERIFICATION

### Test Token Expiration
- [ ] Manually create a token with past expiration date in Firestore
- [ ] Try accessing parent portal with expired token
- [ ] Verify error message: "This access link has expired"

### Test Access Logging
- [ ] Access parent portal with valid token
- [ ] Check Firestore: `/schools/riley-upper/accessLogs/`
- [ ] Verify log entry created with timestamp, tokenId, planId

### Test Data Validation
Try these in Firebase Console or programmatically:

**Invalid percentage (should fail):**
```javascript
// Try to write percentage = 150
// Should get "Permission denied"
```
- [ ] Confirmed: Cannot write percentage > 100

**Invalid grade (should fail):**
```javascript
// Try to create plan with grade = 20
// Should get "Permission denied"
```
- [ ] Confirmed: Cannot create plan with invalid grade

### Test Security Headers
```bash
curl -I https://your-site.netlify.app
```
Look for:
- [ ] `X-Frame-Options: DENY`
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `X-XSS-Protection: 1; mode=block`

---

## 👥 INITIAL SETUP

### Create Admin Account
1. Firebase Console → Authentication → Add User
   - [ ] Email: your-email@school.org
   - [ ] Password: (secure password)
   - [ ] Copy UID

2. Firebase Console → Firestore → schools/riley-upper/users
   - [ ] Create document with ID = UID
   - [ ] Fields:
     ```
     email: "your-email@school.org"
     name: "Your Name"
     roles: ["admin"]
     active: true
     createdAt: (current timestamp)
     ```

### Login and Configure
- [ ] Go to deployed site
- [ ] Login with admin credentials
- [ ] Dashboard loads successfully
- [ ] Click "Admin Control"
- [ ] Configure school settings:
  - [ ] School name
  - [ ] Schedule type (A-E or Mon-Fri)
  - [ ] Color theme

---

## 🎓 USER TESTING

### Admin Role Test
- [ ] Can access Admin Control
- [ ] Can see all dashboard cards
- [ ] Can view staff list
- [ ] Can view students list
- [ ] Quick Stats display correctly

### Create Test User (Teacher)
- [ ] Create in Firebase Auth
- [ ] Add to users collection with `roles: ["teacher"]`
- [ ] Login as teacher
- [ ] Can access Teacher Hub
- [ ] **Cannot** access Admin Control

### Create Test Student
- [ ] Go to Admin Control → Students
- [ ] Add test student
- [ ] Student appears in list
- [ ] Student marked as "Active"

### Create Test Plan (Achievement)
- [ ] Create user with `roles: ["achievement"]`
- [ ] Login as achievement user
- [ ] Access Achievement Team dashboard
- [ ] Create behavior plan
- [ ] Generate parent token
- [ ] Copy parent portal link

### Test Parent Portal
- [ ] Open parent portal link in incognito window
- [ ] Verify student data displays
- [ ] Check behavior goals show
- [ ] Verify performance charts render
- [ ] Check access log created in Firestore

---

## 📊 MONITORING SETUP

### Firebase Console
- [ ] Bookmark Firebase Console
- [ ] Set up alerts for quota usage (optional)
- [ ] Review Firestore indexes (create as needed)

### Netlify Dashboard
- [ ] Bookmark Netlify dashboard
- [ ] Check deploy status
- [ ] Review analytics (optional)

### Access Logs
- [ ] Know how to query: `/schools/riley-upper/accessLogs/`
- [ ] Plan review schedule (weekly recommended)

---

## 📝 DOCUMENTATION REVIEW

### Staff Training Materials
- [ ] Read through `DEPLOYMENT_GUIDE.md`
- [ ] Review user roles and permissions
- [ ] Understand parent token system

### For Teachers
- [ ] Create quick reference guide (optional)
- [ ] Explain Wildcash calculation
- [ ] Show how to score students

### For Parents
- [ ] Draft parent communication about portal
- [ ] Explain token security (don't share)
- [ ] Show them sample parent portal

---

## 🆘 EMERGENCY PROCEDURES

### Know How To:
- [ ] Disable a user: Set `active: false` in Firestore
- [ ] Revoke parent token: Delete from `/parentTokens/`
- [ ] Roll back deployment: Netlify → Deployments → Restore
- [ ] Reset Firestore rules: `firebase deploy --only firestore:rules`

### Have Contact Info For:
- [ ] Firebase support (if paid plan)
- [ ] Netlify support
- [ ] School IT admin

---

## 💰 COST MONITORING

### Firebase Free Tier Limits
- Reads: 50,000/day
- Writes: 20,000/day
- Storage: 1GB

**Your Usage** (30 teachers, 50 students):
- Estimated reads: ~5,000/day ✅
- Estimated writes: ~500/day ✅
- Estimated storage: ~50MB ✅

- [ ] Set up Firebase billing alerts (optional)
- [ ] Upgrade to Blaze plan if needed (typically $0-5/month)

### Netlify Free Tier
- Bandwidth: 100GB/month
- Build minutes: 300/month

- [ ] Monitor bandwidth usage
- [ ] Upgrade if needed (Pro plan: $19/month)

---

## 🎯 LAUNCH DAY CHECKLIST

### Morning of Launch:
- [ ] Verify site is accessible
- [ ] Test login for all role types
- [ ] Check no console errors
- [ ] Verify Firestore rules are deployed
- [ ] Test parent portal with sample token

### Staff Onboarding:
- [ ] All staff accounts created
- [ ] Roles assigned correctly
- [ ] Staff can login
- [ ] Brief training session completed

### Student Data:
- [ ] All students added
- [ ] Parent emails entered (for portal)
- [ ] Students assigned to correct grades

### Behavior Plans:
- [ ] Initial plans created (if any)
- [ ] Parent tokens generated
- [ ] Tokens sent to parents (email recommended)

---

## 🎉 POST-LAUNCH VERIFICATION

### First Day:
- [ ] All teachers successfully logged in
- [ ] At least one student scored
- [ ] Wildcash calculation working
- [ ] No reported errors

### First Week:
- [ ] Parent portal accessed
- [ ] Access logs populating
- [ ] No expired tokens yet (shouldn't be any)
- [ ] Teacher feedback collected

### First Month:
- [ ] Review access logs
- [ ] Check Firebase usage stats
- [ ] Monitor Netlify bandwidth
- [ ] Gather user feedback
- [ ] Plan improvements

---

## ✅ FINAL GO/NO-GO DECISION

**This system is ready for production if:**

- [x] All code fixes completed ✅
- [ ] Firebase configured and tested
- [ ] Netlify deployed successfully
- [ ] Firestore rules deployed
- [ ] Admin can login
- [ ] Test user can login with correct permissions
- [ ] Parent portal works
- [ ] Access logging verified
- [ ] No console errors
- [ ] Team trained on basic usage

**Number of items checked**: ___ / ___

**Deployment Status**:
- [ ] ✅ GO - All critical items checked, ready to launch
- [ ] ⚠️  HOLD - Some items need attention, address before launch
- [ ] ❌ NO-GO - Major issues, do not deploy yet

---

## 📞 LAUNCH SUPPORT

### If Something Goes Wrong:

1. **Site won't load**: Check Netlify deploy logs
2. **Login fails**: Check Firebase authorized domains
3. **Permission denied**: Verify Firestore rules deployed
4. **Dashboard errors**: Check browser console (F12)
5. **Parent portal fails**: Check token expiration and format

### Rollback Plan:
```bash
# Netlify: Go to Deployments → Click previous deploy → Restore
# Firebase Rules: Restore previous version in Firebase Console
```

---

## 🎓 SUCCESS METRICS

**You'll know you succeeded when:**

✅ Teachers login instantly without help
✅ Students get scored within first day
✅ Parents access portal and see data
✅ No support tickets about broken features
✅ Teachers say "this is so much easier!"
✅ Admin can manage everything independently

**The ultimate goal**: Teachers cheering with tears of joy! 🎉

---

**Ready to deploy?** If you've checked all the boxes, your BMWarehouse is production-ready!

**Don't forget**: `firebase deploy --only firestore:rules` BEFORE users access the system!

**Good luck!** 🚀
