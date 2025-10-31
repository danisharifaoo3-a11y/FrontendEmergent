import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ChevronRight, ChevronLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Model3DViewer from '../components/Model3DViewer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { useCart } from '../context/CartContext';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [orderFlow, setOrderFlow] = useState('indirect'); // 'indirect' or 'direct'
  const [currentStep, setCurrentStep] = useState(1);
  const [orderData, setOrderData] = useState({
    // Images
    shirtImage: null,
    trouserImage: null,
    // Top Measurements
    topSize: 'custom',
    shoulder: '',
    neck: 'round',
    arm: '',
    armpit: '',
    wrist: '',
    chest: '',
    topWaist: '',
    topLength: '',
    // Bottom Measurements
    bottomSize: 'custom',
    bottomWaist: '',
    ropeType: 'elastic',
    bottom: '',
    thigh: '',
    bottomLength: '',
    // 3D Model Selection
    topDesign: 'kamees',
    bottomDesign: 'shalwar',
    topColor: '#ff69b4',
    bottomColor: '#8b5cf6',
    // Add-ons
    appliques: false,
    attachments: '',
    voiceMessage: '',
    // Pricing
    serviceType: 'Simple & Straight',
    price: 1500
  });

  const standardSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const neckTypes = ['round', 'square', 'v'];
  const ropeTypes = ['elastic', 'rope'];
  const topDesigns = [
    { value: 'kamees', label: 'Kamees' },
    { value: 'kurti', label: 'Kurti (Half Sleeves)' }
  ];
  const bottomDesigns = [
    { value: 'shalwar', label: 'Shalwar' },
    { value: 'bellbottom', label: 'Bell Bottom' },
    { value: 'trouser', label: 'Trouser' }
  ];

  const handleImageUpload = (type, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOrderData(prev => ({ ...prev, [type]: reader.result }));
        toast.success(`${type === 'shirtImage' ? 'Shirt' : 'Trouser'} image uploaded successfully`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field, value) => {
    setOrderData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setCurrentStep(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = () => {
    addToCart({
      ...orderData,
      orderFlow,
      dateAdded: new Date().toISOString()
    });
    toast.success('Order added to cart!');
    setTimeout(() => navigate('/cart'), 1000);
  };

  const maxSteps = orderFlow === 'indirect' ? 4 : 3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Place Your Order
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Follow the steps to create your custom outfit
            </p>
          </div>

          {/* Flow Selection */}
          <Card className="mb-8 border-0 shadow-lg">
            <CardContent className="p-6">
              <Label className="text-base font-semibold mb-3 block">Choose Order Flow</Label>
              <Tabs value={orderFlow} onValueChange={(value) => { setOrderFlow(value); setCurrentStep(1); }} data-testid="order-flow-tabs">
                <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                  <TabsTrigger value="indirect" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white" data-testid="tab-indirect-flow">
                    With Design Images
                  </TabsTrigger>
                  <TabsTrigger value="direct" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white" data-testid="tab-direct-flow">
                    Without Images
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {Array.from({ length: maxSteps }).map((_, index) => (
                <div key={index} className="flex-1">
                  <div className={`h-2 rounded-full transition-colors ${
                    index + 1 <= currentStep ? 'bg-gradient-to-r from-pink-500 to-purple-600' : 'bg-gray-200'
                  }`} />
                </div>
              ))}
            </div>
            <p className="text-sm text-center text-gray-600" data-testid="step-indicator">
              Step {currentStep} of {maxSteps}
            </p>
          </div>

          {/* Step Content */}
          <Card className="border-0 shadow-xl mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">
                {orderFlow === 'indirect' && currentStep === 1 && 'Upload Design Images'}
                {orderFlow === 'indirect' && currentStep === 2 && 'Top Measurements'}
                {orderFlow === 'indirect' && currentStep === 3 && 'Bottom Measurements'}
                {orderFlow === 'indirect' && currentStep === 4 && '3D Model & Add-ons'}
                {orderFlow === 'direct' && currentStep === 1 && 'Top Measurements'}
                {orderFlow === 'direct' && currentStep === 2 && 'Bottom Measurements'}
                {orderFlow === 'direct' && currentStep === 3 && '3D Model & Add-ons'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {/* Indirect Flow - Step 1: Upload Images */}
              {orderFlow === 'indirect' && currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="shirt-image" className="text-base mb-3 block">Shirt/Top Image</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-pink-500 transition-colors cursor-pointer">
                      <input
                        id="shirt-image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('shirtImage', e)}
                        className="hidden"
                        data-testid="shirt-image-input"
                      />
                      <label htmlFor="shirt-image" className="cursor-pointer">
                        {orderData.shirtImage ? (
                          <img src={orderData.shirtImage} alt="Shirt" className="max-h-48 mx-auto rounded-lg" />
                        ) : (
                          <div>
                            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                            <p className="text-gray-600">Click to upload shirt image</p>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="trouser-image" className="text-base mb-3 block">Trouser/Bottom Image</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-pink-500 transition-colors cursor-pointer">
                      <input
                        id="trouser-image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('trouserImage', e)}
                        className="hidden"
                        data-testid="trouser-image-input"
                      />
                      <label htmlFor="trouser-image" className="cursor-pointer">
                        {orderData.trouserImage ? (
                          <img src={orderData.trouserImage} alt="Trouser" className="max-h-48 mx-auto rounded-lg" />
                        ) : (
                          <div>
                            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                            <p className="text-gray-600">Click to upload trouser image</p>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Top Measurements Step */}
              {((orderFlow === 'indirect' && currentStep === 2) || (orderFlow === 'direct' && currentStep === 1)) && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-base mb-3 block">Size Selection</Label>
                    <RadioGroup value={orderData.topSize} onValueChange={(value) => handleInputChange('topSize', value)} data-testid="top-size-radio-group">
                      <div className="flex items-center space-x-2 mb-2">
                        <RadioGroupItem value="custom" id="custom-top" data-testid="radio-custom-top" />
                        <Label htmlFor="custom-top" className="cursor-pointer">Custom Measurements</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="standard" id="standard-top" data-testid="radio-standard-top" />
                        <Label htmlFor="standard-top" className="cursor-pointer">Standard Size</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {orderData.topSize === 'standard' && (
                    <Select onValueChange={(value) => handleInputChange('topStandardSize', value)} data-testid="top-standard-size-select">
                      <SelectTrigger>
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        {standardSizes.map(size => (
                          <SelectItem key={size} value={size} data-testid={`size-option-${size}`}>{size}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {orderData.topSize === 'custom' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="shoulder">Shoulder (inches)</Label>
                        <Input
                          id="shoulder"
                          type="number"
                          value={orderData.shoulder}
                          onChange={(e) => handleInputChange('shoulder', e.target.value)}
                          placeholder="e.g., 16"
                          data-testid="shoulder-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="neck">Neck Type</Label>
                        <Select value={orderData.neck} onValueChange={(value) => handleInputChange('neck', value)} data-testid="neck-select">
                          <SelectTrigger id="neck">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {neckTypes.map(type => (
                              <SelectItem key={type} value={type} data-testid={`neck-option-${type}`}>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="arm">Arm Length (inches)</Label>
                        <Input
                          id="arm"
                          type="number"
                          value={orderData.arm}
                          onChange={(e) => handleInputChange('arm', e.target.value)}
                          placeholder="e.g., 22"
                          data-testid="arm-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="chest">Chest (inches)</Label>
                        <Input
                          id="chest"
                          type="number"
                          value={orderData.chest}
                          onChange={(e) => handleInputChange('chest', e.target.value)}
                          placeholder="e.g., 38"
                          data-testid="chest-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="topWaist">Waist (inches)</Label>
                        <Input
                          id="topWaist"
                          type="number"
                          value={orderData.topWaist}
                          onChange={(e) => handleInputChange('topWaist', e.target.value)}
                          placeholder="e.g., 32"
                          data-testid="top-waist-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="topLength">Length (inches)</Label>
                        <Input
                          id="topLength"
                          type="number"
                          value={orderData.topLength}
                          onChange={(e) => handleInputChange('topLength', e.target.value)}
                          placeholder="e.g., 42"
                          data-testid="top-length-input"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Measurements Step */}
              {((orderFlow === 'indirect' && currentStep === 3) || (orderFlow === 'direct' && currentStep === 2)) && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-base mb-3 block">Size Selection</Label>
                    <RadioGroup value={orderData.bottomSize} onValueChange={(value) => handleInputChange('bottomSize', value)} data-testid="bottom-size-radio-group">
                      <div className="flex items-center space-x-2 mb-2">
                        <RadioGroupItem value="custom" id="custom-bottom" data-testid="radio-custom-bottom" />
                        <Label htmlFor="custom-bottom" className="cursor-pointer">Custom Measurements</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="standard" id="standard-bottom" data-testid="radio-standard-bottom" />
                        <Label htmlFor="standard-bottom" className="cursor-pointer">Standard Size</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {orderData.bottomSize === 'standard' && (
                    <Select onValueChange={(value) => handleInputChange('bottomStandardSize', value)} data-testid="bottom-standard-size-select">
                      <SelectTrigger>
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        {standardSizes.map(size => (
                          <SelectItem key={size} value={size} data-testid={`bottom-size-option-${size}`}>{size}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {orderData.bottomSize === 'custom' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="bottomWaist">Waist (inches)</Label>
                        <Input
                          id="bottomWaist"
                          type="number"
                          value={orderData.bottomWaist}
                          onChange={(e) => handleInputChange('bottomWaist', e.target.value)}
                          placeholder="e.g., 32"
                          data-testid="bottom-waist-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="ropeType">Rope Type</Label>
                        <Select value={orderData.ropeType} onValueChange={(value) => handleInputChange('ropeType', value)} data-testid="rope-type-select">
                          <SelectTrigger id="ropeType">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ropeTypes.map(type => (
                              <SelectItem key={type} value={type} data-testid={`rope-option-${type}`}>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="bottom">Bottom (inches)</Label>
                        <Input
                          id="bottom"
                          type="number"
                          value={orderData.bottom}
                          onChange={(e) => handleInputChange('bottom', e.target.value)}
                          placeholder="e.g., 14"
                          data-testid="bottom-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="thigh">Thigh (inches)</Label>
                        <Input
                          id="thigh"
                          type="number"
                          value={orderData.thigh}
                          onChange={(e) => handleInputChange('thigh', e.target.value)}
                          placeholder="e.g., 24"
                          data-testid="thigh-input"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="bottomLength">Length (inches)</Label>
                        <Input
                          id="bottomLength"
                          type="number"
                          value={orderData.bottomLength}
                          onChange={(e) => handleInputChange('bottomLength', e.target.value)}
                          placeholder="e.g., 40"
                          data-testid="bottom-length-input"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3D Model & Add-ons Step */}
              {((orderFlow === 'indirect' && currentStep === 4) || (orderFlow === 'direct' && currentStep === 3)) && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-base mb-3 block">Top Design</Label>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {topDesigns.map(design => (
                        <div
                          key={design.value}
                          onClick={() => handleInputChange('topDesign', design.value)}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            orderData.topDesign === design.value
                              ? 'border-pink-500 bg-pink-50'
                              : 'border-gray-200 hover:border-pink-300'
                          }`}
                          data-testid={`top-design-${design.value}`}
                        >
                          <p className="font-semibold text-center">{design.label}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mb-4">
                      <Label htmlFor="topColor">Top Color</Label>
                      <div className="flex items-center space-x-3">
                        <Input
                          id="topColor"
                          type="color"
                          value={orderData.topColor}
                          onChange={(e) => handleInputChange('topColor', e.target.value)}
                          className="w-20 h-10"
                          data-testid="top-color-input"
                        />
                        <span className="text-sm text-gray-600">{orderData.topColor}</span>
                      </div>
                    </div>
                    <Model3DViewer garmentType={orderData.topDesign} garmentColor={orderData.topColor} />
                  </div>

                  <div>
                    <Label className="text-base mb-3 block">Bottom Design</Label>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      {bottomDesigns.map(design => (
                        <div
                          key={design.value}
                          onClick={() => handleInputChange('bottomDesign', design.value)}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            orderData.bottomDesign === design.value
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                          data-testid={`bottom-design-${design.value}`}
                        >
                          <p className="font-semibold text-center text-sm">{design.label}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mb-4">
                      <Label htmlFor="bottomColor">Bottom Color</Label>
                      <div className="flex items-center space-x-3">
                        <Input
                          id="bottomColor"
                          type="color"
                          value={orderData.bottomColor}
                          onChange={(e) => handleInputChange('bottomColor', e.target.value)}
                          className="w-20 h-10"
                          data-testid="bottom-color-input"
                        />
                        <span className="text-sm text-gray-600">{orderData.bottomColor}</span>
                      </div>
                    </div>
                    <Model3DViewer garmentType={orderData.bottomDesign} garmentColor={orderData.bottomColor} />
                  </div>

                  <div>
                    <Label className="text-base mb-3 block">Add-ons (Optional)</Label>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="appliques"
                          checked={orderData.appliques}
                          onChange={(e) => handleInputChange('appliques', e.target.checked)}
                          className="w-4 h-4 text-pink-500"
                          data-testid="appliques-checkbox"
                        />
                        <Label htmlFor="appliques" className="cursor-pointer">Add Appliques/Embellishments</Label>
                      </div>
                      <div>
                        <Label htmlFor="attachments">Attachments (Buttons, Laces, etc.)</Label>
                        <Textarea
                          id="attachments"
                          value={orderData.attachments}
                          onChange={(e) => handleInputChange('attachments', e.target.value)}
                          placeholder="Describe any specific attachments you want..."
                          rows={3}
                          data-testid="attachments-textarea"
                        />
                      </div>
                      <div>
                        <Label htmlFor="voiceMessage">Special Instructions</Label>
                        <Textarea
                          id="voiceMessage"
                          value={orderData.voiceMessage}
                          onChange={(e) => handleInputChange('voiceMessage', e.target.value)}
                          placeholder="Any special instructions for the tailor..."
                          rows={3}
                          data-testid="voice-message-textarea"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="border-2"
              data-testid="previous-step-btn"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStep < maxSteps ? (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover"
                data-testid="next-step-btn"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleAddToCart}
                className="bg-gradient-to-r from-green-500 to-teal-600 text-white btn-hover"
                data-testid="add-to-cart-btn"
              >
                Add to Cart
              </Button>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PlaceOrderPage;