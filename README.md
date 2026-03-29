# Islamic Heritage Explorer — Admin Dashboard

Production-ready React + Firebase admin dashboard for managing Islamic historical places used by the Flutter app.

## Features

- Admin login with Firebase Authentication (email + password)
- Email allowlist guard using `VITE_ADMIN_EMAILS`
- Dashboard metrics:
  - Total places count
  - Total cities count
  - Recent places added
- Places management table with columns:
  - Name, City, Country, Category, Image, Actions
- Add place form
- Edit place form
- Delete place with confirmation dialog
- Image upload to Firebase Storage with image URL saved in Firestore
- Responsive sidebar + header + cards + table layout
- Loading states and error handling

## Firestore Structure

Collection: `places`

Fields used:

- `name`
- `city`
- `country`
- `category`
- `description`
- `imageUrl`
- `latitude`
- `longitude`
- `createdAt`

Compatibility field also written:

- `imageUrls` (array with one image URL)

## How It Works

Admin opens dashboard  
↓  
Admin logs in  
↓  
Admin adds / edits / deletes places  
↓  
Data saves to Firebase Firestore  
↓  
Flutter mobile app automatically reads updated data  
↓  
Users see new places without updating the app

## Setup

1. Go to `admin-dashboard`
2. Install dependencies:

```bash
npm install
```

3. Create `.env` from `.env.example` and fill values:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_ADMIN_EMAILS=admin1@example.com,admin2@example.com
```

4. Run locally:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Clean Structure

```text
admin-dashboard/
  src/
    components/
      Header.jsx
      Layout.jsx
      PlaceForm.jsx
      ProtectedRoute.jsx
      Sidebar.jsx
    context/
      AuthContext.jsx
    firebase/
      firebaseConfig.js
      placesService.js
    pages/
      AddPlacePage.jsx
      DashboardPage.jsx
      EditPlacePage.jsx
      LoginPage.jsx
      PlacesPage.jsx
    App.jsx
    main.jsx
    styles.css
```

Only files related to place management are included.
