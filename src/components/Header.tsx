"use client";
import React, { useState } from 'react';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from '@/components/ui/button';
import {  Menu, X, } from 'lucide-react';

const Header = () => {

  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);




  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-hospital-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">HealthCare HMS</h1>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/departments" className="text-gray-700 hover:text-medical-600 transition-colors">
              Departments
            </Link>
            <Link href="/doctors" className="text-gray-700 hover:text-medical-600 transition-colors">
              Find Doctors
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-medical-600 transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-medical-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-medical-600 transition-colors">
              Contact
            </Link>
          </nav>


         

         
          <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <Button variant="ghost" onClick={() => router.push('/login')}>
                  Login
                </Button>
                <Button className="btn-medical" onClick={() => router.push('/register')}>
                  Sign Up
                </Button>
              </div>
           

            
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 animate-slide-in">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/departments"
                className="text-gray-700 hover:text-medical-600 transition-colors px-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Departments
              </Link>
              <Link
                href="/doctors"
                className="text-gray-700 hover:text-medical-600 transition-colors px-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Find Doctors
              </Link>
              <Link
                href="/services"
                className="text-gray-700 hover:text-medical-600 transition-colors px-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-medical-600 transition-colors px-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-medical-600 transition-colors px-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;