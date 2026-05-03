# Smart Complaint System — Deployment Guide

## 🚀 Quick Deploy to Render (Recommended)

Render offers a free tier with PostgreSQL and MongoDB add-ons.

### Step 1: Create MongoDB Database

#### Option A: MongoDB Atlas (if M0 available)
1. Go to https://cloud.mongodb.com
2. Create Cluster → Free tier (M0) if available
3. Connect → Get connection string

#### Option B: Railway MongoDB (Free credits)
1. Go to https://railway.app
2. New Project → Add Plugin → MongoDB
3. Click MongoDB → Settings → Copy Connection URL

### Step 2: Deploy Backend to Render

1. Sign up at https://render.com
2. Click **New +** → **Web Service**
3. Connect your GitHub repo: `Dharshini588/smart-complaint-system`
4. Configure:
   - **Name:** `smart-complaint-backend`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
5. **Environment Variables** (click "Advanced" → "Add Environment Variable"):

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `MONGO_URI` | *(your MongoDB connection string from Step 1)* |
| `JWT_SECRET` | *(generate a random 32+ char secret — use https://randomkeygen.com)* |

6. Click **Create Web Service**
7. Wait for deployment — you'll get a URL like `https://smart-complaint-backend.onrender.com`

### Step 3: Build & Deploy Frontend to Vercel (or Render)

#### Option A: Vercel (Easiest for frontend)

1. Go to https://vercel.com/new
2. Import from GitHub → `Dharshini588/smart-complaint-system`
3. Configure:
   - **Root Directory:** `client`
   - **Framework Preset:** React
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
4. **Environment Variables:**
   ```
   REACT_APP_API_URL = https://smart-complaint-backend.onrender.com/api
   ```
5. Click **Deploy**

#### Option B: Render (Single service hosting both)

Skip this if using Vercel.

### Step 4: Test Your Live App

1. Frontend URL: `https://smart-complaint-system.vercel.app` (or your Vercel URL)
2. Backend URL: `https://smart-complaint-backend.onrender.com`

**First time setup:**
- Go to your frontend → Register a student account
- OR use admin: `admin@system.com` / `Admin@123`

---

## 🛠️ Local Development

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Setup
```bash
# Clone repo
git clone https://github.com/Dharshini588/smart-complaint-system.git
cd smart-complaint-system

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../client
npm install

# Set up environment
cp ../.env.example ../.env
# Edit .env with your MONGO_URI and JWT_SECRET

# Run both servers (in separate terminals)
# Terminal 1 - Backend:
cd backend && npm run dev

# Terminal 2 - Frontend:
cd client && npm start
```

Access: http://localhost:3000

---

## 📁 Project Structure

```
smart-complaint-system/
├── backend/
│   ├── controllers/     # API logic
│   ├── middleware/      # auth, file upload
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── uploads/         # File storage
│   ├── server.js        # Express entry point
│   └── package.json
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Navbar
│   │   ├── pages/       # React pages
│   │   ├── api/         # Axios config
│   │   └── App.js
│   └── package.json
├── .gitignore
├── README.md
└── .env.example
```

---

## 🔐 Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret for signing JWTs (min 32 chars) |
| `NODE_ENV` | No | `production` or `development` |
| `PORT` | No | Server port (default: 5000) |

---

## 🐛 Troubleshooting

### Backend not starting
- Check MONGO_URI is correct and accessible from Render
- Ensure MongoDB IP whitelist includes Render's IPs (or set to 0.0.0.0/0)

### Frontend can't connect to backend
- Verify `REACT_APP_API_URL` matches your backend URL exactly
- CORS is enabled — should work if URLs are correct

### File uploads not working
- `backend/uploads/` folder must be writable
- On Render, files are persisted temporarily; consider S3 for production

---

## 📝 Notes

- **Admin credentials:** `admin@system.com` / `Admin@123` (created by `npm run create-admin`)
- **Smart detection:** Keywords in description auto-suggest category
- **File uploads:** Max 5MB, images + documents supported

---

## 🤝 Contributing

Pull requests welcome. For major changes, please open an issue first.

---

## 📄 License

ISC
