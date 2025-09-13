import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, DollarSign, Calendar, Award, MapPin, Phone, Mail } from 'lucide-react';

interface DoctorDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBook: () => void;
  doctor: {
    id: number;
    name: string;
    specialty: string;
    department: string;
    experience: string;
    rating: number;
    reviewCount: number;
    consultationFee: number;
    nextAvailable: string;
    image: string;
    qualifications: string[];
    languages: string[];
    isAvailable: boolean;
    bio?: string;
    location?: string;
    phone?: string;
    email?: string;
  } | null;
}

const DoctorDetailsModal: React.FC<DoctorDetailsModalProps> = ({ 
  isOpen, 
  onClose, 
  onBook, 
  doctor 
}) => {
  // Early return if doctor is null
  if (!doctor) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Doctor Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="flex items-start space-x-4">
            <div className="relative">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              {doctor.isAvailable && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{doctor.name}</h2>
              <p className="text-medical-600 font-medium text-lg">{doctor.specialty}</p>
              <Badge className="badge-department mt-1">{doctor.department}</Badge>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{doctor.rating} ({doctor.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{doctor.experience}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Qualifications */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Qualifications</h3>
            <div className="flex flex-wrap gap-2">
              {doctor.qualifications.map((qual, index) => (
                <Badge key={index} variant="outline" className="flex items-center space-x-1">
                  <Award className="w-3 h-3" />
                  <span>{qual}</span>
                </Badge>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">About</h3>
            <p className="text-gray-600">
              {doctor.bio || `Dr. ${doctor.name} is a highly experienced ${doctor.specialty.toLowerCase()} with ${doctor.experience} of practice. Committed to providing excellent patient care and staying updated with the latest medical advances.`}
            </p>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {doctor.languages.map((lang, index) => (
                <Badge key={index} variant="secondary">{lang}</Badge>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{doctor.location || 'Main Hospital Building'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>{doctor.phone || '+1 (555) 123-4567'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>{doctor.email || `${doctor.name.toLowerCase().replace(/\s+/g, '.')}@hospital.com`}</span>
              </div>
            </div>
          </div>

          {/* Consultation Details */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Consultation Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-600">Consultation Fee</span>
                  <p className="font-semibold text-medical-600">${doctor.consultationFee}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <span className="text-gray-600">Next Available</span>
                  <p className="font-semibold">{new Date(doctor.nextAvailable).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Close
            </Button>
            <Button 
              onClick={onBook} 
              disabled={!doctor.isAvailable}
              className="flex-1 btn-medical"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DoctorDetailsModal;