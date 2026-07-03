import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-6">
      <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg w-full">

        <h1 className="text-8xl font-extrabold text-indigo-600">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4 text-gray-800">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4">
          Oops! The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-indigo-600 text-white px-8 py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
};

export default NotFound;