# Firebase Authentication Project

## Project Overview

This is a React-based authentication application integrated with Firebase Authentication. The application allows users to register and log in using Email and Password, Google, and GitHub authentication.

## Student Information

- **Student Name:** SUMIT BARUA
- **Student ID:** C243065
- **Course Name:** Tools and Technologies for Internet Programming
- **Project Title:** Firebase Authentication

## Features

- User Registration with Email and Password
- Login with Email and Password
- Google Authentication
- GitHub Authentication
- Authentication State Management
- User Session Persistence
- Logout Functionality
- React Context API Integration

## Technologies Used

- React.js
- JavaScript
- Firebase Authentication
- React Router DOM
- React Context API
- React Icons
- CSS

## Authentication Methods

### 1. Email and Password
Users can create an account and log in using their email address and password.

### 2. Google Authentication
Users can authenticate using their Google accounts.

### 3. GitHub Authentication
Users can authenticate using their GitHub accounts through Firebase OAuth integration.

## Project Structure

```text
firebase-auth-basic/
│
├── public/
├── src/
│   ├── components/
│   ├── firebase/
│   │   └── firebase.config.js
│   ├── providers/
│   │   └── AuthProvider.jsx
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project

```bash
cd firebase-auth-basic
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Firebase

Create a Firebase project and register a Web App.

Enable these authentication providers in Firebase Console:

- Email/Password
- Google
- GitHub

Add your Firebase configuration to:

`src/firebase/firebase.config.js`

### Step 5: Run the Application

```bash
npm run dev
```

Open the local development URL provided by Vite.

## Learning Outcomes

Through this project, I learned how to integrate Firebase Authentication with React, implement multiple authentication providers, manage authentication states using Context API, and handle user login and logout functionality.

## Repository

GitHub Repository: YOUR_GITHUB_REPOSITORY_URL
