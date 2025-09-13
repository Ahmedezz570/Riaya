"use client";
import React, { useState } from 'react';
import  Link  from 'next/link';
import Header from '@/components/Header';
import BookingModal from '@/components/BookingModal';
import DoctorDetailsModal from '@/components/DoctorDetailsModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, Clock, DollarSign, Calendar, Search, Filter } from 'lucide-react';

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const doctors = [
    {
      id: 1,
      name: 'Dr. Michael Chen',
      specialty: 'Interventional Cardiology',
      department: 'Cardiology',
      experience: '15 years',
      rating: 4.9,
      reviewCount: 156,
      consultationFee: 150,
      nextAvailable: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'FACC', 'FSCAI'],
      languages: ['English', 'Mandarin'],
      isAvailable: true
    },
    {
      id: 2,
      name: 'Dr. Sarah Williams',
      specialty: 'Pediatric Neurology',
      department: 'Neurology',
      experience: '12 years',
      rating: 4.8,
      reviewCount: 203,
      consultationFee: 200,
      nextAvailable: '2024-01-16',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'PhD', 'FAAN'],
      languages: ['English', 'Spanish'],
      isAvailable: true
    },
    {
      id: 3,
      name: 'Dr. James Rodriguez',
      specialty: 'General Pediatrics',
      department: 'Pediatrics',
      experience: '18 years',
      rating: 4.9,
      reviewCount: 324,
      consultationFee: 120,
      nextAvailable: '2024-01-14',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'FAAP'],
      languages: ['English', 'Spanish'],
      isAvailable: true
    },
    {
      id: 4,
      name: 'Dr. Emily Johnson',
      specialty: 'Retinal Surgery',
      department: 'Ophthalmology',
      experience: '10 years',
      rating: 4.7,
      reviewCount: 89,
      consultationFee: 180,
      nextAvailable: '2024-01-17',
      image: 'https://images.unsplash.com/photo-1594824388549-7ad78c25254a?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'FACS'],
      languages: ['English'],
      isAvailable: false
    },
    {
      id: 5,
      name: 'Dr. David Kim',
      specialty: 'Orthopedic Surgery',
      department: 'Orthopedics',
      experience: '20 years',
      rating: 4.9,
      reviewCount: 267,
      consultationFee: 220,
      nextAvailable: '2024-01-18',
      image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'FAAOS'],
      languages: ['English', 'Korean'],
      isAvailable: true
    },
    {
      id: 6,
      name: 'Dr. Lisa Thompson',
      specialty: 'Internal Medicine',
      department: 'General Medicine',
      experience: '14 years',
      rating: 4.6,
      reviewCount: 178,
      consultationFee: 100,
      nextAvailable: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=300&h=300&fit=crop&crop=faces',
      qualifications: ['MD', 'FACP'],
      languages: ['English'],
      isAvailable: true
    }
  ];

  const departments = ['all', 'Cardiology', 'Neurology', 'Pediatrics', 'Ophthalmology', 'Orthopedics', 'General Medicine'];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-100', label: '$0 - $100' },
    { value: '100-150', label: '$100 - $150' },
    { value: '150-200', label: '$150 - $200' },
    { value: '200+', label: '$200+' }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = selectedDepartment === 'all' || doctor.department === selectedDepartment;
    
    let matchesPrice = true;
    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(p => p.replace('+', ''));
      if (max) {
        matchesPrice = doctor.consultationFee >= parseInt(min) && doctor.consultationFee <= parseInt(max);
      } else {
        matchesPrice = doctor.consultationFee >= parseInt(min);
      }
    }
    
    return matchesSearch && matchesDepartment && matchesPrice;
  });

  const handleViewDetails = (doctor: any) => {
    setSelectedDoctor(doctor);
    setShowDetailsModal(true);
  };

  const handleBookAppointment = (doctor: any) => {
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
  };

  const handleBookFromDetails = () => {
    setShowDetailsModal(false);
    setShowBookingModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-medical-600 to-hospital-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Expert Doctors</h1>
            <p className="text-xl text-medical-100 max-w-3xl mx-auto">
              Browse our extensive network of qualified healthcare professionals and book appointments with ease.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search doctors by name, specialty, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 input-medical"
              />
            </div>
            
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>
                    {dept === 'all' ? 'All Departments' : dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map(range => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Sort by:</span>
              <Select defaultValue="rating">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="experience">Experience</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="card-medical hover:scale-105 cursor-pointer">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      {doctor.isAvailable && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{doctor.name}</CardTitle>
                      <CardDescription className="text-medical-600 font-medium">
                        {doctor.specialty}
                      </CardDescription>
                      <Badge className="badge-department mt-1">
                        {doctor.department}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Qualifications */}
                  <div className="flex flex-wrap gap-1">
                    {doctor.qualifications.map((qual, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {qual}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{doctor.experience}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{doctor.rating} ({doctor.reviewCount})</span>
                    </div>
                  </div>
                  
                  {/* Price and Availability */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-medical-600">${doctor.consultationFee}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Next: {new Date(doctor.nextAvailable).toLocaleDateString()}
                    </div>
                  </div>
                  
                  {/* Languages */}
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Languages: </span>
                    {doctor.languages.join(', ')}
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleViewDetails(doctor)}
                    >
                      View Details
                    </Button>
                    <Button 
                      className="flex-1 btn-medical" 
                      disabled={!doctor.isAvailable}
                      onClick={() => handleBookAppointment(doctor)}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters.</p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedDepartment('all');
                setSelectedPriceRange('all');
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Modals */}
      <DoctorDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        onBook={handleBookFromDetails}
        doctor={selectedDoctor}
      />

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        doctor={selectedDoctor}
      />
    </div>
  );
};

export default Doctors;