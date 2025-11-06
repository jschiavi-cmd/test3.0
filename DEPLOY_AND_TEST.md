# 🚀 BMWarehouse: Deploy & Test Guide

## DEPLOYMENT DECISION

**ANSWER: Use Netlify** ✅

**Why**:
- 100 users (50 visiting 3x/day, 50 visiting 1-2x/day)
- ~150-300 page loads/day
- Netlify free tier: 100GB bandwidth/month (plenty!)
- Netlify is faster than Firebase Hosting
- You're using Firebase for database, Netlify for hosting
- Firebase free tier limits are fine for your database usage

---

## 1. DEPLOY FIRESTORE SECURITY RULES

```bash
cd /path/to/project
firebase deploy --only firestore:rules
```

**Expected output**: ✅ Rules deployed successfully

---

## 2. DEPLOY TO NETLIFY

### Option A: Drag & Drop (Fastest - 2 minutes)
1. Go to https://app.netlify.com/drop
2. Drag your entire project folder
3. Done! Get your URL (e.g., `https://bmwarehouse-abc123.netlify.app`)

### Option B: Git Deployment (Best for updates)
1. Push code to GitHub:
```bash
git init
git add .
git commit -m "BMWarehouse production-ready"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. Connect to Netlify:
- Go to https://app.netlify.com
- New site from Git → Select your repo
- Build settings: Leave empty (no build needed)
- Publish directory: `.`
- Deploy!

3. Get your URL from Netlify dashboard

---

## 3. UPDATE FIREBASE AUTHORIZED DOMAINS

1. Go to https://console.firebase.google.com
2. Select project `rileylps-35ac8`
3. Authentication → Settings → Authorized domains
4. Add your Netlify domain: `bmwarehouse-abc123.netlify.app`
5. Save

---

## 4. CREATE ADMIN ACCOUNT

### Step 1: Create User in Firebase Auth
1. Firebase Console → Authentication → Users
2. Click "Add User"
3. Email: `admin@rileyupper.org` (or your email)
4. Password: (create secure password)
5. **Copy the UID** (e.g., `kF8sD2mP9aL1nQ4w`)

### Step 2: Add to Firestore
1. Firebase Console → Firestore Database
2. Create collection: `schools`
3. Create document: `riley-upper`
4. Inside `riley-upper`, create subcollection: `users`
5. Create document with ID = the UID you copied
6. Add fields:
```
email: "admin@rileyupper.org"
name: "Your Name"
roles: ["admin"]  ← Type: array
active: true
createdAt: (timestamp)
```
7. Save

---

## 5. CONFIGURE SCHOOL SETTINGS

1. Go to your Netlify URL
2. Login with admin credentials
3. Click "Admin Control"
4. Go to "🏫 School Setup" tab
5. Fill in:
- School Name: Riley Upper Elementary
- Schedule Type: A-E Day Rotation (or Mon-Fri)
- Color Theme: Pick one
6. Save

---

## 6. ADD STAFF ACCOUNTS

### For Each Teacher/Staff:

**Step 1: Create in Firebase Auth**
1. Firebase Console → Authentication → Add User
2. Email: `teacher1@rileyupper.org`
3. Password: Give them temp password
4. **Copy UID**

**Step 2: Add in BMWarehouse**
1. Admin Control → Staff Setup
2. Paste UID
3. Enter email and name
4. Select roles:
   - `admin` - Full access
   - `teacher` - Daily scoring
   - `achievement` - Plan creation
   - `specials` - Specials rotation
5. Click "Add Staff Member"

**Repeat for all 30 teachers**

---

## 7. ADD STUDENTS

Admin Control → Students tab:

```
First Name: John
Last Name: Doe
Grade: 5
Parent Email: parent@example.com
```

Click "Add Student" - repeat for all 50 students

**OR use test data**: Admin Control → Test Data → "Generate 10 Test Students"

---

## 8. CREATE BEHAVIOR PLAN (Achievement Team)

### Login as Achievement Team member

1. Go to site URL
2. Login with achievement role account
3. Click "Achievement Team" dashboard

### Create Plan:

1. Click "Create Plan" tab
2. Fill out:

**Student Info**:
- Student Name: John Doe
- Grade: 5
- Teacher: (select from dropdown)
- Case Manager: (your name - auto-fills)
- Start Date: (today)

**Goals** (add 4-6):
```
Goal 1: Follow directions the first time
Category: Behavioral
Type: 0-1-2 Scale

Goal 2: Keep hands and feet to self
Category: Social
Type: 0-1-2 Scale

Goal 3: Complete assignments
Category: Academic
Type: ✓/✗ Checkbox
```

**Schedule**:
- Click "Add Period"
- Period 1: Homeroom
- Period 2: Math
- Period 3: Reading
- (etc. - 6-8 periods)

**IEP/504** (if applicable):
- Check "Has IEP/504"
- Add accommodations:
```
• Preferential seating
• Extended time (1.5x)
• Breaks as needed
```
- Add support strategies:
```
• Check-in at start of day
• Visual timer
```
- Add de-escalation:
```
• Offer calm-down space
• Use neutral tone
```

3. Click "Create Active Plan"
4. **Copy parent portal link** from popup
5. Email link to parents

---

## 9. TEST EACH ROLE

### A. Test Admin (YOU)

**Login**: admin@rileyupper.org

**Check**:
- [  ] Can access Admin Control
- [  ] Can see all dashboard cards
- [  ] Staff Setup tab works
- [  ] School Setup saves settings
- [  ] Students tab shows list
- [  ] Teacher Teams tab loads
- [  ] Export/Audit tab works
- [  ] Test Data generates students

**Export Test**:
1. Go to Export/Audit tab
2. Click "Export Students" → Downloads CSV
3. Click "Export Plans" → Downloads CSV
4. Click "Export Access Logs" → Downloads CSV
5. Open CSV files in Google Sheets → Verify data

**Access Logs Test**:
1. Export/Audit tab
2. Click "Refresh Logs"
3. Should see table of recent access (if any parent portal visits)

---

### B. Test Achievement Team

**Login**: Create achievement user (see Step 6)

**Check**:
- [  ] Can access Achievement Team dashboard
- [  ] Can see "Active Plans" tab
- [  ] Caseload filter works (My Caseload, Unassigned, All)
- [  ] Can create new plan
- [  ] Plan creation saves successfully
- [  ] Can generate parent portal link
- [  ] Export Plans button works
- [  ] Export Analytics works

**Caseload Filter Test**:
1. Active Plans tab
2. Dropdown shows: All Plans / My Caseload / Unassigned
3. Select "My Caseload" → See only your plans
4. Select "Unassigned" → See plans with no case manager
5. Search works with filters

**Plan shows case manager badge**: 👤 Your Name

---

### C. Test Teacher

**Login**: Create teacher user

**Check**:
- [  ] Can access Teacher Dashboard
- [  ] See list of students with plans
- [  ] Period selector works
- [  ] Can click score buttons (0, 1, 2)
- [  ] "Fill All 2s" button works
- [  ] **Accommodations section appears** (yellow box)
- [  ] Can expand accommodations
- [  ] See IEP/504 accommodations
- [  ] See support strategies
- [  ] See de-escalation techniques
- [  ] Save All button works
- [  ] Progress bar updates
- [  ] **Cannot** access Admin Control

**Accommodations Display Test**:
1. Find student with IEP
2. See yellow expandable section
3. Click to expand
4. See three colored sections:
   - 🔖 IEP/504 (red border)
   - ✅ Support (teal border)
   - 🛡️ De-escalation (green border)
5. Verify text is readable

**Scoring Test**:
1. Select Period 1
2. Click scores for all goals
3. Watch progress bar update
4. Click "Save All"
5. Refresh page → scores persist

---

### D. Test Specials Teacher

**Login**: Create specials user

**Check**:
- [  ] Same as teacher but filtered for specials schedule
- [  ] Sees students on rotation schedule

---

### E. Test Parent Portal

**NO LOGIN REQUIRED** - token-based

1. Copy parent portal link (from plan creation)
2. Open in **incognito/private window**
3. Link format: `https://your-site.netlify.app/parent.html?token=abc123xyz`

**Check**:
- [  ] Student name displays
- [  ] Behavior goals list shows
- [  ] Last 14 days of performance
- [  ] Progress bars display
- [  ] 7-day average calculates
- [  ] Wildcash total shows
- [  ] **Access is logged** (check Admin → Export/Audit → Refresh Logs)

**Security Test**:
1. Modify token in URL to random string
2. Should show: "Invalid or expired token"

---

## 10. SEED FAKE DATA (Optional)

For testing without real students:

1. Login as admin
2. Admin Control → Test Data tab
3. Click "Generate 10 Test Students"
4. Creates 10 students with "Test" in last name
5. Create plans for test students

**To delete**:
- Test Data tab → "Delete Test Data" (removes only Test-* students)

---

## 11. ACCOMMODATION LOG DATA

**Where it's stored**:
- In each plan document
- Fields: `accommodations`, `supportStrategies`, `deescalationStrategies`

**How to view (Achievement Team)**:
1. Login as achievement
2. Active Plans tab
3. Click "View" on any plan
4. See full details including accommodations

**How to view (Teachers)**:
1. Login as teacher
2. Score students
3. Expand yellow accommodations section
4. All strategies visible while scoring

**How to export for auditing**:
1. Login as admin
2. Admin Control → Export/Audit
3. Click "Export Plans"
4. Open CSV in Google Sheets
5. "Accommodations" and "Support Strategies" columns contain full text

---

## 12. VIEW ACCESS LOGS (Auditing)

**Purpose**: FERPA compliance - track who viewed student data

**To view logs**:
1. Login as admin
2. Admin Control → Export/Audit tab
3. Click "Refresh Logs"
4. See table:
   - Timestamp
   - Plan ID
   - Token ID
   - User Agent (browser info)

**To export logs**:
1. Same tab
2. Click "Export Access Logs"
3. Downloads CSV with all access history
4. Open in Google Sheets
5. Filter/analyze as needed

**Log contains**:
- When parent accessed portal
- Which student's data
- Which token was used
- What browser/device
- Where they came from (referrer)

---

## 13. USABILITY CHECK

### Is it FAST?
- [  ] Dashboard loads < 2 seconds
- [  ] Scoring interface responds instantly
- [  ] Saving doesn't lag
- [  ] Search/filter is instant

### Is it EASY?
- [  ] Teachers can score student in < 30 seconds
- [  ] Accommodations visible without extra clicks
- [  ] Achievement team can find their caseload
- [  ] Export is one-click

### Is it FAIR?
- [  ] All roles see appropriate info
- [  ] No role sees data they shouldn't
- [  ] Parents see only their child
- [  ] Accommodations reach teachers who need them

### Is it BEAUTIFUL?
- [  ] Gradient background looks good
- [  ] Colors are readable
- [  ] Emojis add personality
- [  ] Cards/buttons are consistent
- [  ] Mobile works (check on phone)

---

## 14. DAILY WORKFLOW TEST

### Morning (Teacher):
1. Login
2. See today's date
3. Select Period 1
4. Score all students (2 mins)
5. Click "Save All"
6. Done!

### During Day (Teacher):
1. Student struggling? Expand accommodations
2. Review support strategies
3. Apply proactive intervention
4. Continue scoring

### End of Week (Achievement):
1. Login
2. Filter "My Caseload"
3. Review student progress
4. Export analytics
5. Adjust plans as needed

### Monthly (Admin):
1. Export all data
2. Import to Google Sheets
3. Review trends
4. Export access logs for records

---

## 15. TROUBLESHOOTING

### "Cannot read properties of undefined"
- **Fix**: Deploy Firestore rules: `firebase deploy --only firestore:rules`

### "Permission denied"
- **Fix**: Check user has correct roles in Firestore

### "Invalid or expired token" (parent portal)
- **Fix**: Generate new token in Achievement dashboard

### Accommodations not showing
- **Check**: Plan has `hasIEP: true` or `supportStrategies` array with items

### Caseload filter shows nothing
- **Check**: Plans have `caseManager` field matching your name

### CSV won't open
- **Fix**: Open Google Sheets, File → Import → Upload CSV

---

## 16. BACKUP SCHEDULE

### Daily (Automatic):
- Firestore auto-backs up your data
- No action needed

### Weekly (Manual):
1. Login as admin
2. Export/Audit tab
3. Export all data types
4. Save to Google Drive folder "BMWarehouse Backups"

### Monthly (Recommended):
1. Export all scores
2. Create Google Sheets report
3. Share with administrators

---

## 17. USER TRAINING (15 mins each)

### For Teachers:
- Login process
- Select your period
- Score students (0-2 scale)
- Use "Fill All 2s" for well-behaved class
- Click "Save All" before leaving
- **Expand yellow box to see accommodations**

### For Achievement Team:
- Create comprehensive plans
- Use "My Caseload" filter daily
- Generate parent tokens
- Export analytics weekly

### For Admin:
- Manage staff accounts
- Export data monthly
- View access logs
- Monitor system health

---

## 18. GO-LIVE CHECKLIST

- [ ] Firestore rules deployed
- [ ] Netlify site live
- [ ] Firebase authorized domains updated
- [ ] Admin account created
- [ ] All staff accounts added (30 teachers)
- [ ] All students added (50 students)
- [ ] At least 5 test plans created
- [ ] Each role tested and working
- [ ] Parent portal tested
- [ ] Accommodations visible to teachers
- [ ] Caseload filter works for achievement
- [ ] Export functions tested
- [ ] Access logs recording
- [ ] Staff trained
- [ ] Backup process documented

---

## 🎉 SUCCESS INDICATORS

You'll know it's working when:

✅ Teachers score all students in < 5 minutes per period
✅ Teachers reference accommodations while scoring
✅ Achievement team uses "My Caseload" filter daily
✅ Parents access portal and see progress
✅ No technical support requests
✅ **Teachers say "This is so much easier!"**
✅ **Teachers cheer with tears of joy!** 🎯

---

## 📊 MONITORING (First Week)

**Check daily**:
- Are teachers scoring students?
- Are scores being saved?
- Are parents accessing portal?
- Any error messages?

**Firebase Console checks**:
- Firestore → Data tab → Verify scores appearing in `/plans/{id}/days/`
- Authentication → Users tab → Verify logins
- Storage → Check quota usage (should be minimal)

**Netlify Dashboard checks**:
- Site overview → Verify deploys successful
- Analytics → Check page views (should be 150-300/day)
- Functions → (none needed for this app)

---

## 🔗 QUICK LINKS

**Your Site**: https://bmwarehouse-abc123.netlify.app (your actual URL)
**Firebase Console**: https://console.firebase.google.com/project/rileylps-35ac8
**Netlify Dashboard**: https://app.netlify.com

---

## 📞 EMERGENCY CONTACTS

**Netlify down?** Check https://www.netlifystatus.com
**Firebase down?** Check https://status.firebase.google.com

**Data loss?** Firestore auto-backs up, contact Firebase support

**Security breach?**
1. Admin Control → Staff Setup → Deactivate compromised account
2. Export/Audit → Check access logs
3. Change Firebase Auth passwords

---

## FINAL NOTE

**This system is production-ready.** Deploy with confidence. Your 30 teachers and 50 students at Riley Upper Elementary will have a fast, beautiful, compliant behavior management system.

**When teachers cheer and cry tears of joy, you've succeeded!** 🎉
