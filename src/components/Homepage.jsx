import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white text-black shadow-md">
        <h1 className="text-2xl font-bold">Student Performance Analytics</h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Analyze. Track. Improve.
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mb-8">
          A smart web application that analyzes student performance data,
          generates insightful reports, and helps educators and students
          enhance academic outcomes effectively.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition"
        >
          Get Started
        </button>
      </div>

      {/* Features Section */}
      <div className="bg-white text-black py-16 px-10">
        <h3 className="text-3xl font-bold text-center mb-12">
          System Features
        </h3>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          
          {/* Admin */}
          <div className="p-6 shadow-lg rounded-xl border hover:shadow-2xl transition">
            <h4 className="text-xl font-semibold mb-4 text-blue-600">
              👨‍🏫 Admin (Teacher)
            </h4>
            <ul className="space-y-2">
              <li>• Input and manage student performance data</li>
              <li>• Analyze academic progress</li>
              <li>• Generate detailed performance reports</li>
              <li>• Provide improvement recommendations</li>
            </ul>
          </div>

          {/* Student */}
          <div className="p-6 shadow-lg rounded-xl border hover:shadow-2xl transition">
            <h4 className="text-xl font-semibold mb-4 text-green-600">
              🎓 Student
            </h4>
            <ul className="space-y-2">
              <li>• View personal performance reports</li>
              <li>• Track academic progress over time</li>
              <li>• Identify weak subjects</li>
              <li>• Receive actionable suggestions</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 bg-indigo-700">
        <p>© 2026 Student Performance Analytics System | FSAD-PS29</p>
      </footer>
    </div>
  );
};

export default HomePage;