import React from 'react';
import { Crown, Sparkles, Zap, Shirt, Calendar, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const services = [
    {
      title: 'Bridal',
      description: 'Exquisite bridal wear with intricate embellishments and premium fabrics.',
      icon: Crown,
      price: 'PKR 8,000+',
      duration: '7-14 days',
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Festive',
      description: 'Vibrant festive outfits perfect for special occasions and celebrations.',
      icon: Sparkles,
      price: 'PKR 4,000+',
      duration: '5-7 days',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Modern & Fashion',
      description: 'Contemporary designs with modern cuts and trendy styling.',
      icon: Shirt,
      price: 'PKR 3,000+',
      duration: '3-5 days',
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Semi-Formal / Seasonal',
      description: 'Comfortable yet stylish outfits for everyday elegance.',
      icon: Calendar,
      price: 'PKR 2,500+',
      duration: '3-5 days',
      color: 'from-teal-500 to-blue-500'
    },
    {
      title: 'Simple & Straight',
      description: 'Classic straight cuts with minimal embellishments for timeless appeal.',
      icon: Shirt,
      price: 'PKR 1,500+',
      duration: '2-3 days',
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Fast Express',
      description: 'Rush service for urgent orders without compromising quality.',
      icon: Zap,
      price: 'PKR 2,000+',
      duration: '24-48 hours',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'StitchAla Premium',
      description: 'Luxury service with exclusive tailors and premium materials.',
      icon: Star,
      price: 'PKR 10,000+',
      duration: '10-21 days',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our range of specialized stitching services tailored to your needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="card-hover border-0 shadow-lg bg-white overflow-hidden"
                data-testid={`service-card-${index}`}
              >
                <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                <CardHeader>
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-6">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Starting Price:</span>
                      <span className="font-semibold text-gray-900">{service.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Completion Time:</span>
                      <span className="font-semibold text-gray-900">{service.duration}</span>
                    </div>
                  </div>
                  <Link to="/place-order" state={{ selectedService: service.title }}>
                    <Button
                      className={`w-full bg-gradient-to-r ${service.color} text-white btn-hover`}
                      data-testid={`select-service-btn-${index}`}
                    >
                      Select Service
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm max-w-3xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Not Sure Which Service to Choose?
                </h3>
                <p className="text-gray-600 mb-6">
                  Our expert team can help you select the perfect service based on your requirements, fabric type, and design complexity.
                </p>
                <Link to="/place-order" data-testid="get-started-btn">
                  <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ServicesPage;
