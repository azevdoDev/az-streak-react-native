# AZ Streak

AZ Streak is a motivational habit tracker built with React Native and Expo.
The app helps users stay consistent by logging simple daily wins like drinking water, training, running, and writing a short note, then turning those actions into a streak.

## Why This App

The core idea is simple:

> It is not about being perfect. It is about not breaking the streak.

AZ Streak was designed to make consistency feel lightweight, personal, and motivating instead of overwhelming.

## Features

- Daily streak tracking based on completed days
- Quick logging for water intake, workouts, and running
- Daily journal and workout note fields
- Coach-driven motivation with different personalities
- Onboarding flow for choosing the motivational style
- History screen with recent activity logs
- Persistent local storage with Zustand + AsyncStorage
- Custom premium coach flow with photo and personalized phrases
- Haptic feedback and smooth animations for a more engaging experience

## Coach Styles

Users can choose the tone that pushes them forward:

- `Flow Coach`: calm, steady, supportive motivation
- `Savage Coach`: intense, direct, high-energy pressure
- `Anime Coach`: playful training-mode inspiration
- `Custom Coach`: personalized avatar and custom motivational phrases

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- Zustand
- AsyncStorage
- React Native Reanimated
- Expo Haptics

## Project Structure

```text
app/
  (tabs)/
    today.tsx
    history.tsx
    settings.tsx
  onboarding/
  premium/
src/
  content/
  lib/
  store/
  theme/
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npx expo start
```

From there, you can run the app in:

- Expo Go
- Android emulator
- iOS simulator
- Web

## Available Scripts

```bash
npm run start
npm run android
npm run ios
npm run web
npm run lint
```

## How The Streak Works

A day can be completed after the user logs at least one meaningful action, such as:

- drinking water
- marking a workout
- marking a run
- writing a workout note
- writing a journal note

Once the day is submitted, the streak increases if the previous completed day was yesterday.

## Storage

The app stores data locally on the device, including:

- current streak
- daily logs
- selected coach
- custom coach configuration

## Design Direction

AZ Streak focuses on:

- fast daily input
- emotional motivation
- simple habit consistency
- a clean mobile-first experience

## Roadmap Ideas

- calendar-based history view
- notifications and reminder scheduling
- richer progress insights
- premium expansion
- cloud sync / account support

## Author

Built by [Matheus Azevedo](https://github.com/azevdoDev).
