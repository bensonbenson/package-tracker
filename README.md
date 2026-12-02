# Package Tracker

A simple tool to keep track of multiple packages from various carriers all in one place and saved to Firestore.

Currently supports the following carriers:

```
USPS
UPS
Fedex
Amazon (only supports Order-ID values)
DHL
LaserShip
```

## WIP

This is a WIP project, so while it's perfectly usable there might be weird bugs and issues.

## How to get started

Requires Node.js `20.19+` or `22.12+` (Vite 8) and Firebase (Firestore + Authentication) [set up in GCP/Firebase](https://firebase.google.com/docs/firestore/quickstart#create).

1. In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and create one shared user (e.g. `shared@package-tracker.local`) with a strong password. Copy its **User UID**.
2. Lock down **Firestore Database → Rules** to only that user's UID:
   ```js
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /packages/{docId} {
         allow read, write: if request.auth != null
           && request.auth.uid == '<YOUR_SHARED_USER_UID>';
       }
     }
   }
   ```
3. Copy `.env.example` to `.env.local` and fill in your Firebase web app config and `VITE_AUTH_EMAIL`.

Then run:

```bash
npm install
npm start
```

## To-do

- [x] Add package section
- [x] Package list/history
- [x] Flesh out UI/CSS better
- [x] Figure out how to make responsive on mobile
- [ ] Display error/retry button if fail to fetch data
- [ ] Automagically detect carrier
- [ ] Automagically detect delivered status, requires deeper connection to carrier
- [x] Attach firestore
- [x] Configure firestore
- [x] Push data to firestore
- [x] Pull data from firestore
- [ ] Lazy load large amount of packages
- [ ] Select all for delivered
- [ ] Testing

## Preview (old gif)

![alt text](./src/assets/preview.gif)
