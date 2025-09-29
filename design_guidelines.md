# Property Rental App Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from **Airbnb** and modern travel platforms that prioritize visual storytelling and user trust. This approach emphasizes property imagery, clean layouts, and intuitive navigation patterns that users already understand from market leaders.

**Key Design Principles:**
- Visual-first property presentation
- Trust-building through clean, professional aesthetics  
- Mobile-optimized touch interactions
- Clear role-based user flows (host vs. renter)

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Brand Primary: 220 85% 55% (Modern blue for trust and reliability)
- Primary Dark: 220 85% 45% (Darker variant for contrast)

**Supporting Colors:**
- Success: 142 76% 36% (Booking confirmations)
- Warning: 38 92% 50% (Pending states)  
- Error: 0 84% 60% (Form validation)
- Neutral Gray: 220 14% 96% (Backgrounds)
- Text Primary: 220 13% 18% (Main content)
- Text Secondary: 220 9% 46% (Supporting text)

### B. Typography
**Font Stack:** Inter (Google Fonts) for clean, modern readability
- **Headers:** 600-700 weight, sizes 24px-32px
- **Body Text:** 400-500 weight, 16px base size
- **Captions:** 400 weight, 14px for metadata

### C. Layout System
**Spacing Units:** Consistent use of 4, 8, 16, 24, 32px spacing increments
- **Mobile Padding:** 16px horizontal margins
- **Card Spacing:** 16px between property cards
- **Section Gaps:** 32px between major content blocks

### D. Component Library

**Navigation:**
- Bottom tab navigation for mobile (Browse, Bookings, Profile)
- Clean header with search functionality
- Breadcrumb navigation for property details

**Property Cards:**
- Full-width image with 3:2 aspect ratio
- Overlay heart icon for favorites (top-right)
- Price prominently displayed (bottom-left overlay)
- Clean card shadow: 0 2px 8px rgba(0,0,0,0.1)

**Forms & Inputs:**
- Rounded corners (8px border radius)
- Clear focus states with blue outline
- Floating labels for better mobile UX

**Buttons:**
- Primary: Filled with brand color, 8px border radius
- Secondary: Outline style with transparent background
- CTA buttons: Prominent sizing (48px height minimum)

**Booking Interface:**
- Calendar picker with clear date selection
- Price breakdown section
- Instant booking vs. request-to-book differentiation

**Host Dashboard:**
- Property management cards with action buttons
- Booking request notifications with clear accept/decline options
- Performance metrics in clean card layouts

### E. Images
**Property Images:**
- Hero images for property details (full-width, 16:9 aspect ratio)
- Gallery thumbnails in property cards (3:2 aspect ratio)
- Image placeholder states with subtle icons
- Consistent image quality standards and compression

**Profile/Avatar Images:**
- Circular user avatars (40px standard, 64px for profiles)
- Property owner photos in listings for trust-building

### Animations
**Minimal Motion Design:**
- Subtle fade-ins for content loading
- Smooth page transitions (300ms ease-out)
- Button press feedback (scale: 0.98)
- No complex animations to maintain performance

## Mobile-Specific Considerations
- Touch-friendly interactive elements (minimum 44px)
- Swipeable property image galleries
- Pull-to-refresh for listings
- Optimized for one-handed use
- Fast loading with progressive image enhancement