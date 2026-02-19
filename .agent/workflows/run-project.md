# Workflow: Mahama Healthcare Chatbot

Follow these steps to run and test your project locally.

## 1. Start the Backend
// turbo
1. Open a terminal and run:
   ```bash
   cd backend
   node index.js
   ```
   *The server will run on [http://localhost:5000](http://localhost:5000)*

## 2. Start the Frontend
// turbo
1. Open a second terminal and run:
   ```bash
   cd frontend
   npm run dev
   ```
   *The app will be available at [http://localhost:5173](http://localhost:5173)*

## 3. Test the Chatbot
1. Open your browser to the frontend URL.
2. Type a health concern like "How do I prevent flu?" and press Enter.
3. The AI should respond as "Mahama Healthcare".

## 4. Test SMS Integration
// turbo
1. Click the **"Send SMS"** button in the chat interface.
2. Enter the phone number: `+250736223222`.
3. Confirm if the SMS is received (ensure your PINDO_TOKEN is active in `backend/.env`).

---

### Troubleshooting
- **AI Error**: Check if your `HF_TOKEN` is valid and the backend is running.
- **SMS Error**: Check if your `PINDO_TOKEN` has enough credit and is properly formatted.
