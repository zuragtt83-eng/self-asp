"use client";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  password: string;
}

interface Errors {
  [key: string]: string;
}

export default function UserLogin() {
  const [login, setLogin] = useState<boolean>(true);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!login && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-tr from-gray-100 to-gray-200 flex items-center justify-center p-4 overflow-hidden">
      <div className="relative w-full max-w-6xl h-[700px]">
        <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl overflow-hidden flex">
          {/* Animated Side Background */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 transition-transform duration-1000 ease-in-out ${
              login ? "translate-x-0" : "translate-x-1/2"
            }`}
          ></div>

          {/* Sign In */}
          <div
            className={`absolute inset-0 flex transition-all duration-700 ease-in-out ${
              login
                ? "translate-x-0 opacity-100"
                : "-translate-x-1/4 opacity-0 pointer-events-none"
            }`}
          >
            {/* Left - Welcome */}
            <div className="w-1/2 flex items-center justify-center p-12 relative z-10">
              <div className="text-center max-w-sm">
                <h1 className="text-4xl font-bold text-white mb-4">
                  Welcome Back
                </h1>
                <p className="text-gray-200 text-base mb-8 leading-relaxed">
                  Sign in to continue to your account
                </p>
                <button
                  onClick={() => setLogin(false)}
                  className="px-8 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/20 hover:border-white/50 transition duration-300"
                >
                  Create Account
                </button>
              </div>
            </div>

            {/* Right - Sign In Form */}
            <div className="w-1/2 flex items-center justify-center p-8 bg-white">
              <div className="w-full max-w-sm">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Sign In
                </h2>

                {/* Social Login Buttons */}
                <div className="space-y-3 mb-6">
                  <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M5.26620003,9.76452941 C6.19878754,6.93863203 8.85444915,4.90909091 12,4.90909091 C13.6909091,4.90909091 15.2181818,5.50909091 16.4181818,6.49090909 L19.9090909,3 C17.7818182,1.14545455 15.0545455,0 12,0 C7.27272727,0 3.28636364,2.6969697 1.24545455,6.65454545 L5.26620003,9.76452941 Z"
                      />
                      <path
                        fill="#34A853"
                        d="M16.0407269,18.0125889 C14.9509167,18.7163016 13.5660892,19.0909091 12,19.0909091 C8.86648613,19.0909091 6.21911939,17.076871 5.27698177,14.2678769 L1.23746264,17.3349879 C3.19665529,21.2936293 7.26174497,24 12,24 C14.9328362,24 17.7353462,22.9447793 19.834192,20.9597001 L16.0407269,18.0125889 Z"
                      />
                      <path
                        fill="#4A90E2"
                        d="M19.834192,20.9597001 C22.0291676,18.9536617 23.4545455,15.903197 23.4545455,12.2727273 C23.4545455,11.4545455 23.3636364,10.6909091 23.1818182,9.90909091 L12,9.90909091 L12,14.4545455 L18.4909091,14.4545455 C18.1818182,15.9545455 17.4545455,17.2272727 16.0407269,18.0125889 L19.834192,20.9597001 Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.27698177,14.2678769 C5.03832634,13.556323 4.90909091,12.7937589 4.90909091,12 C4.90909091,11.2182781 5.03443647,10.4668121 5.26620003,9.76452941 L1.23746264,6.65040676 C0.43925737,8.26472045 0,10.0753806 0,12 C0,13.9195484 0.444780743,15.7301816 1.23746264,17.3349879 L5.27698177,14.2678769 Z"
                      />
                    </svg>
                    Continue with Google
                  </button>

                  <button className="w-full flex items-center justify-center px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors duration-200">
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Continue with Facebook
                  </button>

                  <button className="w-full flex items-center justify-center px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200">
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Continue with GitHub
                  </button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder=" "
                      className={`peer w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-gray-300 focus:ring-indigo-600/20 focus:border-indigo-500"
                      }`}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        formData.email
                          ? "-top-2 text-xs bg-gray-50 px-1 text-indigo-600"
                          : "top-3 text-gray-500"
                      } ${
                        errors.email
                          ? "-top-2 text-xs bg-gray-50 px-1 text-red-500"
                          : "peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-gray-50 peer-focus:px-1 peer-focus:text-indigo-600"
                      }`}
                    >
                      {errors.email ? errors.email : "Email"}
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      placeholder=" "
                      className={`peer w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                        errors.password
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-gray-300 focus:ring-indigo-600/20 focus:border-indigo-500"
                      }`}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        formData.password
                          ? "-top-2 text-xs bg-gray-50 px-1 text-indigo-600"
                          : "top-3 text-gray-500"
                      } ${
                        errors.password
                          ? "-top-2 text-xs bg-gray-50 px-1 text-red-500"
                          : "peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-gray-50 peer-focus:px-1 peer-focus:text-indigo-600"
                      }`}
                    >
                      {errors.password ? errors.password : "Password"}
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition duration-300"
                  >
                    Sign In
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Sign Up */}
          <div
            className={`absolute inset-0 flex transition-all duration-700 ease-in-out ${
              !login
                ? "translate-x-0 opacity-100"
                : "translate-x-1/4 opacity-0 pointer-events-none"
            }`}
          >
            {/* Left - Sign Up Form */}
            <div className="w-1/2 flex items-center justify-center p-8 bg-white">
              <div className="w-full max-w-sm">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Create Account
                </h2>

                {/* Social Login Buttons */}
                <div className="space-y-3 mb-6">
                  <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M5.26620003,9.76452941 C6.19878754,6.93863203 8.85444915,4.90909091 12,4.90909091 C13.6909091,4.90909091 15.2181818,5.50909091 16.4181818,6.49090909 L19.9090909,3 C17.7818182,1.14545455 15.0545455,0 12,0 C7.27272727,0 3.28636364,2.6969697 1.24545455,6.65454545 L5.26620003,9.76452941 Z"
                      />
                      <path
                        fill="#34A853"
                        d="M16.0407269,18.0125889 C14.9509167,18.7163016 13.5660892,19.0909091 12,19.0909091 C8.86648613,19.0909091 6.21911939,17.076871 5.27698177,14.2678769 L1.23746264,17.3349879 C3.19665529,21.2936293 7.26174497,24 12,24 C14.9328362,24 17.7353462,22.9447793 19.834192,20.9597001 L16.0407269,18.0125889 Z"
                      />
                      <path
                        fill="#4A90E2"
                        d="M19.834192,20.9597001 C22.0291676,18.9536617 23.4545455,15.903197 23.4545455,12.2727273 C23.4545455,11.4545455 23.3636364,10.6909091 23.1818182,9.90909091 L12,9.90909091 L12,14.4545455 L18.4909091,14.4545455 C18.1818182,15.9545455 17.4545455,17.2272727 16.0407269,18.0125889 L19.834192,20.9597001 Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.27698177,14.2678769 C5.03832634,13.556323 4.90909091,12.7937589 4.90909091,12 C4.90909091,11.2182781 5.03443647,10.4668121 5.26620003,9.76452941 L1.23746264,6.65040676 C0.43925737,8.26472045 0,10.0753806 0,12 C0,13.9195484 0.444780743,15.7301816 1.23746264,17.3349879 L5.27698177,14.2678769 Z"
                      />
                    </svg>
                    Sign up with Google
                  </button>

                  <button className="w-full flex items-center justify-center px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors duration-200">
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Sign up with Facebook
                  </button>

                  <button className="w-full flex items-center justify-center px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200">
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Sign up with GitHub
                  </button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder=" "
                      className={`peer w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-gray-300 focus:ring-purple-600/20 focus:border-purple-500"
                      }`}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        formData.name
                          ? "-top-2 text-xs bg-gray-50 px-1 text-purple-600"
                          : "top-3 text-gray-500"
                      } ${
                        errors.name
                          ? "-top-2 text-xs bg-gray-50 px-1 text-red-500"
                          : "peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-gray-50 peer-focus:px-1 peer-focus:text-purple-600"
                      }`}
                    >
                      {errors.name ? errors.name : "Name"}
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder=" "
                      className={`peer w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-gray-300 focus:ring-purple-600/20 focus:border-purple-500"
                      }`}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        formData.email
                          ? "-top-2 text-xs bg-gray-50 px-1 text-purple-600"
                          : "top-3 text-gray-500"
                      } ${
                        errors.email
                          ? "-top-2 text-xs bg-gray-50 px-1 text-red-500"
                          : "peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-gray-50 peer-focus:px-1 peer-focus:text-purple-600"
                      }`}
                    >
                      {errors.email ? errors.email : "Email"}
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      placeholder=" "
                      className={`peer w-full px-4 py-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                        errors.password
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-gray-300 focus:ring-purple-600/20 focus:border-purple-500"
                      }`}
                    />
                    <label
                      className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                        formData.password
                          ? "-top-2 text-xs bg-gray-50 px-1 text-purple-600"
                          : "top-3 text-gray-500"
                      } ${
                        errors.password
                          ? "-top-2 text-xs bg-gray-50 px-1 text-red-500"
                          : "peer-focus:-top-2 peer-focus:text-xs peer-focus:bg-gray-50 peer-focus:px-1 peer-focus:text-purple-600"
                      }`}
                    >
                      {errors.password ? errors.password : "Password"}
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-600/20 transition duration-300"
                  >
                    Create Account
                  </button>
                </form>
              </div>
            </div>

            {/* Right - Welcome */}
            <div className="w-1/2 flex items-center justify-center p-12 relative z-10">
              <div className="text-center max-w-sm">
                <h1 className="text-4xl font-bold text-white mb-4">
                  Hello There
                </h1>
                <p className="text-gray-200 text-base mb-8 leading-relaxed">
                  Create an account to get started
                </p>
                <button
                  onClick={() => setLogin(true)}
                  className="px-8 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/20 hover:border-white/50 transition duration-300"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
          