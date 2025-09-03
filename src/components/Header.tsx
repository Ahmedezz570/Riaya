"use client";
import React, { useState } from 'react';
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Button } from '@/components/ui/button';
import { Menu, X, } from 'lucide-react';


const Header = () => {

  const links = [
    // { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/doctors", label: "Doctors" },
    { href: "/departments", label: "Departments" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
         <Link href="/" className="flex items-center ">

            <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-hospital-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <div className="ml-[-40px] sm:block ">
              <h1 className="text-xl font-bold " style={{ color: "#4200ff" }}>
                Riaya
              </h1>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`transition-colors ${pathname === href
                    ? "font-semibold text-xl text-[#4200ff]"
                    : "text-gray-700 hover:text-[#4200ff]"
                  }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          
          <div className="flex items-center space-x-3">
            <Button
              className="bg-white text-[#4200ff] border border-[#4200ff] font-semibold px-4 py-2 rounded-lg hover:bg-[#4200ff] hover:text-white transition-colors"
              onClick={() => router.push('/login')}
            >
              Sign In
            </Button>

            <Button
              className="bg-[#4200ff] text-white px-4 py-2 rounded-lg border border-[#4200ff] hover:bg-white hover:text-[#4200ff] transition-colors cursor-pointer"
              onClick={() => router.push('/register')}
            >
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
            {/* <Link
              href="/"
              className="text-gray-700 hover:text-medical-600 transition-colors px-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link> */}
            <Link
              href="/services"
              className="text-gray-700 hover:text-medical-600 transition-colors px-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/doctors"
              className="text-gray-700 hover:text-medical-600 transition-colors px-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Doctors
            </Link>
            <Link
              href="/departments"
              className="text-gray-700 hover:text-medical-600 transition-colors px-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Departments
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

    </header>
  );
};

export default Header;