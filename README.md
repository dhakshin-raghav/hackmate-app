# College Innovation Hub & Hackathon Matchmaker

A comprehensive React Native mobile application designed to connect college students, facilitate team formations for hackathons/competitions, and discover technological opportunities. 

## 🚀 Features

- **Hackathons & Competitions**
  - Browse and discover upcoming hackathons and tech competitions.
  - Bookmark favorite events for quick access.
  - Detailed pages for event schedules, constraints, and resources.

- **College Hub & Team Building**
  - Dedicated college resource centers.
  - Create and browse **Teammate Requests** to effectively build project teams.
  - Find peers with matching skills for your next big idea.

- **Real-time Messaging**
  - Integrated direct messaging system to communicate with potential teammates.
  - Push notifications and in-app alerts for profile updates and messages.

- **User Profiles**
  - Customizable public profiles to showcase skills, previous projects, and availability.
  - Secure authentication flow (Login, Registration, Email Verification).

- **Modern UI & UX**
  - Fully responsive design built with Tailwind CSS via NativeWind.
  - Light and Dark Theme support via global state.
  - Smooth native animations and transitions.

## 🛠️ Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) (v0.83)
- **Language:** TypeScript
- **Navigation:** [React Navigation v7](https://reactnavigation.org/) (Bottom Tabs, Native Stack)
- **Styling:** [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS) & StyleSheet
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Icons:** Lucide React Native & React Native Vector Icons
- **Storage:** React Native Async Storage

## 📁 Project Structure

```text
src/
├── components/      # Reusable UI components (Buttons, Cards, Modals)
├── constants/       # App-wide constants and layout configurations
├── contexts/        # React Context providers (Auth, Theme)
├── data/            # Mock data for local testing
├── hooks/           # Custom React hooks
├── navigation/      # Navigators (TabNavigator, AppNavigator)
├── screens/         # Main application screens (Auth, Hackathons, Messages, etc.)
├── stores/          # Zustand state stores (appStore, authStore, themeStore)
└── types/           # TypeScript type definitions and interfaces
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)
- Ruby & CocoaPods (for iOS)
- Android Studio / Xcode for emulators and building

### Installation

1. Clone the repository and navigate into the directory:
```bash
git clone <repository-url>
cd ssss
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Install iOS CocoaPods (macOS only):
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### Running the App

Start the Metro Bundler:
```bash
npm start
# or
yarn start
```

Run on Android:
```bash
npm run android
# or
yarn android
```

Run on iOS:
```bash
npm run ios
# or
yarn ios
```

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
