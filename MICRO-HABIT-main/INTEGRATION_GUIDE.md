# MicroHabit UI Integration Guide

## Overview
This document outlines how the `microhabitui.html` landing page has been integrated into the `my-wellness-friend-main` React application and connected with the login system from `secureguard-auth-main`.

## Files Created/Modified

### 1. **New File: `HabitTrackingLanding.tsx`**
- **Location**: `src/pages/HabitTrackingLanding.tsx`
- **Purpose**: React component that replaces the static `microhabitui.html`
- **Features**:
  - Beautiful landing page with gradient backgrounds
  - Feature cards, benefits, and testimonials
  - "Get Started" button that triggers login flow
  - Smooth scroll animations
  - Fully responsive design

### 2. **Modified: `App.tsx`**
- **Import Added**: `HabitTrackingLanding` component
- **Routes Added**:
  - `/habit-tracking` - Main landing page route
  - `/login` - Alias that also shows the landing page (can be redirected)
- **Route Structure**:
  - Landing page routes don't use `AppLayout` (full page experience)
  - All other app routes wrapped with `AppLayout` for navigation bar

### 3. **New File: `useLoginRedirect.ts`**
- **Location**: `src/hooks/useLoginRedirect.ts`
- **Purpose**: Custom hook for managing login redirects
- **Functions**:
  - `useLoginRedirect()` - Checks auth status and handles redirects
  - `setupAuthRedirects()` - Stores referrer for post-login redirect
  - `getPostLoginRedirect()` - Retrieves redirect destination

## How It Works

### Landing Page Flow
```
1. User visits /habit-tracking or /login
2. See beautiful MicroHabit AI landing page
3. Click "Get Started" button
4. Redirected to login/auth system
5. After authentication, redirect to /habits dashboard
```

### Integration Points

#### **Get Started Button Behavior**
```tsx
const handleGetStarted = () => {
  // Redirects to login page from secureguard-auth
  window.location.href = "/login";
}
```

#### **Navigation Structure**
- **Landing Routes** (no navbar):
  - `/habit-tracking` - Landing page
  - `/login` - Landing page (alias)

- **App Routes** (with navbar):
  - `/` - Dashboard
  - `/habits` - Habit tracking
  - `/chat` - AI companion chat
  - `/relax` - Relaxation zone
  - `/mirror` - Mirror notes
  - `/stats` - Statistics

## How to Use

### Accessing the Landing Page
```
http://localhost:5173/habit-tracking
```

### From the Landing Page
- **"🚀 Get Started Now"** button → Redirects to `/login`
- **"Track Habits"** link → Goes to `/habits` dashboard
- **"Try AI Coach"** link → Goes to `/chat`

### Connecting with SecureGuard Auth

If you want to integrate with the secureguard-auth-main login system:

1. Set up secureguard-auth login at `/auth/login` or same domain
2. User clicks "Get Started" on landing page
3. Redirects to login form
4. After successful login:
   - Store auth token in localStorage
   - Redirect to `/` (dashboard)

```tsx
// In your login success handler
localStorage.setItem("authToken", token);
window.location.href = "/";
```

## Customization

### Styling
The landing page uses CSS variables for themeing:
```css
--green: #0fb86a;
--blue: #3b82f6;
--purple: #7c5cfc;
--orange: #f97316;
```

Modify these in the `<style>` tag of `HabitTrackingLanding.tsx`

### Content
Update feature cards, benefits, and text directly in the component's JSX

### Navigation Links
Modify the navigation menu by updating the links in the `nav` section

## Responsive Design
The landing page is fully responsive:
- **Mobile**: Stacked layout, hidden nav links, optimized padding
- **Tablet**: Grid adjustments for better spacing
- **Desktop**: Full multi-column layouts

## Animation
Uses React hooks and intersection observer API for:
- Scroll-reveal animations
- Smooth fade-in effects on page load

---

**Status**: ✅ Ready to integrate with login system
**Next Steps**: 
1. Configure secureauth login redirect URLs
2. Set up authentication token storage
3. Test login flow and redirects
