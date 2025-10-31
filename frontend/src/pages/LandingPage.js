import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, CheckCircle, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const LandingPage = () => {
  const partnerBrands = ['Khaadi', 'J.', 'Sapphire', 'Generation', 'Alkaram', 'Gul Ahmed'];
  
  const featuredTailors = [
    { name: 'Master Tailor Ahmed', rating: 4.9, orders: 342, specialty: 'Bridal Wear' },
    { name: 'Fatima Stitching', rating: 4.8, orders: 298, specialty: 'Modern Fashion' },
    { name: 'Royal Threads', rating: 4.9, orders: 456, specialty: 'Formal Wear' },
  ];

  const achievements = [
    { label: 'Active Tailors', value: '500+', icon: Users },
    { label: 'Orders Completed', value: '10,000+', icon: CheckCircle },
    { label: 'Happy Customers', value: '8,500+', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-pink-200">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className="text-sm font-medium text-gray-700">Welcome to Digital Tailoring</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Custom Stitching,
              <br />
              <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Delivered to Your Door
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with expert tailors, design your dream outfit with 3D visualization, and get it delivered seamlessly through StitchAla Express.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/place-order" data-testid="hero-place-order-btn">
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-6 text-base btn-hover">
                  Place Your Order
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services" data-testid="hero-explore-services-btn">
                <Button size="lg" variant="outline" className="px-8 py-6 text-base border-2 border-pink-500 text-pink-500 hover:bg-pink-50">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="card-hover border-0 shadow-lg bg-white/80 backdrop-blur-sm" data-testid={`achievement-card-${index}`}>
                <CardContent className="p-6 text-center">
                  <achievement.icon className="w-12 h-12 mx-auto mb-4 text-pink-500" />
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{achievement.value}</h3>
                  <p className="text-sm text-gray-600">{achievement.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tailors Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Featured Tailors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTailors.map((tailor, index) => (
              <Card key={index} className="card-hover border-0 shadow-lg bg-white" data-testid={`tailor-card-${index}`}>
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {tailor.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold text-center text-gray-900 mb-2">
                    {tailor.name}
                  </h3>
                  <p className="text-sm text-gray-600 text-center mb-4">{tailor.specialty}</p>
                  <div className="flex items-center justify-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-medium">{tailor.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{tailor.orders} orders</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Brands Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Partner Brands
          </h2>
          <p className="text-center text-gray-600 mb-12">Collaborating with Pakistan's leading fashion brands</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6" data-testid="partner-brands-grid">
            {partnerBrands.map((brand, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 flex items-center justify-center shadow-md hover:shadow-xl transition-all card-hover"
                data-testid={`partner-brand-${index}`}
              >
                <span className="text-lg font-semibold text-gray-800">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white" data-testid="cta-section">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-base sm:text-lg mb-8 opacity-90">
                Experience the future of custom tailoring with our 3D design tools and expert craftsmanship.
              </p>
              <Link to="/place-order" data-testid="cta-get-started-btn">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-base btn-hover">
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
