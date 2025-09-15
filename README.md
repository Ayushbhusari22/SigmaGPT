# SigmaGPT

SigmaGPT is a full-stack AI chatbot application built with the MERN stack (MongoDB, Express.js, React, Node.js) and powered by Google's Gemini AI.

## Features

- **Real-time Chat:** Engage in dynamic conversations with the Gemini AI.
- **User Authentication:** Secure user login and registration.
- **Chat History:** Save and retrieve past conversations.
- **Responsive Design:** Enjoy a seamless experience across various devices.

## Technologies Used

**Frontend:**

- React
- Vite
- React Markdown
- React Spinners
- rehype-highlight
- uuid

**Backend:**

- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini AI API
- CORS
- Dotenv

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)
- Google Cloud Project with Gemini API enabled

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/SigmaGPT.git
   cd SigmaGPT
   ```

2. **Backend Setup:**

   ```bash
   cd Backend
   npm install
   ```

   Create a `.env` file in the `Backend` directory and add the following:

   ```
   PORT=8080
   MONGODB_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_gemini_api_key
   ```

   Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string and `your_gemini_api_key` with your Google Gemini API key.

   Start the backend server:

   ```bash
   npm run dev
   ```

3. **Frontend Setup:**

   ```bash
   cd ../Frontend
   npm install
   ```

   Create a `.env` file in the `Frontend` directory and add the following:

   ```
   VITE_BACKEND_URL=http://localhost:8080/api
   ```

   Start the frontend development server:

   ```bash
   npm run dev
   