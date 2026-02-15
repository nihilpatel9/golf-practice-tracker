# Golf Practice Tracker

A React Native (Expo) app for tracking putting, chipping, and driving range practice sessions with a timer, calendar history, and weekly statistics.

## Tech Stack

- **Framework**: Expo (managed workflow) with Expo Router
- **Storage**: AsyncStorage (local, on-device)
- **Calendar**: react-native-calendars
- **Language**: TypeScript

## Project Structure

```
golf-practice-tracker/
├── app/                        # Screens (Expo Router file-based routing)
│   ├── _layout.tsx             # Tab navigation (Log, Calendar, Stats)
│   ├── index.tsx               # Log Session screen (timer + today's sessions)
│   ├── calendar.tsx            # Calendar view with day detail
│   └── stats.tsx               # Weekly stats + streak counter
├── components/
│   ├── ActiveSession.tsx       # Live timer with stop/save/cancel
│   ├── SessionCard.tsx         # Displays a single session
│   └── WeeklyChart.tsx         # Stacked bar chart for 4-week history
├── lib/
│   ├── types.ts                # PracticeSession interface, ActivityType, colors
│   └── storage.ts              # AsyncStorage CRUD operations
├── app.json                    # Expo config
├── package.json
├── tsconfig.json
└── index.ts                    # Entry point (expo-router/entry)
```

## How to Run

```bash
cd ~/Desktop/golf-practice-tracker
npx expo start
```

Then:
- **iPhone**: Install Expo Go from App Store, scan the QR code with your camera
- **iOS Simulator**: Press `i` (requires Xcode installed)
- **Android Emulator**: Press `a` (requires Android Studio)

## How to Edit

Open the project in VS Code (or any editor):

```bash
code ~/Desktop/golf-practice-tracker
```

Edit any file and save — Expo hot reloads changes automatically.

### Key Files

| File | Purpose |
|------|---------|
| `app/index.tsx` | Home screen — start/stop timer, log sessions |
| `app/calendar.tsx` | Monthly calendar with colored dots per activity |
| `app/stats.tsx` | Streak counter, weekly breakdown, 4-week chart |
| `components/ActiveSession.tsx` | Timer UI and notes input |
| `components/SessionCard.tsx` | Card displaying one session |
| `components/WeeklyChart.tsx` | Horizontal stacked bar chart |
| `lib/types.ts` | Data types and activity colors |
| `lib/storage.ts` | Read/write sessions to AsyncStorage |

## Features

- **Log tab**: Tap putting/chipping/driving to start a timed session. Stop to save with optional notes. Today's sessions listed below.
- **Calendar tab**: Monthly view with colored dots (green=putting, blue=chipping, orange=driving). Tap a day to see sessions.
- **Stats tab**: Current streak, this week's total minutes by activity, 4-week history bar chart.
- **Persistence**: All data stored locally via AsyncStorage — survives app restarts.

## Data Model

```typescript
type ActivityType = 'putting' | 'chipping' | 'driving';

interface PracticeSession {
  id: string;
  activity: ActivityType;
  date: string;           // YYYY-MM-DD
  durationMinutes: number;
  notes?: string;
  createdAt: string;      // ISO timestamp
}
```

## Prerequisites

- Node.js installed
- Expo Go app on your phone (for testing on device)
- Xcode (for iOS Simulator) or Android Studio (for Android Emulator) — optional

## Xcode Setup (if using iOS Simulator)

1. Install Xcode from the Mac App Store
2. Open Xcode once to accept the license
3. Run: `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`
4. Then `npx expo start` and press `i`
