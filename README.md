# College Sports Hub Management System

A production-ready React 19 sports operations dashboard for college tournaments, live scores, rankings, player profiles, events, announcements, and admin management.

## Run

```bash
npm install
npm run dev
```

The app runs immediately with rich demo data. To connect Firebase, copy `.env.example` to `.env`, add your Firebase web app values, enable Firebase Authentication email/password, and create the Firestore collections listed below.

## Firestore Collections

- `users`
- `teams`
- `players`
- `matches`
- `tournaments`
- `registrations`
- `teamInvitations`
- `playerStats`
- `awards`
- `payments`
- `notifications`
- `announcements`
- `gallery`
- `events`

## Demo Accounts

- Student: `student@sports.edu` / `sports123`
- Player: `player@sports.edu` / `player123`
- Admin: `admin@sports.edu` / `admin123`

## New Registration Workflows

- Individual players can register at `/player-register`, upload a profile photo, receive a Player ID and QR Code, join tournaments, and request to join teams.
- Captains can create teams at `/team-registration`, upload a team logo, add manual players, invite registered players, and select captain/vice-captain details.
- Organizers can use `/organizer-panel` after admin login to approve/reject players and teams, set registration modes and deadlines, limit players/teams, generate fixtures, manage scores through matches, and verify payments.
