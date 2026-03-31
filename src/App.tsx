import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Deshi Messenger
        </h1>
        <p className="text-lg text-gray-600">
          A real-time messaging application with user authentication, conversation history, and user search.
        </p>
      </div>
      <Analytics />
    </div>
  );
}
