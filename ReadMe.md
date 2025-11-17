# Clublympics — Business Requirements Document (BRD)

## 1. Project Overview

Clublympics is a national-level fitness competition platform that combines running and strength-based events into a hybrid league. The website serves as both an event hub and a live performance-tracking system — connecting athletes, clubs, sponsors, and fans in real time.

## 2. Objectives

- Enable athletes and clubs to register and compete online/offline.
- Display live race results and leaderboards via real-time sockets.
- Manage events, scoring, clubs, and sponsors through an admin CMS.
- Provide a seamless user experience for athletes, spectators, and organizers.

## 3. User Roles

| Role        | Capabilities |
|-------------|--------------|
| Public User | Browse the site, view events, leaderboards, rules, sponsors, sign up, register for events, view results/certificates, maintain user profiles with history of attended events, club/community data, and profile pictures. |
| Super Admin | Upload participant data (PDF/CSV/Excel), manage events (CRUD), import results, assign territories, publish leaderboards, manage sponsors, highlight winners across the web app. |

## 4. User Authentication

- Sign up / Login via email followed by OTP verification.

## 5. Main Site Map

**Public pages**

1. Home  
2. About  
3. Upcoming Events  
4. Race Format  
5. League Format  
6. Rules & Regulations  
7. Privacy Policy & Terms & Conditions  
8. Leaderboards & Territory Marking  
9. Sponsor Portfolio  
10. Contact Us

**Private dashboards**

- Super Admin Panel

## 6. Key Screens & Flows

**Home Page**
- Hero banner, upcoming event highlights, leaderboard preview
- Primary CTA: “Register Now”
- “Buy Tickets” redirects to the District buy link for guest users

**Athlete Signup & Dashboard**
- Email-based Sign up / Sign in
- View registered events and results
- Automatic PNG certificates generated once the watch company shares final winner data (PDF & PNG formats), downloadable
- Edit profile details (DOB, age, PI)

**Super Admin Panel**
- Manage events (CRUD)
- Import race results (CSV/API/Socket)
- Publish leaderboards
- Assign city territories (winning clubs)
- Sponsor CMS for logos, galleries

**Leaderboards**
- Club leaderboard: rank, club, city, points
- Individual leaderboard: rank, athlete, club, time
- Filters: city, gender, season
- Real-time updates via WebSockets

**Territory Marking**
- Simple PNG map for Delhi, Mumbai, Bengaluru

**Sponsors Page**
- Sponsor logos by tier (Gold/Silver/Bronze) — tiers tied to spend
- Activation gallery (photos/videos)
- Sponsor inquiry form

**Contact Us**
- Inquiry form (name, email, phone, message, purpose)
- Official contact info (email, phone, address)

## 7. Competition Formats

**Race Format**
- 1.5 km Run → Indian Club Swings → KB Snatch-to-Press → Dumbbell Thrusters → 1.5 km Run
- Men/Women categories
- Scoring: fastest completion plus penalties

**League Format**
- City events: Delhi, Mumbai, Bangalore
- City champions compete in National Finale
- Territory marking reflects city ownership on the map

## 8. Rules & Compliance

- Eligibility: 18+ only
- Valid ID required for participation
- Registration is non-transferable
- Club points determined by scoring algorithm
- Judging: 1 per lane; appeals managed via admin panel

## 9. Real-Time Systems

**Socket.IO / WebSockets Integration**
- Live race tracking feed for event start, splits, finish times
- Live leaderboard updates per race
- Admins push verified results instantly
- Real-time race timeline displayed on the leaderboard page

## 10. Technical Requirements

| Component  | Stack / Details |
|-----------|-----------------|
| Frontend  | React.js + Tailwind CSS (Next.js optional for SSR) |
| Backend   | Node.js + Express (MVC) |
| Database  | PostgreSQL or MongoDB |
| Real-Time | Socket.IO / WebSocket server |
| Storage   | Google Cloud Storage (media, sponsor assets) |
| Auth      | JWT + Google OAuth |
| Deployment| Render / Vercel / AWS |
| Security  | Input sanitization, encrypted passwords, rate limiting |

## 11. Additional Features

- Downloadable certificates post-event
- Automated email confirmations on registration
- Event reminders and updates via email for registered users
- Sponsor analytics (views, clicks) via third-party Simple Analytics

## 12. Content & Assets Provided

- Race format diagram
- League format diagram
- Text for Rules, T&C, Privacy Policy
- Brand kit (logo, fonts, colors)
- Sponsor assets & club list
- Waiver & consent forms
- Copy for all public pages