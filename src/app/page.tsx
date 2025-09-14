"use client";
import React from 'react';
import  Link  from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Footer from '@/components/Footer';
import { getAllDepartments } from "../../API/Departements";
import {
  Clock,
  Star,
  Users,
  Calendar,
  Shield,
  Award,
  ArrowRight,
} from 'lucide-react';
import  {departments , featuredDoctors }  from '@/components/Dummy';
import { useRouter } from 'next/navigation';
const Index = () => {

// console.log("Depatements :- ",departments);
  const stats = [
    { icon: Users, value: '50+', label: 'Expert Doctors' },
    { icon: Calendar, value: '10K+', label: 'Appointments' },
    { icon: Shield, value: '99%', label: 'Success Rate' },
    { icon: Award, value: '15+', label: 'Years Experience' }
  ];

  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
               <h1 className="text-4xl md:text-6xl font-bold leading-tight">
  <span style={{ color: "#f5f3fbff" }}>We Care</span>
  <span className="block text-white">About Your Health</span>
</h1>

                <p className="text-xl text-medical-100 mt-6 max-w-lg">
                  Experience world-class healthcare with our expert doctors, advanced facilities, and patient-centered care.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl mx-auto px-8 py-6">
  <Button
    size="lg"
    className="bg-[#4200ff] text-white px-6 py-3 rounded-lg border border-[#4200ff] hover:bg-white hover:text-[#4200ff] transition-colors cursor-pointer text-2xl font-semibold"
  >
    Book Appointment
    <ArrowRight className="ml-2 h-6 w-6" />
  </Button>
</div>

            </div>
            
            <div className="relative">
              <img
                src="./Doctor2.png"
                alt="Healthcare professionals"
                className="rounded-2xl "
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">24/7 Available</p>
                    <p className="text-sm text-gray-600">Emergency Services</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-medical-100 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-medical-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Departments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive healthcare services across multiple specialties with experienced doctors and modern facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <Link key={dept.id} href={`/departments/${dept.id}`}>
                <Card className="card-medical hover:scale-105 cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${dept.color}`}>
                        <dept.icon className={`w-6 h-6 ${dept.iconColor}`} />
                      </div>
                      <Badge variant="secondary" className="badge-department">
                        {dept.doctorCount} Doctors
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{dept.name}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {dept.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between text-medical-600 hover:text-medical-700">
                      View Doctors
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/departments">
              <Button size="lg" className="btn-medical" onClick={()=>{router.push('/departments')}}>
                View All Departments
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Highly qualified medical professionals dedicated to providing exceptional patient care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDoctors.map((doctor) => (
              <Card key={doctor.id} className="card-medical hover:scale-105 cursor-pointer">
                <CardHeader className="text-center">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-xl">{doctor.name}</CardTitle>
                  <CardDescription className="text-medical-600 font-medium">
                    {doctor.specialty}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Experience</span>
                    <span className="font-medium">{doctor.experience}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rating</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 font-medium">{doctor.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Consultation</span>
                    <span className="font-medium text-medical-600">{doctor.consultationFee}</span>
                  </div>
                  <Button className="w-full btn-medical">
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      

      
    </div>
  );
};

export default Index;