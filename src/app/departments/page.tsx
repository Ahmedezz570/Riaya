"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import BookingModal from '@/components/BookingModal';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Brain, Bone, Eye, Baby, Stethoscope, Scissors, Pill, Calendar } from 'lucide-react';
import Link from "next/link";


const Departments = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('');

  const departments = [
    {
      name: 'Cardiology',
      description: 'Heart and cardiovascular system care',
      icon: Heart,
      doctors: 12,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      name: 'Neurology',
      description: 'Brain and nervous system disorders',
      icon: Brain,
      doctors: 8,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Orthopedics',
      description: 'Bone, joint, and muscle treatment',
      icon: Bone,
      doctors: 15,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      name: 'Ophthalmology',
      description: 'Eye care and vision treatment',
      icon: Eye,
      doctors: 6,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Pediatrics',
      description: 'Child healthcare and development',
      icon: Baby,
      doctors: 10,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      name: 'Internal Medicine',
      description: 'General adult medical care',
      icon: Stethoscope,
      doctors: 20,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Surgery',
      description: 'Surgical procedures and operations',
      icon: Scissors,
      doctors: 14,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100',
    },
    {
      name: 'Pharmacy',
      description: 'Medication and pharmaceutical care',
      icon: Pill,
      doctors: 5,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100',
    },
  ];

  const handleBookAppointment = (departmentName: string) => {
    setSelectedDepartment(departmentName);
    setShowBookingModal(true);
  };
// bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16
  return (
    <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Departments</h1>
      <p className="text-xl max-w-3xl mx-auto">
        Comprehensive healthcare services across multiple specialties with experienced medical professionals
      </p>
    </div>
  </div>
</div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* <div className="text-center mb-12 ">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Departments</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services across multiple specialties with experienced medical professionals
          </p>
        </div> */}

      

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {departments.map((department, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 h-full">
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto ${department.bgColor} rounded-full flex items-center justify-center mb-4`}>
                  <department.icon className={`h-8 w-8 ${department.color}`} />
                </div>
                <CardTitle className="text-xl">{department.name}</CardTitle>
                <CardDescription className="text-gray-600">
                  {department.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-center space-y-4">
                  <p className="text-sm text-gray-500">
                    {department.doctors} Doctors Available
                  </p>
                  <div className="flex flex-col gap-2">
                    <Link href={`/doctors?department=${department.name.toLowerCase()}`}>
                      <Button variant="outline" className="w-full">
                        View Doctors
                      </Button>
                    </Link>
                    <Button 
                      className="w-full btn-medical"
                      onClick={() => handleBookAppointment(department.name)}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help Choosing?</h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Not sure which department to visit? Our experienced staff can help guide you to the right specialist for your needs.
              </p>
              <Link
  href="/contact"
  className="text-blue-600 hover:text-blue-800 font-semibold"
>
  Contact Us for Guidance
</Link>

            </CardContent>
          </Card>
        </div>
      </div>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        department={selectedDepartment}
      />
    </div>
  );
};

export default Departments;