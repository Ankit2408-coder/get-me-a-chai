// components/Navbar.jsx
"use client";

import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isSigningIn, setIsSigningIn] = React.useState(false);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    await signIn("github");
  };

  return (
    <nav className="px-4 py-3 shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Logo */}
        <div className="flex items-center text-xl sm:text-4xl md:text-5xl font-bold mb-2 md:mb-0">
          <span
            className="relative inline-block px-4 py-2 text-lg sm:text-4xl md:text-5xl font-extrabold 
              bg-gradient-to-r from-[#22c55e] via-[#06b6d4] to-[#3b82f6] 
              bg-clip-text text-transparent"
          >
            <span className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-[#22c55e]/20 via-[#06b6d4]/20 to-[#3b82f6]/20 blur-lg"></span>
            Get Me a Chai
          </span>
          <img
            className="invertImg ml-2 w-18 sm:w-22 md:w-22"
            src="/Chai.gif"
            alt="chai"
          />
        </div>

        {/* Right side */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm sm:text-base md:text-lg">
          {session && (
            <>
              {/* Dropdown */}
              <div className="relative">
                <button
                  id="dropdownHoverButton"
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center"
                  type="button"
                >
                  Dropdown hover
                  <svg
                    className="w-2.5 h-2.5 ms-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 1 4 4 4-4"
                    />
                  </svg>
                </button>

                {/* Dropdown menu */}
                <div
                  id="dropdownHover"
                  className="absolute z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 mt-2 dark:bg-gray-700"
                >
                  <ul
                    className="py-2 text-sm text-gray-700 dark:text-gray-200"
                    aria-labelledby="dropdownHoverButton"
                  >
                    <li>
                      <Link
                        href="/dashboard"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Settings
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Earnings
                      </a>
                    </li>
                    <li>
                      <button
                        onClick={() => signOut()}
                        className="w-full text-left block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Sign out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Dashboard Button */}
              <Link href="/dashboard">
                <button
                  className="px-4 py-2 rounded-xl font-medium text-white 
                    bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[rgb(236,72,153)] 
                    hover:opacity-90 transition duration-300 shadow-md"
                >
                  Dashboard
                </button>
              </Link>

              {/* Logout */}
              <button
                className="px-4 py-2 rounded-xl font-medium text-white 
                  bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[rgb(236,72,153)] 
                  hover:opacity-90 transition duration-300 shadow-md"
                onClick={() => signOut()}
              >
                LogOut
              </button>
            </>
          )}

          {!session && (
            <button
              onClick={handleSignIn}
              disabled={isSigningIn}
              className="px-4 py-2 rounded-xl font-medium text-white 
                bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[rgb(236,72,153)] 
                hover:opacity-90 transition duration-300 shadow-md disabled:opacity-50"
            >
              {isSigningIn ? "Signing in..." : "Login"}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
