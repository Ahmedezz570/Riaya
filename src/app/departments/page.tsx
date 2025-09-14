"use client";
import React, { useEffect, useState } from "react";
import BookingModal from "@/components/BookingModal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Brain, Bone, Eye, Baby, Stethoscope, Scissors, Pill, } from "lucide-react";
import Link from "next/link";
import { getAllDepartments } from "../../../API/Departements";

interface Department {
  name: string;
  description: string;
}

const Departments = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [getAllDepartmentsData, setGetAllDepartmentsData] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDepartements = async () => {
      try {
        const data = await getAllDepartments();
        if (data?.data?.length > 0) {
          setGetAllDepartmentsData(data.data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching departments:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDepartements();
  }, []);

  const getDepartmentDetails = (name: string) => {
    switch (name) {
      case "Cardiology":
        return { icon: Heart, doctors: 12, color: "text-red-600", bgColor: "bg-red-100" };
      case "Neurology":
        return { icon: Brain, doctors: 8, color: "text-purple-600", bgColor: "bg-purple-100" };
      case "Orthopedics":
        return { icon: Bone, doctors: 15, color: "text-orange-600", bgColor: "bg-orange-100" };
      case "Ophthalmology":
        return { icon: Eye, doctors: 6, color: "text-blue-600", bgColor: "bg-blue-100" };
      case "Pediatrics":
        return { icon: Baby, doctors: 10, color: "text-pink-600", bgColor: "bg-pink-100" };
      case "Internal Medicine":
        return { icon: Stethoscope, doctors: 20, color: "text-green-600", bgColor: "bg-green-100" };
      case "Surgery":
        return { icon: Scissors, doctors: 14, color: "text-gray-600", bgColor: "bg-gray-100" };
      case "Pharmacy":
        return { icon: Pill, doctors: 5, color: "text-teal-600", bgColor: "bg-teal-100" };
      default:
        return { icon: Stethoscope, doctors: 0, color: "text-gray-600", bgColor: "bg-gray-100" };
    }
  };

  const handleBookAppointment = (departmentName: string) => {
    setSelectedDepartment(departmentName);
    setShowBookingModal(true);
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600 animate-pulse">Loading departments...</p>
      </div>
    );
  }


  if (error || getAllDepartmentsData.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">No Departments Found</h1>
        <p className="text-gray-600 mb-6">
          We couldn’t find any departments at the moment. Please try again later.
        </p>
        <Link href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
          Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Departments</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive healthcare services across multiple specialties with experienced medical professionals
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {getAllDepartmentsData.map((department, index) => {
            const { icon: Icon, doctors, color, bgColor } = getDepartmentDetails(department.name);
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 h-full flex flex-col justify-between"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 mx-auto ${bgColor} rounded-full flex items-center justify-center mb-4`}
                  >
                    <Icon className={`h-8 w-8 ${color}`} />
                  </div>
                  <CardTitle className="text-xl">{department.name}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {department.description}
                  </CardDescription>
                </CardHeader>


                <CardContent className="pt-0 mt-auto">
                  <div className="text-center space-y-4">
                    <p className="text-sm text-gray-500">{doctors} Doctors Available</p>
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
                        Book Appointment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

            );
          })}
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
