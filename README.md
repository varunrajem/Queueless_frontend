# QueueLess - Frontend Client Application

QueueLess is a modern, responsive web application designed for students and administrators to manage college service queues in real-time. Built with **React, Vite, Tailwind CSS, and Framer Motion**.

## 🚀 Live Site Link
* **Production Frontend Deployment:** [Insert Live Frontend URL Here] (e.g., Vercel, Netlify, or Render)
* **Connected Live Backend API:** `https://queueless-backend-akrk.onrender.com/api`

---

## ✨ Features
* **Student Dashboard:** Join queues, view real-time queue position and estimated wait time, and generate personal queue QR codes.
* **Admin Dashboard:** Counter-specific dashboard for administrators (Accounts, Library, Exam Cell, Hostel) to serve the next student, mark task completions, or handle no-shows.
* **Responsive Modern UI:** Premium theme switching (Dark & Light Mode), responsive grids, skeleton loaders, and interactive components.
* **Micro-Animations:** Fluid transitions powered by Framer Motion.
* **Security & Authentication:** Secure token-based session management.

---

## 🛠️ Technology Stack
* **Build Tool & Bundler:** Vite
* **Frontend Library:** React (v19)
* **Styling:** Tailwind CSS (v3) & Autoprefixer
* **Routing:** React Router DOM (v7)
* **Icons:** React Icons
* **API Client:** Axios
* **Animations:** Framer Motion
* **Utilities:** QR Code React (for check-in QR generation)

---

## ⚙️ Prerequisites
Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (LTS version recommended)
* npm (comes bundled with Node.js)

---

## 🔧 Local Setup & Run

Follow these steps to get the client application running locally:

### 1. Install Dependencies
Open your terminal in the `frontend` directory and install the package dependencies:
```bash
npm install
```

### 2. Configure Environment Variables
Create a file named `.env` in the root of the `frontend` directory. 

* **To connect to your local backend server (running on port 5000):**
  ```env
  VITE_API_URL=http://localhost:5000/api
  ```

* **To connect directly to the live hosted backend service:**
  ```env
  VITE_API_URL=https://queueless-backend-akrk.onrender.com/api
  ```

### 3. Run the Development Server
Start the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Once started, the terminal will display a local address (usually `http://localhost:5173`). Open this URL in your browser to view the app.

---

## 📦 Building for Production

To compile and optimize the app for production deployment:

### 1. Build
```bash
npm run build
```
This generates a production-ready build in the `dist` directory.

### 2. Preview
You can preview the built files locally to verify they run correctly before deploying:
```bash
npm run preview
```
