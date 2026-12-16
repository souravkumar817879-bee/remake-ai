# ReMake AI — Give Waste a Second Life

An AI-powered sustainability platform built for the **Adaptics – Open Innovation Hackathon by Makers Need More (MnM)**. Upload a photo of any unused everyday object to identify its material and condition, get three safe step-by-step upcycling builds, and receive responsible recycling guidance.

## Tech Stack
- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend:** Vercel Serverless Functions (`/api/analyze.ts`)
- **AI Engine:** Official `@google/genai` SDK (`gemini-2.5-flash` with Structured Outputs)

---

## 1. Local Installation Instructions

1. **Extract the ZIP archive and enter the project folder:**
   ```bash
   cd remake-ai
   npm install
   ```

2. **Install the Vercel CLI (recommended so `/api/analyze` runs locally alongside Vite):**
   ```bash
   npm install -g vercel
   ```

---

## 2. Gemini API Setup Instructions

1. Visit [Google AI Studio](https://aistudio.google.com/apikey) and sign in with your Google account.
2. Click **Create API Key** and copy the generated key.
3. Create a `.env.local` file in the root of your project (copied from `.env.example`):
   ```bash
   cp .env.example .env.local
   ```
4. Paste your key into `.env.local`:
   ```env
   GEMINI_API_KEY=AIzaSyYourActualKeyHere
   ```
5. **Run the full-stack app locally:**
   ```bash
   vercel dev
   ```
   *(Note: If you run `npm run dev` instead, only the frontend starts; the app will automatically notify you and provide a clearly labeled **Sample Demo Mode** button until `/api/analyze` is active.)*

---

## 3. GitHub Publishing Instructions

1. Initialize Git and commit your code (`.env.local` is ignored via `.gitignore`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ReMake AI hackathon MVP"
   ```
2. Create a new public or private repository on [GitHub](https://github.com/new) named `remake-ai`.
3. Push your local repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/remake-ai.git
   git push -u origin main
   ```

---

## 4. Vercel Deployment Instructions

1. Log in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your `remake-ai` GitHub repository.
3. Vercel will automatically detect **Vite** as the framework preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Expand **Environment Variables** and add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Your Google Gemini API key
5. Click **Deploy**. Within ~60 seconds, your live HTTPS URL will be ready with working camera uploads and serverless Gemini Vision analysis.
