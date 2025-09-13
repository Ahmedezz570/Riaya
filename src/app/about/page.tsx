"use client";
import React from 'react';
import Header from '@/components/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Award, Users, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '50+', label: 'Years of Excellence', icon: Award },
    { number: '200+', label: 'Medical Professionals', icon: Users },
    { number: '500+', label: 'Beds Available', icon: Shield },
    { number: '24/7', label: 'Emergency Services', icon: Clock },
  ];

  const values = [
    {
      title: 'Excellence in Care',
      description: 'We strive to provide the highest quality medical care using the latest technology and best practices.',
    },
    {
      title: 'Patient-Centered Approach',
      description: 'Every patient is unique, and we tailor our care to meet individual needs and preferences.',
    },
    {
      title: 'Innovation & Technology',
      description: 'We continuously invest in advanced medical technology to improve patient outcomes.',
    },
    {
      title: 'Compassionate Service',
      description: 'We treat every patient with dignity, respect, and compassion during their healthcare journey.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
     
      
      {/* Hero Section */}
     <div className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">About HealthCare HMS</h1>
      <p className="text-xl max-w-3xl mx-auto">
        Leading the way in healthcare excellence for over five decades, providing comprehensive medical services 
        with a commitment to patient care and clinical innovation.
      </p>
    </div>
  </div>
</div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="py-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-medical-100 rounded-full flex items-center justify-center">
                    <stat.icon className="h-8 w-8 text-medical-600" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional healthcare services that improve the health and well-being of our community. 
                We are committed to delivering personalized, compassionate care while advancing medical knowledge 
                through research and education.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the leading healthcare institution known for clinical excellence, innovative treatments, 
                and outstanding patient experience. We envision a future where quality healthcare is accessible 
                to all members of our community.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-l-4 border-medical-500">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* History Section */}
        <Card className="bg-gradient-to-r from-gray-50 to-white">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our History</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 1974, HealthCare HMS began as a small community hospital with a vision to provide 
                quality healthcare to underserved populations. Over the decades, we have grown into a 
                comprehensive medical center, expanding our services and expertise to meet the evolving 
                healthcare needs of our community.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Today, we are proud to operate as a multi-specialty hospital offering advanced medical care 
                across numerous departments. Our commitment to innovation has led us to adopt cutting-edge 
                technologies and treatment methodologies, ensuring our patients receive the best possible care.
              </p>
              <p className="text-gray-600 leading-relaxed">
                As we look to the future, we remain dedicated to our founding principles of compassionate care, 
                clinical excellence, and community service. We continue to invest in our facilities, technology, 
                and most importantly, our people, to ensure we can serve our community for generations to come.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;