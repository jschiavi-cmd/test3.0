# BMWarehouse 2.0 - Behavior Management System
## Riley Upper Elementary School

### 🚀 Quick Start (Local Testing without Netlify)

#### Option 1: Using Node.js (Recommended)
```bash
# 1. Navigate to project directory
cd /path/to/bmwarehouse

# 2. Run the local server
node server.js

# 3. Open browser to:
# http://localhost:8080
```

#### Option 2: Using Python (if Node.js not available)
```bash
# Python 3
python3 -m http.server 8080

# Python 2  
python -m SimpleHTTPServer 8080
```

#### Option 3: Using PHP
```bash
php -S localhost:8080
```

### 📋 System Overview

BMWarehouse is a comprehensive behavior management system designed for Riley Upper Elementary School. It provides role-based dashboards for administrators, teachers, achievement teams, and parents to track student behavior, manage plans, and monitor progress.

### 🔑 Key Features

#### Core Functionality
- **Multi-Role Access System**: Admin, Teacher, Achievement Team, Specials, Parents
- **Behavior Plan Management**: Create comprehensive plans with goals, schedules, and accommodations
- **Daily Scoring**: Period-by-period behavior tracking with 0-1-2 scale or checkbox options
- **A-E Day Rotation Support**: Handle complex rotating schedules
- **Wildcash Rewards System**: Automated reward calculation based on performance
- **Parent Portal**: Secure token-based access for parents to view progress
- **Incident Tracking**: Document and manage behavioral incidents
- **Analytics Dashboard**: Track trends and generate reports

#### NEW in Version 2.0
- ✅ Local testing without Netlify
- ✅ Enhanced Achievement Team dashboard
- ✅ Comprehensive behavior plan templates (Tier 1, 2, 3)
- ✅ Advanced matrix configuration
- ✅ Wildcash management system
- ✅ Incident reporting and tracking
- ✅ Parent communication tools
- ✅ IEP/504 accommodation tracking
- ✅ Analytics and reporting features
- ✅ Export capabilities (CSV)
- ✅ Support strategies and de-escalation plans

### 🛠️ Setup Instructions

#### 1. Firebase Configuration
Your Firebase project is already configured. No changes needed unless migrating to a new project.

#### 2. Initial Admin Setup
```javascript
// 1. Go to Firebase Console > Authentication
// 2. Create admin user with email/password
// 3. Copy the user's UID
// 4. In Firestore, create document:
//    schools/riley-upper/users/{UID}
//    With data:
{
  "email": "admin@riley.edu",
  "name": "Admin Name",
  "roles": ["admin"],
  "active": true
}
```

#### 3. Test Credentials
For local testing, you can use:
- Email: `admin@test.com`
- Password: `Test123!`

### 📱 User Roles & Access

| Role | Access | Primary Functions |
|------|--------|------------------|
| **Admin** | Full system | User management, configuration, all features |
| **Teacher** | Classroom scoring | Daily behavior scoring, view student plans |
| **Achievement** | Plan management | Create/edit plans, analytics, incident reports |
| **Specials** | Limited scoring | Score students during specials rotation |
| **Parent** | Read-only | View child's progress via secure token |

### 🌐 Deployment Options

#### Option 1: Firebase Hosting (Recommended for Production)
```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login to Firebase
firebase login

# 3. Initialize project (first time only)
firebase init
# Select: Hosting
# Public directory: . (current directory)
# Single-page app: No
# Overwrite index.html: No

# 4. Deploy
firebase deploy

# Your site will be available at:
# https://rileylps-35ac8.web.app
# https://rileylps-35ac8.firebaseapp.com
```

#### Option 2: GitHub Pages (Free Alternative)
```bash
# 1. Create GitHub repository
# 2. Push all files to repository
# 3. Go to Settings > Pages
# 4. Select source: main branch, root folder
# 5. Site will be at: https://[username].github.io/bmwarehouse
```

#### Option 3: Any Static Host
Simply upload all files to any web host that supports static sites:
- Vercel
- Surge.sh
- Render
- AWS S3
- Google Cloud Storage

### 📊 Database Structure

```
firestore/
├── schools/
│   └── riley-upper/
│       ├── users/          # Staff accounts
│       ├── students/       # Student records
│       ├── plans/          # Behavior plans
│       │   └── {planId}/
│       │       └── days/   # Daily scores
│       ├── incidents/      # Incident reports
│       ├── analytics/      # Analytics data
│       └── settings/       # School configuration
└── parentTokens/          # Parent portal access tokens
```

### 🔐 Security Rules

The Firestore rules are already configured in `firestore.rules`. Deploy them with:
```bash
firebase deploy --only firestore:rules
```

### 🧪 Testing Checklist

#### Local Testing
- [ ] Server starts on http://localhost:8080
- [ ] Login page loads with styling
- [ ] Can authenticate with test credentials
- [ ] Dashboard shows correct role-based options
- [ ] Navigation between pages works
- [ ] Styles and scripts load correctly

#### Functional Testing
- [ ] **Admin**: Create users, configure settings
- [ ] **Achievement**: Create behavior plans with goals
- [ ] **Teacher**: Score students daily
- [ ] **Specials**: Score during rotation periods
- [ ] **Parents**: Access portal with token

#### Data Flow Testing
- [ ] Plans save to Firestore
- [ ] Scores persist across sessions
- [ ] Parent portal shows real-time data
- [ ] Wildcash calculates correctly
- [ ] Incidents record properly

### 🐛 Troubleshooting

#### Issue: Blank page after login
**Solution**: Check browser console for errors. Ensure Firebase config is correct.

#### Issue: "Access denied" errors
**Solution**: Verify user document exists in Firestore with proper roles array.

#### Issue: Styles not loading
**Solution**: Server.js maps `/styles/ui.css` to `/ui.css`. Ensure ui.css exists.

#### Issue: Firebase connection errors
**Solution**: 
1. Check Firebase project status
2. Verify API keys in firebase-config.js
3. Ensure Firestore is enabled in Firebase Console

#### Issue: Parent portal not working
**Solution**: 
1. Ensure token was generated when plan created
2. Check parentTokens collection in Firestore
3. Verify token parameter in URL

### 📈 Feature Roadmap

#### Phase 1 (Current) ✅
- Core role-based system
- Basic behavior tracking
- Parent portal
- Local testing capability

#### Phase 2 (In Progress) 
- Advanced analytics
- Email notifications
- PDF report generation
- Mobile app

#### Phase 3 (Planned)
- AI-powered insights
- Predictive analytics
- Integration with SIS
- Video conference integration

### 💡 Tips for Success

1. **Daily Use**: Teachers should score at end of each period for best results
2. **Parent Engagement**: Share portal links immediately after plan creation
3. **Regular Reviews**: Achievement team should review plans weekly
4. **Incident Documentation**: Record incidents promptly for accurate tracking
5. **Template Usage**: Start with templates for consistent plan creation

### 📞 Support

For technical issues:
1. Check browser console for errors
2. Verify Firebase Console for service status
3. Review Firestore data structure
4. Test with different browser/incognito mode

### 🎯 Quick Command Reference

```bash
# Start local server
node server.js

# Deploy to Firebase
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy only rules
firebase deploy --only firestore:rules

# View Firebase project
firebase open

# Check deployment status
firebase hosting:list
```

### ⚡ Performance Tips

1. **Browser Caching**: Clear cache if updates don't appear
2. **Firestore Indexes**: Create composite indexes for complex queries
3. **Image Optimization**: Keep logos/images under 100KB
4. **Code Splitting**: Consider lazy loading for large features
5. **Security**: Regularly review and update Firestore rules

### 📝 License & Credits

- **System**: BMWarehouse 2.0
- **School**: Riley Upper Elementary, Livonia Public Schools
- **Platform**: Firebase (Firestore + Auth + Hosting)
- **Development**: Achievement Team Initiative

---

### 🚀 Ready to Launch!

1. **Test Locally**: Run `node server.js` and test all features
2. **Configure Firebase**: Set up initial admin and test users  
3. **Deploy**: Use Firebase Hosting for production
4. **Share**: Distribute role-specific URLs to staff
5. **Monitor**: Check analytics dashboard regularly

**Remember**: This system handles sensitive student data. Always follow FERPA guidelines and district policies.

---
*Last Updated: November 2024*
*Version: 2.0.0*
*Status: Production Ready*
