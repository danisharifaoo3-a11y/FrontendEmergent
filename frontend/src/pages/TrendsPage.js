import React from 'react';
import { Heart } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const TrendsPage = () => {
  const trends = {
    casuals: [
      { id: 1, name: 'Pastel Lawn Suit', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop', likes: 234 },
      { id: 2, name: 'Cotton Kurta Set', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop', likes: 198 },
      { id: 3, name: 'Printed Kameez', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop', likes: 312 },
      { id: 4, name: 'Summer Lawn', image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop', likes: 276 },
    ],
    bridal: [
      { id: 5, name: 'Red Bridal Lehenga', image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=500&fit=crop', likes: 892 },
      { id: 6, name: 'Golden Gharara', image: 'https://images.unsplash.com/photo-1595777216776-eb53d6155c4d?w=400&h=500&fit=crop', likes: 745 },
      { id: 7, name: 'Embroidered Bridal', image: 'https://images.unsplash.com/photo-1617456599884-e41f41144a19?w=400&h=500&fit=crop', likes: 1023 },
      { id: 8, name: 'Royal Bridal Suit', image: 'https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=400&h=500&fit=crop', likes: 967 },
    ],
    formal: [
      { id: 9, name: 'Silk Formal Suit', image: 'https://images.unsplash.com/photo-1599839402403-06d9e94c930e?w=400&h=500&fit=crop', likes: 445 },
      { id: 10, name: 'Velvet Dress', image: 'https://images.unsplash.com/photo-1612422656768-d5e4ec31fac0?w=400&h=500&fit=crop', likes: 523 },
      { id: 11, name: 'Formal Gown', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop', likes: 398 },
      { id: 12, name: 'Evening Wear', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', likes: 612 },
    ],
    semiFormal: [
      { id: 13, name: 'Chiffon Semi-Formal', image: 'https://images.unsplash.com/photo-1583391733956-6c78e2bbeb49?w=400&h=500&fit=crop', likes: 334 },
      { id: 14, name: 'Party Wear Suit', image: 'https://images.unsplash.com/photo-1610030469552-bf01f41b0cd0?w=400&h=500&fit=crop', likes: 289 },
      { id: 15, name: 'Festive Kameez', image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop', likes: 412 },
      { id: 16, name: 'Semi-Formal Set', image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=500&fit=crop', likes: 367 },
    ],
  };

  const TrendCard = ({ trend }) => (
    <Card className="card-hover border-0 shadow-lg bg-white overflow-hidden group" data-testid={`trend-card-${trend.id}`}>
      <div className="relative overflow-hidden">
        <img
          src={trend.image}
          alt={trend.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <Button className="w-full bg-white/90 text-gray-900 hover:bg-white" data-testid={`view-design-btn-${trend.id}`}>
              View Design
            </Button>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2">{trend.name}</h3>
        <div className="flex items-center text-pink-500">
          <Heart className="w-4 h-4 mr-1 fill-pink-500" />
          <span className="text-sm font-medium">{trend.likes} likes</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Trending Designs
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the latest fashion trends and get inspired for your next outfit
            </p>
          </div>

          {/* Trends Tabs */}
          <Tabs defaultValue="casuals" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12 bg-white shadow-md p-1" data-testid="trends-tabs">
              <TabsTrigger value="casuals" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-casuals">
                Casuals
              </TabsTrigger>
              <TabsTrigger value="bridal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-bridal">
                Bridal
              </TabsTrigger>
              <TabsTrigger value="formal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-formal">
                Formal
              </TabsTrigger>
              <TabsTrigger value="semiFormal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-semi-formal">
                Semi-Formal
              </TabsTrigger>
            </TabsList>

            <TabsContent value="casuals" className="animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trends.casuals.map((trend) => (
                  <TrendCard key={trend.id} trend={trend} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="bridal" className="animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trends.bridal.map((trend) => (
                  <TrendCard key={trend.id} trend={trend} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="formal" className="animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trends.formal.map((trend) => (
                  <TrendCard key={trend.id} trend={trend} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="semiFormal" className="animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trends.semiFormal.map((trend) => (
                  <TrendCard key={trend.id} trend={trend} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TrendsPage;
