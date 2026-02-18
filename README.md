# AI Crop Advisor 🌾🤖

AI Crop Advisor is a production-grade agricultural intelligence application designed to empower farmers with precision farming tools. It leverages the Google Gemini API to provide advanced vision-based diagnostics, real-time weather advisories with search grounding, and strategic farming insights.

## 🚀 Local Setup Guide

To run this project fully working on your local machine with all AI features enabled, follow these steps:

### 1. Prerequisites
- **Node.js**: Install the latest LTS version from [nodejs.org](https://nodejs.org/).
- **Gemini API Key**: Obtain a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 2. Installation
Clone the repository and install the dependencies:
```bash
git clone <your-repository-url>
cd ai-crop-advisor
npm install
```

### 3. Configuration
Create a `.env` file in the root directory and add your Gemini API key:
```bash
cp .env.example .env
# Open .env and replace 'your_gemini_api_key_here' with your actual key
```

### 4. Run the Project
Start the local development server:
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

---

## 🏗️ Project Architecture

```text
/
├── index.html           # Entry point
├── App.tsx              # Main routing and navigation layout
├── types.ts             # TypeScript data models
├── constants.tsx        # UI Icons and 12-language translations
├── services/
│   └── geminiService.ts # Unified AI logic (Vision, Search, Maps, Thinking)
└── pages/
    ├── Home.tsx         # Dashboard with pending alerts
    ├── Analysis.tsx     # Vision analysis UI
    ├── Weather.tsx      # Forecast & AI advisory
    ├── Market.tsx       # Live price tracker (45+ crops)
    ├── Calendar.tsx     # Task management
    ├── History.tsx      # Scans and task logs + JSON Export
    └── Settings.tsx     # Language selection hub
```

---

## 🛠️ How this project was created

This project was built using a **Zero-Cost, AI-First** methodology:
1.  **AI Engine**: Powered by `@google/genai` (Gemini API). We utilized `gemini-3-flash` for high-speed vision/search and `gemini-3-pro` for complex farming strategies (Thinking Mode).
2.  **Frontend**: Built with **React** and **Tailwind CSS**. The UI uses a mobile-first "Emerald/Slate" aesthetic to match the agricultural theme.
3.  **No-Backend Strategy**: All data is persisted locally via `localStorage`, ensuring user privacy and offline capability.
4.  **Localization**: Implemented a robust translation dictionary for 12 languages to ensure accessibility for diverse farming communities.

---

## 🔮 Recreation Master Prompt

You can recreate this entire project by providing the following prompt to a senior-level AI model (like Gemini 3 Pro):

> **MASTER PROMPT:**
> Act as a Senior Full-Stack AI Engineer. Build a production-ready React web app called "AI Crop Advisor" using Tailwind CSS and the `@google/genai` SDK. 
> 
> **CORE FEATURES:**
> - **Navigation**: Bottom nav with Home, Scan, Weather, History, Market.
> - **AI Service**: Implement Vision analysis (Crop diagnosis/NPK), Weather advisory (Google Search grounding), and Deep strategy (Gemini Thinking Mode).
> - **Localization**: Support 12 languages including Hindi, Tamil, and Nepali.
> - **Persistence**: Use `localStorage` for a Farming Calendar and a History log.
> - **Calendar Logic**: Tasks can only be deleted once marked as 'Completed'.
> - **History Hub**: Allow users to export all their farm data as a JSON file ("Save to Device").
> 
> **DESIGN SPEC:**
> Use a "Professional Agricultural" theme: `#059669` (Emerald 600) as the primary color. Use `rounded-3xl` for cards, `inter` font, and smooth CSS transitions. Ensure mobile responsiveness and high accessibility.

---

## 📄 License
Created for the farming community. Free for non-commercial use.