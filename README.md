# Firebase Authentication with React

A React application demonstrating Firebase Authentication with email/password, Google, and GitHub sign-in.

## Student Information

| Field | Details |
|---|---|
| Name | Sumit Barua |
| Student ID | C243065 |
| Course | Tools and Technologies for Internet Programming |
| Project | Firebase Authentication |

## Features

- Register and sign in with email and password
- Sign in with Google
- Sign in with GitHub
- Persist authentication state
- Protect application routes
- Sign out
- Manage authentication state with React Context

## Tech Stack

- React
- JavaScript
- Firebase Authentication
- React Router
- React Context API
- Vite
- CSS

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Sumit45-star/firebase-auth-basic.git
cd firebase-auth-basic
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a Firebase project and register a Web App. In Firebase Console, enable:

- Email/Password
- Google
- GitHub

Update the Firebase web app configuration in:

`src/firebase/firebase.config.js`

For OAuth providers, also configure the required provider credentials and authorized domains in Firebase Console. Never commit service-account private keys or other server-side secrets.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### 5. Build for production

```bash
npm run build
```

## Project Structure

```text
firebase-auth-basic/
├── public/
├── src/
│   ├── components/
│   ├── firebase/
│   │   └── firebase.config.js
│   ├── providers/
│   │   └── AuthProvider.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Learning Outcomes

This project provided practical experience with Firebase Authentication, OAuth sign-in providers, React Context, route protection, and user session management.

## Repository

[View the source code on GitHub](https://github.com/Sumit45-star/firebase-auth-basic)
