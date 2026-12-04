# AdaptIQ – AI-Powered Adaptive Workspace

AdaptIQ is an AI-powered web application that dynamically reorganizes a business dashboard based on the user's intent. Instead of navigating through multiple sections manually, users can simply enter a natural-language command, and AdaptIQ adapts the workspace to display the most relevant information.


##  How to Run Locally

Follow these steps to run AdaptIQ on your computer.

### Prerequisites
- Node.js
- npm
- Git
- Gemini API key

### Step 1: Clone the Repository

```bash
git clone https://github.com/MandaSasank/AdaptIQ.git
```

### Step 2: Navigate to the Project Folder

```bash
cd AdaptIQ
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory and add:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your own Gemini API key.

### Step 5: Start the Backend Server

Open a terminal and run:

```bash
npm run server
```

The backend server runs on:

```text
http://localhost:5000
```

### Step 6: Start the Frontend

Open another terminal in the project folder and run:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

The AdaptIQ dashboard is now ready to use.

## 1. Introduction

AdaptIQ provides an adaptive workspace that changes its dashboard layout according to user requirements. It uses Generative AI to understand natural-language commands and identify the most relevant workspace.

## 2. Problem Statement

Traditional web dashboards often use static layouts that remain unchanged regardless of the user's task or priorities.

Users must manually navigate through different sections to find relevant information. This can increase interaction time and reduce productivity.

AdaptIQ addresses this problem by reorganizing dashboard components based on user intent, task priority and workflow requirements.

## 3. Proposed Solution

AdaptIQ uses Gemini AI to interpret user commands and select the appropriate dashboard workspace.

The application provides:
- Natural-language command input.
- AI-based intent detection.
- Task-specific dashboard layouts.
- Component prioritization.
- Navigation between business workspaces.
- User feedback and layout personalization.

## 4. Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js

**AI Integration**
- Google Gemini API

**Development Tools**
- Visual Studio Code
- Git
- GitHub

## 5. Key Features

- **Business Overview:** Displays important business metrics.
- **Transaction Investigation:** Helps investigate failed transactions and possible causes.
- **Revenue Analytics:** Displays revenue trends and product performance.
- **Customer Analytics:** Displays customer segments and engagement information.
- **Adaptive Workspace:** Reorganizes dashboard sections based on user commands.
- **Personalization:** Includes layout preferences and user feedback.
- **Activity History:** Tracks previous workspace interactions.

## 6. System Architecture

1. User enters a natural-language command.
2. React frontend sends the command to the Express backend.
3. Backend communicates with the Gemini API.
4. Gemini interprets the user's intent and returns a structured response.
5. Backend sends the response to the frontend.
6. React updates the dashboard to display the relevant workspace.

## 7. AI Model and Integration

- **Model Provider:** Google
- **AI Model:** Gemini 3.5 Flash Lite
- **Purpose:** Natural-language intent interpretation and workspace selection.
- **Integration:** Gemini API through the Node.js backend.

The application uses predefined dashboard components and adapts their arrangement based on the AI response.

## 8. Project Structure

```text
AdaptIQ/
├── public/
├── server/
│   └── index.js
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── vite.config.js
```

## 9. Future Enhancements

- Integration with real-time business databases.
- User authentication and role-based access.
- More advanced personalization.
- Additional business analytics and dashboard modules.
- Improved performance and scalability.

## 10. Developed By

**Name:** Manda Sasank  
**Project Title:** AdaptIQ – AI-Powered Adaptive Workspace  
**Hackathon:** SpectoV National Hackathon 2026  
**Track:** Web Development  
**Project ID:** SNH-WD-02

---

*AdaptIQ – Your workspace, your way.*
