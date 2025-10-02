"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-indigo-600">
          TaskManager
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="text-gray-600 hover:text-indigo-600">
            Home
          </Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">
            Dashboard
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-indigo-600">
            About
          </Link>
        </div>

        {/* Action Button */}
        <div className="hidden md:flex">
          <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-4 py-3 space-y-3">
          <Link href="/" className="block text-gray-600 hover:text-indigo-600">
            Home
          </Link>
          <Link href="/dashboard" className="block text-gray-600 hover:text-indigo-600">
            Dashboard
          </Link>
          <Link href="/about" className="block text-gray-600 hover:text-indigo-600">
            About
          </Link>
          <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
