# Fully Personalized AI Scheduler

An intelligent task scheduling system that fully automates and personalizes schedule creation based on your energy levels and psychological needs. Uses advanced scheduling to help you achieve more while preventing burnout.

## Features

### 1. Chat Interface
- Natural language task entry with voice and text
- Intelligent task parsing and metadata extraction
- Real-time energy and capacity analysis
- Smart warnings and recommendations

### 2. Visual Calendar Planning
- **Day View**: Detailed timeline with task scheduling and break management
- **Week View**: Weekly overview with energy capacity indicators
- **Month View**: Monthly planning with visual workload distribution

### 3. Analytics Dashboard
- **Energy Tracking**: Monitor weekly energy consumption (100-point system)
- **Break Intelligence**: Automated break suggestions (MICRO, MINI, MACRO)
- **Overwhelm Detection**: Pattern recognition to identify and prevent burnout
- **Task Portfolio Analysis**: Distribution and risk assessment across task types

### 4. Advanced Task Management
- Comprehensive task editing with 10 psychological dimensions
- Completion tracking, skip patterns, and rescheduling behavior analysis
- Risk assessment and avoidance signal detection

## Core Concepts

### Energy Levels
- **DEEP** (3 pts/hr): Intense focus work like coding, writing
- **MEDIUM** (2 pts/hr): Moderate concentration tasks
- **LOW** (0.5 pts/hr): Autopilot tasks like admin work
- **ENERGIZING** (-1 pt/hr): Activities that build energy
- **RESTORATIVE** (-2 pts/hr): Recovery and recharge activities

### Smart Break System
- **MICRO** (5m): Quick mental reset after 60+ mins work
- **MINI** (15m): Context switch break after 90+ mins work
- **MACRO** (45m): Full recovery break after 180+ mins continuous work

### Overwhelm Detection
- **Red Flags**: Critical patterns requiring immediate intervention
- **Yellow Flags**: Early warning signs to monitor
- Risk scoring with actionable recommendations

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Type Checking

```bash
npm run typecheck
```

## Technology Stack

- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Responsive styling
- **Lucide React** - Icon library
- **Vite** - Fast build tool

## Design Principles

1. **Clarity over complexity**: Intuitive, straightforward interfaces
2. **Speed**: Add any task in under 10 seconds
3. **Proactive intelligence**: Alerts before over-scheduling occurs
4. **Psychological grounding**: Energy-aware and burnout-conscious
5. **Polished experience**: Attention to detail and smooth interactions

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Layout.tsx
│   └── ProgressBar.tsx
├── pages/              # Main application pages
│   ├── ChatPage.tsx            # Task entry interface
│   ├── CalendarPage.tsx        # Visual scheduling
│   ├── AnalysisPage.tsx        # Energy analytics
│   └── SettingsPage.tsx        # Configuration
├── lib/                # Utilities and types
│   ├── types.ts
│   ├── colors.ts
│   └── mockData.ts
└── App.tsx             # Main app component
```

## Color System

- **Blue**: DEEP work, primary actions
- **Violet**: MEDIUM energy tasks
- **Emerald**: LOW energy, healthy states
- **Amber**: ENERGIZING activities
- **Orange**: RESTORATIVE breaks
- **Red**: Critical alerts

## Future Enhancements

- [ ] Backend integration with automation algorithm
- [ ] Voice-to-text task creation
- [ ] Cross-device synchronization
- [ ] Mobile app
- [ ] Pattern learning and personalization
- [ ] Team scheduling
- [ ] Third-party integrations (Google Calendar, Todoist, etc.)

## License

MIT
