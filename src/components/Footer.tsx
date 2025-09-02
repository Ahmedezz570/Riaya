"use client";
import React from 'react'
import Link from 'next/link';
const Footer = () => {
  return (
   <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-medical-500 to-hospital-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold">HealthCare HMS</span>
              </div>
              <p className="text-gray-400">
                Professional healthcare management system providing excellent patient care and medical services.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/departments" className="hover:text-white">Departments</Link></li>
                <li><Link href="/doctors" className="hover:text-white">Find Doctors</Link></li>
                <li><Link href="/services" className="hover:text-white">Services</Link></li>
                <li><Link href="/appointments" className="hover:text-white">Appointments</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Patient Care</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/emergency" className="hover:text-white">Emergency</Link></li>
                <li><Link href="/pharmacy" className="hover:text-white">Pharmacy</Link></li>
                <li><Link href="/lab-results" className="hover:text-white">Lab Results</Link></li>
                <li><Link href="/health-checkup" className="hover:text-white">Health Checkup</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>+1 (555) 123-4567</p>
                <p>info@healthcare.com</p>
                <p>123 Healthcare Ave<br />Medical City, MC 12345</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 HealthCare HMS. All rights reserved.</p>
          </div>
        </div>
      </footer>
  )
}

export default Footer