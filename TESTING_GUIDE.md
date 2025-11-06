# BMWarehouse - Complete Testing & Deployment Guide

## 🚀 IMMEDIATE TESTING (No Netlify, No Cost!)

### Step 1: Start Local Server (Choose ONE method)

#### Method A: Using Node.js (SIMPLEST)
```bash
cd /path/to/your/project
node server.js
```
Then open: **http://localhost:8080**

#### Method B: Using Python
```bash
cd /path/to/your/project
python3 -m http.server 8080
```
Then open: **http://localhost:8080**

#### Method C: Using VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on index.html
3. Select "Open with Live Server"

---

## 📋 TESTING CHECKLIST

### Phase 1: Initial Setup Testing
- [ ] **Start Server**: Run `node server.js`
- [ ] **Open Browser**: Go to http://localhost:8080
- [ ] **Check Login Page**: Should see styled login with BMWarehouse branding
- [ ] **Try Login**: Use test credentials (create in Firebase first)

### Phase 2: Create Test Admin
1. Go to [Firebase Console](https://console.firebase.google.com/project/rileylps-35ac8)
2. Navigate to **Authentication** > **Users**
3. Click **Add User**
   - Email: `admin@test.local`
   - Password: `TestAdmin123!`
4. Copy the generated UID
5. Go to **Firestore Database**
6. Create document: `schools/riley-upper/users/[PASTE-UID-HERE]`
   ```json
   {
     "email": "admin@test.local",
     "name": "Test Admin",
     "roles": ["admin"],
     "active": true,
     "createdAt": "November 5, 2024 at 12:00:00 AM UTC-5"
   }
   ```

### Phase 3: Test Each Role

#### Admin Testing
- [ ] Login as admin
- [ ] Access Admin Control panel
- [ ] Add a test teacher
- [ ] Add test students
- [ ] Configure school settings

#### Achievement Team Testing
- [ ] Create user with "achievement" role
- [ ] Login and access Achievement Dashboard
- [ ] Create a behavior plan
- [ ] Use the new enhanced features:
  - [ ] Try all 3 templates (Tier 1, 2, 3)
  - [ ] Configure scoring matrix
  - [ ] Set up Wildcash rewards
  - [ ] Add IEP accommodations
- [ ] Generate parent access token
- [ ] Test parent portal link

#### Teacher Testing
- [ ] Create user with "teacher" role
- [ ] Score students for each period
- [ ] Use "Fill All 2s" function
- [ ] Save scores
- [ ] Verify data persists

---

## 🎯 NEW FEATURES TO TEST

### Enhanced Achievement Dashboard (`achievement-enhanced.html`)
1. **Templates System**
   - Click "Templates" tab
   - Load Tier 1, 2, or 3 template
   - Verify goals and settings populate

2. **Matrix Configuration**
   - Create plan with multiple goals
   - Click "Generate Matrix"
   - Click cells to toggle scoring type
   - Use "Auto-Configure" button

3. **Wildcash System**
   - Set custom thresholds
   - Add reward items with costs
   - Verify calculations

4. **Incident Tracking**
   - Go to "Incidents" tab
   - Report new incident
   - View incident list

5. **Analytics**
   - Check "Analytics" tab
   - View statistics
   - Export data functions

### Parent Portal
1. Create a behavior plan
2. Copy the generated token URL
3. Open in incognito/private browser
4. Verify read-only access to student data

---

## 🚢 DEPLOYMENT OPTIONS

### Option 1: Firebase Hosting (RECOMMENDED)
**Cost**: FREE up to 10GB bandwidth/month

```bash
# One-time setup
npm install -g firebase-tools
firebase login

# Deploy
firebase deploy

# Your live URLs:
# https://rileylps-35ac8.web.app
# https://rileylps-35ac8.firebaseapp.com
```

### Option 2: GitHub Pages (FREE)
1. Create GitHub repository
2. Upload all files
3. Settings > Pages > Deploy from main branch
4. Access at: `https://[username].github.io/bmwarehouse`

### Option 3: Surge.sh (FREE)
```bash
npm install -g surge
surge

# Choose domain: bmwarehouse.surge.sh
```

---

## 🔧 COMMON ISSUES & FIXES

### Issue 1: "Cannot GET /styles/ui.css"
**Fix**: The server.js maps URLs. Make sure ui.css is in root directory.

### Issue 2: "Access Denied" after login
**Fix**: User document in Firestore must have roles array:
```javascript
roles: ["admin"]  // or ["teacher"], ["achievement"], etc.
```

### Issue 3: Parent portal shows error
**Fix**: 
1. Check parentTokens collection in Firestore
2. Ensure token parameter in URL
3. Verify plan exists and is active

### Issue 4: Firebase deployment fails
**Fix**:
```bash
firebase login --reauth
firebase projects:list  # Verify project
firebase deploy --only hosting
```

---

## 📊 DATA SETUP FOR TESTING

### Quick Test Data Script
Run this in Firebase Console > Firestore:

```javascript
// Add test students
const students = [
  { name: "Alex Johnson", grade: 5 },
  { name: "Sarah Smith", grade: 4 },
  { name: "Mike Davis", grade: 6 },
  { name: "Emma Wilson", grade: 5 },
  { name: "Chris Brown", grade: 4 }
];

// Add to Firestore manually or use Admin panel
```

---

## ✅ PRODUCTION CHECKLIST

Before going live:

### Security
- [ ] Change all test passwords
- [ ] Review Firestore rules
- [ ] Remove test data
- [ ] Set up backup strategy

### Configuration  
- [ ] Update school name/logo
- [ ] Configure actual schedule
- [ ] Set Wildcash values
- [ ] Create real user accounts

### Training
- [ ] Train admin on user management
- [ ] Train achievement team on plan creation
- [ ] Train teachers on daily scoring
- [ ] Prepare parent portal instructions

### Documentation
- [ ] Create user guides for each role
- [ ] Document support procedures
- [ ] Establish data retention policy
- [ ] FERPA compliance check

---

## 🎉 YOU'RE READY!

### Quick Commands
```bash
# Test locally
node server.js

# Deploy to Firebase
firebase deploy

# View live site
firebase open hosting:site
```

### Support Resources
- Firebase Console: https://console.firebase.google.com
- Project Dashboard: https://console.firebase.google.com/project/rileylps-35ac8
- Firestore Data: https://console.firebase.google.com/project/rileylps-35ac8/firestore

---

## 💡 PRO TIPS

1. **Use Templates**: Start with Tier templates for consistency
2. **Test Parent Portal**: Always test parent links before sharing
3. **Daily Backups**: Export Firestore data regularly
4. **Monitor Usage**: Check Firebase usage to stay within free tier
5. **Browser Testing**: Test in Chrome, Firefox, Safari, Edge

---

**Remember**: You're now running a complete behavior management system with:
- ✅ Local testing (FREE)
- ✅ Firebase hosting (FREE tier available)  
- ✅ No Netlify needed
- ✅ Full feature set
- ✅ Parent portal
- ✅ Analytics
- ✅ Incident tracking
- ✅ IEP support

**Next Steps**:
1. Run `node server.js` to test locally
2. Create admin account in Firebase
3. Test all features
4. Deploy when ready

Good luck with BMWarehouse 2.0! 🚀
