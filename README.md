# Smart Lecturer Dashboard

Transform any lecture into an interactive learning experience using AI. The **Smart Lecturer Dashboard** is a modern Next.js application that processes video lectures to generate structured blueprints, interactive flashcards, knowledge maps, and provides an AI Professor for Q&A.

![Smart Lecturer Dashboard](./public/screenshot.png) 
<!-- Note: If you have a screenshot, place it in public/screenshot.png. Otherwise this link might be broken, but it's a standard placeholder. -->

## 🚀 Features

- **Video Analysis**: Automatically breaks down YouTube lectures into structured chapters with timestamps.
- **Interactive Study Tools**:
  - **Flashcards**: Quizlet-style flashcards generated from the lecture content to aid memory retention.
  - **Knowledge Maps**: Visual representations of the lecture's key concepts and their relationships.
- **AI Professor Chat**: A context-aware chatbot that answers questions based specifically on the lecture content, citing sources within the video.
- **Lecture Navigator**: Easy navigation through different sections and topics of the video.
- **Responsive Design**: precise layout control with resizable panels and mobile-friendly views.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: 
  - [Radix UI](https://www.radix-ui.com/) (Primitives)
  - [Lucide React](https://lucide.dev/) (Icons)
  - [Framer Motion](https://www.framer.com/motion/) (Animations)
- **AI Integration**: [Google Generative AI (Gemini)](https://ai.google.dev/)
- **State Management**: React Hooks & Context
- **Video Player**: `react-player`

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/smart-lecturer-dashboard.git
   cd smart-lecturer-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory (copy from `.env.example` if available) and add your API keys:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   # Add other necessary env vars
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## 📂 Project Structure

- `/app`: Next.js App Router pages and layouts.
- `/components`: Reusable UI components (Dashboard, Chat, Navigator, etc.).
- `/lib`: Utility functions, schemas, and mock data.
- `/hooks`: Custom React hooks (e.g., `use-mobile`).
- `/public`: Static assets.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
