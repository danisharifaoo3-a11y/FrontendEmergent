import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Package, Heart, Settings } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { toast } from 'sonner';

const ProfilePage = () => {
  const [profileData, setProfileData] = useState({
    name: 'Sarah Ahmed',
    email: 'sarah.ahmed@email.com',
    phone: '+92 300 1234567',
    address: 'House #123, Street 45, DHA Phase 5',
    city: 'Karachi',
    postalCode: '75500'
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const orderHistory = [
    { id: 'SO12345ABC', date: '2025-01-15', items: 'Kamees + Shalwar', status: 'In Progress', amount: 3500 },
    { id: 'SO67890XYZ', date: '2025-01-10', items: 'Kurti + Trouser', status: 'Delivered', amount: 2800 },
    { id: 'SO11111AAA', date: '2024-12-20', items: 'Bridal Lehenga', status: 'Delivered', amount: 12000 },
  ];

  const savedDesigns = [
    { id: 1, name: 'Summer Lawn Design', category: 'Casual', savedDate: '2025-01-12' },
    { id: 2, name: 'Festive Wear', category: 'Semi-Formal', savedDate: '2025-01-08' },
    { id: 3, name: 'Wedding Outfit', category: 'Bridal', savedDate: '2024-12-25' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">My Profile</h1>
            <p className="text-gray-600">Manage your account and preferences</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Summary Card */}
            <Card className="lg:col-span-1 border-0 shadow-xl h-fit">
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-pink-400 to-purple-500 text-white">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{profileData.name}</h2>
                <p className="text-sm text-gray-600 mb-4">{profileData.email}</p>
                <div className="space-y-2 text-left">
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    {profileData.phone}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    {profileData.city}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="profile" data-testid="profile-tabs">
                <TabsList className="grid w-full grid-cols-3 mb-8 bg-white shadow-md" data-testid="profile-tabs-list">
                  <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-profile">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </TabsTrigger>
                  <TabsTrigger value="orders" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-orders">
                    <Package className="w-4 h-4 mr-2" />
                    Orders
                  </TabsTrigger>
                  <TabsTrigger value="saved" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-500 data-[state=active]:text-white" data-testid="tab-saved">
                    <Heart className="w-4 h-4 mr-2" />
                    Saved
                  </TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Personal Information</CardTitle>
                        {!isEditing ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsEditing(true)}
                            data-testid="edit-profile-btn"
                          >
                            <Settings className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                        ) : (
                          <div className="space-x-2">
                            <Button variant="outline" size="sm" onClick={() => setIsEditing(false)} data-testid="cancel-edit-btn">
                              Cancel
                            </Button>
                            <Button size="sm" onClick={handleSave} className="bg-gradient-to-r from-pink-500 to-purple-600 text-white" data-testid="save-profile-btn">
                              Save
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="profile-name">Full Name</Label>
                          <Input
                            id="profile-name"
                            value={profileData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            disabled={!isEditing}
                            data-testid="profile-name-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="profile-email">Email</Label>
                          <Input
                            id="profile-email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            disabled={!isEditing}
                            data-testid="profile-email-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="profile-phone">Phone</Label>
                          <Input
                            id="profile-phone"
                            value={profileData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            disabled={!isEditing}
                            data-testid="profile-phone-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="profile-city">City</Label>
                          <Input
                            id="profile-city"
                            value={profileData.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            disabled={!isEditing}
                            data-testid="profile-city-input"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="profile-address">Address</Label>
                        <Input
                          id="profile-address"
                          value={profileData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          disabled={!isEditing}
                          data-testid="profile-address-input"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Orders Tab */}
                <TabsContent value="orders">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle>Order History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {orderHistory.map((order, index) => (
                          <div
                            key={order.id}
                            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                            data-testid={`order-history-item-${index}`}
                          >
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">Order #{order.id}</p>
                              <p className="text-sm text-gray-600">{order.items}</p>
                              <p className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">PKR {order.amount}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Saved Designs Tab */}
                <TabsContent value="saved">
                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle>Saved Designs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {savedDesigns.map((design, index) => (
                          <div
                            key={design.id}
                            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                            data-testid={`saved-design-item-${index}`}
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg flex items-center justify-center">
                                <Heart className="w-6 h-6 text-white fill-white" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">{design.name}</p>
                                <p className="text-sm text-gray-600">{design.category}</p>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" data-testid={`use-design-btn-${index}`}>
                              Use Design
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProfilePage;
