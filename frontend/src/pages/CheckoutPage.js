import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod',
    selectedTailor: ''
  });

  const tailors = [
    { id: '1', name: 'Master Tailor Ahmed', rating: 4.9, specialty: 'Bridal Wear' },
    { id: '2', name: 'Fatima Stitching', rating: 4.8, specialty: 'Modern Fashion' },
    { id: '3', name: 'Royal Threads', rating: 4.9, specialty: 'Formal Wear' },
    { id: '4', name: 'Elite Tailors', rating: 4.7, specialty: 'Express Service' },
  ];

  const handleInputChange = (field, value) => {
    setCheckoutData(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = () => {
    // Validation
    if (!checkoutData.name || !checkoutData.phone || !checkoutData.address || !checkoutData.selectedTailor) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Mock order placement
    const orderId = 'SO' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    toast.success('Order placed successfully!');
    
    setTimeout(() => {
      clearCart();
      navigate('/orders', { state: { newOrderId: orderId } });
    }, 1000);
  };

  const deliveryCharge = 200;
  const total = getCartTotal() + deliveryCharge;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={checkoutData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      data-testid="name-input"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={checkoutData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        data-testid="email-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={checkoutData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+92 XXX XXXXXXX"
                        data-testid="phone-input"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Delivery Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      value={checkoutData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="House #, Street, Area"
                      data-testid="address-input"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={checkoutData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="City"
                        data-testid="city-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        value={checkoutData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                        placeholder="XXXXX"
                        data-testid="postal-code-input"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tailor Selection */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Select Tailor *</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={checkoutData.selectedTailor} onValueChange={(value) => handleInputChange('selectedTailor', value)} data-testid="tailor-select">
                    <SelectTrigger>
                      <SelectValue placeholder="Choose your preferred tailor" />
                    </SelectTrigger>
                    <SelectContent>
                      {tailors.map(tailor => (
                        <SelectItem key={tailor.id} value={tailor.id} data-testid={`tailor-option-${tailor.id}`}>
                          {tailor.name} - {tailor.specialty} (⭐ {tailor.rating})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={checkoutData.paymentMethod} onValueChange={(value) => handleInputChange('paymentMethod', value)} data-testid="payment-method-radio-group">
                    <div className="flex items-center space-x-3 p-4 border-2 rounded-lg mb-3 cursor-pointer hover:border-pink-500 transition-colors" data-testid="payment-cod">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex items-center cursor-pointer flex-1">
                        <Wallet className="w-5 h-5 mr-2 text-green-600" />
                        <div>
                          <p className="font-semibold">Cash on Delivery</p>
                          <p className="text-sm text-gray-600">Pay when you receive</p>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-pink-500 transition-colors" data-testid="payment-online">
                      <RadioGroupItem value="online" id="online" />
                      <Label htmlFor="online" className="flex items-center cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                        <div>
                          <p className="font-semibold">Online Payment</p>
                          <p className="text-sm text-gray-600">Pay securely online</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="border-0 shadow-xl sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Items ({cartItems.length})</span>
                      <span className="font-semibold">PKR {getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Delivery Charge</span>
                      <span className="font-semibold">PKR {deliveryCharge}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold mb-4">
                      <span>Total</span>
                      <span className="text-pink-600" data-testid="checkout-total">PKR {total}</span>
                    </div>
                  </div>

                  <Button
                    onClick={handlePlaceOrder}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover py-6 text-base"
                    data-testid="place-order-btn"
                  >
                    Place Order
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    By placing this order, you agree to our terms and conditions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
