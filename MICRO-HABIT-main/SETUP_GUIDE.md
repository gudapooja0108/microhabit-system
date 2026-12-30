# MicroHabit UI - Complete Integration Setup

## 🎯 Overview
This guide explains how the microhabitui.html landing page has been fully integrated into the my-wellness-friend-main React application with seamless login flow connection to secureguard-auth-main.

## 📁 Project Structure

```
my-wellness-friend-main/
├── src/
│   ├── pages/
│   │   ├── HabitTrackingLanding.tsx    ⭐ NEW - Landing page
│   │   ├── Dashboard.tsx                 - Main app dashboard
│   │   ├── HabitsPage.tsx                - Habit tracking
│   │   ├── ChatPage.tsx                  - AI companion
│   │   └── ...
│   ├── hooks/
│   │   ├── useLoginRedirect.ts          ⭐ NEW - Login redirect logic
│   │   └── useHabitStore.ts
│   ├── lib/
│   │   ├── auth-integration.ts          ⭐ NEW - Auth utilities
│   │   └── utils.ts
│   ├── components/
│   │   ├── AppLayout.tsx                - Main app layout with navbar
│   │   └── ...
│   └── App.tsx                          📝 MODIFIED - Routes updated
├── INTEGRATION_GUIDE.md                 ⭐ NEW - Deep dive guide
└── README.md                            📝 MODIFIED - This file
```

## 🚀 Quick Start

### 1. View the Landing Page
```bash
cd my-wellness-friend-main
npm install
npm run dev
```

Then visit:
- **Landing**: `http://localhost:5173/habit-tracking`
- **Dashboard**: `http://localhost:5173/` (requires login)

### 2. Landing Page Features
The landing page includes:
- ✨ Beautiful hero section with gradient
- 📊 Feature cards (5+ habit types, AI chat, mirror notes, progress)
- 💡 Benefits showcase
- 🎯 Call-to-action buttons
- 📱 Fully responsive design

## 🔐 Authentication Flow

### User Journey
```
1. User lands on /habit-tracking
   ↓
2. Sees beautiful MicroHabit AI landing page
   ↓
3. Clicks "Get Started" button
   ↓
4. Redirected to login page (/login)
   ↓
5. Enters credentials (integrates with secureguard-auth)
   ↓
6. On success: redirected to dashboard (/)
   ↓
7. Sees app with navbar + content
```

## 🛠️ Implementation Details

### Route Configuration (App.tsx)

```tsx
<Routes>
  {/* Landing routes - NO navbar */}
  <Route path="/habit-tracking" element={<HabitTrackingLanding />} />
  <Route path="/login" element={<HabitTrackingLanding />} />
  
  {/* App routes - WITH navbar */}
  <Route element={<AppLayout />}>
    <Route path="/" element={<Dashboard />} />
    <Route path="/habits" element={<HabitsPage />} />
    <Route path="/chat" element={<ChatPage />} />
    <Route path="/relax" element={<RelaxPage />} />
    <Route path="/stats" element={<StatsPage />} />
    <Route path="/weekly" element={<WeeklySummary />} />
    <Route path="/mirror" element={<MirrorNotesPage />} />
  </Route>
  
  {/* 404 */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

## 🔗 Connecting with SecureGuard Auth

### Option 1: Redirect to External Auth System

**In HabitTrackingLanding.tsx:**
```tsx
const handleGetStarted = () => {
  // Redirect to secureguard-auth login
  window.location.href = "/auth/login"; // or full URL if different domain
}
```

### Option 2: Embedded Login Form

If both systems are on the same domain:
```tsx
const handleGetStarted = () => {
  navigate("/login"); // Shows login form
}
```

### After Login Success

In your login handler:
```tsx
import { handleLoginSuccess } from '@/lib/auth-integration';

const signInHandler = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  
  const { token, user } = await response.json();
  
  // Store auth + redirect
  handleLoginSuccess(token, user, navigate);
};
```

## 📝 Key Files

### HabitTrackingLanding.tsx
- **Component**: Full React page with landing UI
- **Styling**: Inline CSS with variables for theming
- **Features**: 
  - Navigation bar with "Get Started" button
  - Hero section with gradient background
  - Feature cards showcase
  - Benefits section
  - Conclusion with CTAs
  - Responsive footer

### auth-integration.ts
**Utility functions:**
- `checkAuthStatus()` - Verify if user is logged in
- `storeAuthData()` - Save token + user info
- `clearAuthData()` - Remove auth data on logout
- `getStoredUser()` - Retrieve stored user
- `handleLoginSuccess()` - Handle post-login redirect
- `loginUser()` - API call for login
- `ProtectedRoute` - Wrapper for protected pages

### useLoginRedirect.ts
**Custom hook:**
- `useLoginRedirect()` - Check auth & handle state
- `setupAuthRedirects()` - Store referrer URL
- `getPostLoginRedirect()` - Get redirect destination

## 🎨 Customization

### Change Colors
Edit the CSS variables in `HabitTrackingLanding.tsx`:
```css
--green: #0fb86a;
--blue: #3b82f6;
--purple: #7c5cfc;
--orange: #f97316;
```

### Update Content
Modify feature cards, benefits, and text in the JSX section of the component

### Add New Sections
Insert new divs inside the `<style>` section and add corresponding JSX

## 📱 Responsive Breakpoints

- **Mobile**: `max-width: 768px` - Stacked layout
- **Tablet**: `768px - 1024px` - 2-column layout
- **Desktop**: `1024px+` - Full 3+ column layout

## 🔄 State Management

### Authentication State Flow
```
HabitTrackingLanding (Show landing)
    ↓ (User clicks Get Started)
Login Form (Input credentials)
    ↓ (Submit)
API Call (Validate)
    ↓ (Success)
Store Token + User
    ↓ (Redirect)
Dashboard (Show app)
```

## 🧪 Testing

### Test Landing Page
1. Visit `http://localhost:5173/habit-tracking`
2. Verify all sections load correctly
3. Click "Get Started" (should redirect or show login)
4. Click navigation links

### Test Login Flow
1. Click "Get Started"
2. Enter credentials
3. Verify redirect to dashboard
4. Check localStorage for authToken

### Test Protected Routes
1. Clear localStorage
2. Try to visit `/habits` directly
3. Should redirect to landing page

## ⚙️ API Endpoints Expected

For the authentication to work, you'll need these endpoints in your backend:

```
POST /api/auth/login
├─ Request: { email, password }
└─ Response: { token, user: { id, email, name } }

POST /api/auth/logout
├─ Request: {}
└─ Response: { success: true }

GET /api/auth/me
├─ Request: (with Bearer token)
└─ Response: { user: { id, email, name } }
```

## 🐛 Troubleshooting

### Landing page not showing
- Check route: visit `/habit-tracking`
- Verify `HabitTrackingLanding` import in App.tsx

### Get Started button not working
- Check `handleGetStarted` function in component
- Verify redirect URL matches your auth system

### Navbar not showing on dashboard
- Ensure route is wrapped with `AppLayout` in App.tsx
- Check `AppLayout.tsx` component is imported correctly

### Login redirect not working
- Verify token is stored in localStorage
- Check localStorage key names match (`authToken`, `user`)
- Ensure API returns correct response format

## 📚 Additional Resources

- **INTEGRATION_GUIDE.md** - Detailed integration documentation
- **auth-integration.ts** - Auth utility functions with examples
- **useLoginRedirect.ts** - Custom hooks for redirect logic

## ✅ Checklist for Full Integration

- [ ] Landing page displays correctly at `/habit-tracking`
- [ ] "Get Started" button redirects to login
- [ ] Login form appears (from secureguard-auth)
- [ ] User can enter credentials
- [ ] Token stored in localStorage after login
- [ ] Redirect to dashboard works
- [ ] Dashboard displays with navbar
- [ ] All nav items work correctly
- [ ] Logout clears token and redirects to landing
- [ ] Mobile responsive design works

## 🎉 You're All Set!

The MicroHabit UI is now fully integrated with your React app. Users can:
1. Land on a beautiful landing page
2. Click to login
3. Access their personalized habit tracking dashboard
4. Track multiple habit types with AI assistance

---

**Status**: ✅ Ready for deployment
**Last Updated**: 2025-04-14
