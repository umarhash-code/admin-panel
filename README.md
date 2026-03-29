# Islamic Heritage Explorer — Admin Dashboard

Production-ready React + Firebase admin dashboard for managing Islamic historical places used by the Flutter app.

**🚀 [Deploy to Vercel](https://vercel.com/new/clone?repository-url=https://github.com/umarhash-code/admin-panel)**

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

## Local Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Add your Firebase credentials to .env
```

### Run Development Server
```bash
npm run dev
# Opens on http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output in dist/ folder

# Preview production build
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/umarhash-code/admin-panel)

**See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed instructions**

### Quick Vercel Setup
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import this repository
4. Add Firebase environment variables
5. Deploy automatically

## Environment Variables

Create `.env` file:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**⚠️ Never commit `.env` file to Git**

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend Framework | React 18 |
| Build Tool | Vite |
| Backend | Firebase |
| Authentication | Firebase Auth |
| Database | Firestore |
| Storage | Firebase Storage |
| Styling | CSS3 |
| Routing | React Router 6 |

## Contributing

1. Create feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## License

This project is part of Islamic Heritage Explorer - All rights reserved.

Only files related to place management are included.
