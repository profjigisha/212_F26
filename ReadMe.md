# Lab 12: Deploying a Full-Stack MERN Application Using Render

## Lab Overview

In this lab, students will deploy a full-stack MERN (MongoDB, Express, React, Node.js) application to cloud services using:

| Component | Service |
|------------|----------|
| Source Control | GitHub |
| Frontend Hosting | Render Web Service |
| Backend Hosting | Render Web Service |
| Database | MongoDB Atlas |

At the end of this lab, students will have:

```text
React Frontend
      ↓
Node/Express API
      ↓
MongoDB Atlas Database
```

hosted entirely in the cloud and accessible through the Internet.

---

# Learning Objectives

By the end of this lab, students will be able to:

- Deploy a Node.js Express backend to Render
- Deploy a React frontend to Render
- Configure MongoDB Atlas for production use
- Configure environment variables
- Connect frontend and backend services
- Configure CORS for cross-origin requests
- Test a production deployment
- Troubleshoot common deployment issues

---

# System Architecture

```text
               GitHub
                  │
                  ▼
      ┌─────────────────────┐
      │      Render         │
      │                     │
      │ React Frontend      │
      │ (Static Site)       │
      └─────────┬───────────┘
                │
                │ HTTP Requests
                ▼
      ┌─────────────────────┐
      │    Render API       │
      │  Node + Express     │
      └─────────┬───────────┘
                │
                ▼
      ┌─────────────────────┐
      │ MongoDB Atlas       │
      └─────────────────────┘
```
---

# Prepare the backend for deployment

Before deploying, ensure the backend is set up for render production environment.

## Use HTTPS only for local host

Render manages HTTPS for production apps automatically, so HTTPS is required only for localhost testing.
Modify the server.js for server start as follows

```javascript
    if (process.env.NODE_ENV === "production") {

      // app.listen(PORT, () => {
      //   console.log(`Server is running on http://localhost:${PORT}`);
      //   console.log("Press Ctrl+C to stop");
      // });

      app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on ${PORT}`);
        console.log("Press Ctrl+C to stop");
      });

    } else {
      const sslOptions = {
        key: fs.readFileSync(path.join(process.cwd(), "certs", "server.key")),
        cert: fs.readFileSync(path.join(process.cwd(), "certs", "server.cert")),
      };

      https.createServer(sslOptions, app).listen(PORT, () => {
        console.log(`HTTPS Server running on https://localhost:${PORT}`);
        console.log("Press Ctrl+C to stop");
      });
    }
```

---

# Part 1: Verify the Application Locally

Before deploying, ensure the application runs correctly.

## Backend Verification

Open a terminal and navigate to the server folder.

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npx nodemon ./src/server.js
```

Verify:

```text
✓ Server starts successfully
✓ Database connection succeeds
✓ API endpoints respond correctly
✓ No runtime errors appear
```

Example API URL:

```text
https://localhost:9000/employees
```

---

## Frontend Verification

Open a second terminal.

Navigate to the React application.

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm run dev
```

Verify:

```text
✓ React loads successfully
✓ Forms work correctly
✓ API requests succeed
✓ CRUD operations function properly
```

---

# Part 2: Create a MongoDB Atlas Database

## SKIP THIS PART IF YOU HAVE ALREADY CONFIGURED MONGO_DB CONNECTION FOR YOUR PROJECT

## Create Atlas Account

Navigate to:

```text
https://www.mongodb.com/atlas
```

Create a free account.

---

## Create a Cluster

Create a cluster using:

```text
M0 Free Tier
```

Select:

```text
Cloud Provider: AWS
Region: Closest Available Region
```

Click:

```text
Create Deployment
```

---

## Create a Database User

Navigate to:

```text
Security → Database Access
```

Create a user:

```text
Username: appuser

Password:
Choose a secure password
```

Record this information.

---

## Allow Network Access

Navigate to:

```text
Security → Network Access
```

Add:

```text
0.0.0.0/0
```

Purpose:

```text
Allow requests from Render servers
```

---

## Obtain Connection String

Navigate to:

```text
Connect → Drivers
```

Example:

```text
mongodb+srv://appuser:<password>@cluster0.mongodb.net/taskmanager
```

Replace:

```text
<password>
```

with your database password.

---

# Part 3: Configure Backend Environment Variables

## SKIP THIS PART IF YOU HAVE ALREADY CONFIGURED .ENV FOR YOUR PROJECT

Create a file named:

```text
.env
```

inside the server folder.

Example:

```env
PORT=5000

MONGO_URI=mongodb+srv://appuser:password@cluster0.mongodb.net/taskmanager

JWT_SECRET=mySuperSecretKey
```

---

## Load Environment Variables

Install dotenv.

```bash
npm install dotenv
```

Server configuration:

```javascript
require("dotenv").config();
```

Example:

```javascript
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI);
```

---

# Part 4: Push Project to GitHub

Open a terminal at the project root.

Initialize Git if necessary.

```bash
git init
```

### Protect Sensitive Information with `.gitignore`

> ⚠️ Configure `.gitignore` **before** running `git add .` to prevent uploading secrets to GitHub.

Create a `.gitignore` file in the project root:

```gitignore
# Environment variables
.env
.env.local
.env.production
.env.development

# SSL certificates
certs/
*.key
*.cert
*.pem

# Dependencies
node_modules/

# Build output
dist/
build/

# System files
.DS_Store
Thumbs.db
```

#### Verify Ignored Files

Run:

```bash
git status
```

The following should **not** appear in the list of files to commit:

```text
.env
node_modules/
dist/
build/
server.key
server.cert
```

#### If a Secret Was Already Committed

Remove it from Git tracking:

```bash
git rm --cached backend/.env
git rm --cached backend/certs/server.key
git rm --cached backend/certs/server.cert
```

✅ Never store MongoDB connection strings, JWT secrets, API keys, passwords, or SSL certificates in GitHub. Use local `.env` files during development and Render Environment Variables in production.


Add files.

```bash
git add .
```

Commit.

```bash
git commit -m "Ready for deployment"
git branch -M main
```

Create GitHub repository and push.

```bash
git remote add origin <repository-url>

git push -u origin main
```

Verify:

```text
✓ Repository visible on GitHub
✓ Client folder uploaded
✓ Server folder uploaded
```

---

# Part 5: Deploy the Backend to Render

## Create Account

Navigate to:

```text
https://render.com
```

Login using GitHub.

---

## Create Web Service

Select:

```text
New +
→ Web Service
```

Choose your repository from GitHub.

## Configure Build Settings

If the backend is in a separate server folder:

Root Directory:

```text
backend
```

Build Command:

```bash
npm install
```

Start Command:

```bash
npx nodemon ./src/server.js
```

---

## Configure Compute (Payment) Plan

Select:

```text
$0 / month - Free plan
```

---

## Configure Environment Variables

Navigate to:

```text
Environment
```

Add:

```env
PORT=9000

MONGO_URI=your atlas connection string

JWT_SECRET=your secret key

JWT_EXPIRE=your expiry duration
```

---

## Deploy

Click:

```text
Deploy Web Service
```

Wait several minutes.
You should be provided with generated backedn URL.

Example:

```text
Backend Available at your primary URL https://two12-f26.onrender.com
```

---

# Part 6: Test the Backend

Open:

```text
https://two12-f26.onrender.com
```

Expected:

```JSON
{
"success": true,
"message": "Employee API is running"
}
```

---

# Part 7: Configure Frontend for Production

Frontend must use the deployed API.

## Create Frontend Environment File If Not Already Done So

.env file:

```text
frontend/.env.local
```

Add or Modify:

```env
NEXT_PUBLIC_API_URL=https://two12-f26.onrender.com
```

---

## Verify Service Imports

Ensure all service imports resolve correctly before deployment.

Example:

```javascript
import { employeeService } from "@/app/services/employeeService";

---

## Commit Changes

```bash
git add .
git commit -m "Configure frontend with production API"
git push origin main
```

---

# Part 8: Configure CORS on the Backend

Install CORS.

```bash
npm install cors
```

Backend configuration:

```javascript
const cors = require("cors");

app.use(
  cors({
    origin: [
      "https://taskmanager-client.onrender.com"
    ]
  })
);
```

Commit and push.

```bash
git add .
git commit -m "Configure CORS"
git push
```

Render automatically redeploys.

---

# Part 9: Deploy React Frontend to Render

Navigate to Render dashboard.

Select:

```text
New +
→ Static Site
```

Choose repository.

---

## Configure Build Settings

If React is inside client folder:

Root Directory:

```text
client
```

Build Command:

```bash
npm install && npm run build
```

For Vite:

Publish Directory:

```text
dist
```

For Create React App:

```text
build
```

---

## Configure Environment Variables

For Vite applications:

```env
VITE_API_URL=https://taskmanager-api.onrender.com/api
```

Add through:

```text
Environment Variables
```

on Render.

---

## Deploy

Click:

```text
Create Static Site
```

Example frontend URL:

```text
https://taskmanager-client.onrender.com
```

---

# Part 10: Verify the Complete Application

Open frontend URL.

```text
https://taskmanager-client.onrender.com
```

Test:

```text
✓ Application loads

✓ Data retrieved from MongoDB

✓ Add operation works

✓ Edit operation works

✓ Delete operation works

✓ Search/filter works

✓ User login works

✓ Registration works

✓ No console errors
```

---

# Common Deployment Problems

## Problem 1: CORS Error

Browser Console:

```text
Access to fetch has been blocked by CORS policy
```

Solution:

```javascript
app.use(
  cors({
    origin: [
      "https://taskmanager-client.onrender.com"
    ]
  })
);
```

---

## Problem 2: MongoDB Connection Failure

Error:

```text
MongoServerSelectionError
```

Check:

```text
✓ Atlas Network Access
✓ Database credentials
✓ Environment variables
✓ Connection string
```

---

## Problem 3: Environment Variables Undefined

Verify:

```javascript
console.log(process.env.MONGO_URI);
```

Render Dashboard:

```text
Environment → Variables
```

must contain the correct values.

---

## Problem 4: React Cannot Reach API

Verify:

```env
VITE_API_URL
```

matches:

```text
https://taskmanager-api.onrender.com/api
```

---

## Problem 5: Build Fails

Delete local dependencies:

```bash
rm -rf node_modules
```

Reinstall:

```bash
npm install
```

Commit:

```bash
git add .
git commit -m "Fix dependencies"
git push
```

---

# Submission Requirements

Submit:

1. GitHub Repository URL
2. Render Frontend URL
3. Render Backend URL
4. Screenshot of MongoDB Atlas Cluster
5. Screenshot of Render Backend Service
6. Screenshot of Render Static Site
7. Demonstration of CRUD functionality

---

# Conclusion

In this lab, you deployed a complete MERN application using free cloud services. The frontend was hosted as a Render Static Site, the backend was deployed as a Render Web Service, and MongoDB Atlas provided cloud database storage. You configured production environment variables, implemented CORS, connected all services, and validated a fully functional cloud-hosted application.