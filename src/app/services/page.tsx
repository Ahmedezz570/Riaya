"use client";
import React from 'react';
import Header from '@/components/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Stethoscope, 
  TestTube, 
  Scan, 
  Scissors, 
  Ambulance, 
  Clock, 
  Heart, 
  Brain,
  CheckCircle 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      name: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response team',
      icon: Ambulance,
      features: ['24/7 Availability', 'Trauma Care', 'Critical Care', 'Emergency Surgery'],
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      name: 'Diagnostic Services',
      description: 'Comprehensive diagnostic tests and imaging services',
      icon: TestTube,
      features: ['Blood Tests', 'Pathology', 'Microbiology', 'Biochemistry'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Medical Imaging',
      description: 'Advanced imaging technology for accurate diagnosis',
      icon: Scan,
      features: ['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Surgical Services',
      description: 'State-of-the-art surgical procedures and operations',
      icon: Scissors,
      features: ['General Surgery', 'Minimally Invasive', 'Robotic Surgery', 'Day Surgery'],
      color: 'text-gray-600',
      bgColor: 'bg-gray-100',
    },
    {
      name: 'Cardiology Services',
      description: 'Comprehensive heart care and cardiovascular treatments',
      icon: Heart,
      features: ['ECG', 'Echocardiogram', 'Cardiac Catheterization', 'Heart Surgery'],
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      name: 'Neurology Services',
      description: 'Advanced neurological care and brain treatments',
      icon: Brain,
      features: ['EEG', 'Brain Imaging', 'Stroke Care', 'Neurosurgery'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Outpatient Care',
      description: 'Comprehensive outpatient medical services',
      icon: Stethoscope,
      features: ['Consultations', 'Follow-up Care', 'Preventive Care', 'Health Screening'],
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Urgent Care',
      description: 'Fast treatment for non-emergency medical conditions',
      icon: Clock,
      features: ['Walk-in Service', 'Minor Injuries', 'Illness Treatment', 'Quick Response'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Medical Services</h1>
      <p className="text-xl max-w-3xl mx-auto">
         Comprehensive healthcare services delivered by experienced medical professionals using the latest technology and techniques
      </p>
    </div>
  </div>
</div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Medical Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by experienced medical professionals using the latest technology and techniques
          </p>
        </div> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mb-4`}>
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-sm p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Expert Medical Team</h3>
                    <p className="text-gray-600">Board-certified specialists with years of experience</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Advanced Technology</h3>
                    <p className="text-gray-600">State-of-the-art medical equipment and facilities</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Patient-Centered Care</h3>
                    <p className="text-gray-600">Personalized treatment plans for optimal outcomes</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">24/7 Support</h3>
                    <p className="text-gray-600">Round-the-clock medical support and emergency care</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-medical-500 to-hospital-600 rounded-lg p-6 text-white">
              <h3 className="text-2xl font-bold mb-4">Book Your Appointment</h3>
              <p className="mb-6">
                Ready to experience quality healthcare? Schedule your appointment with our specialists today.
              </p>
              <button className="w-full bg-white text-medical-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
                Schedule Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;