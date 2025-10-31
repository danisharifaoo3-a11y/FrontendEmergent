import React, { useState } from 'react';
import { Package, Clock, Scissors, CheckCircle, Truck, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const OrderTrackingPage = () => {
  // Mock orders data
  const [orders] = useState([
    {
      id: 'SO12345ABC',
      dateOrdered: '2025-01-15',
      status: 'stitching',
      progress: 60,
      tailor: 'Master Tailor Ahmed',
      items: 'Kamees + Shalwar',
      total: 3500,
      estimatedDelivery: '2025-01-22',
      stages: [
        { name: 'Handover to Courier (Pickup)', status: 'completed', icon: Truck, date: '2025-01-15' },
        { name: 'Received by Partner', status: 'completed', icon: Package, date: '2025-01-16' },
        { name: 'Cutting', status: 'completed', icon: Scissors, date: '2025-01-17' },
        { name: 'Stitching', status: 'in-progress', icon: Clock, date: 'In Progress' },
        { name: 'Completed', status: 'pending', icon: CheckCircle, date: 'Pending' },
        { name: 'Handover to Courier (Return)', status: 'pending', icon: Truck, date: 'Pending' },
        { name: 'Received by Customer', status: 'pending', icon: MapPin, date: 'Pending' },
      ]
    },
    {
      id: 'SO67890XYZ',
      dateOrdered: '2025-01-10',
      status: 'completed',
      progress: 100,
      tailor: 'Fatima Stitching',
      items: 'Kurti + Trouser',
      total: 2800,
      estimatedDelivery: '2025-01-18',
      stages: [
        { name: 'Handover to Courier (Pickup)', status: 'completed', icon: Truck, date: '2025-01-10' },
        { name: 'Received by Partner', status: 'completed', icon: Package, date: '2025-01-11' },
        { name: 'Cutting', status: 'completed', icon: Scissors, date: '2025-01-12' },
        { name: 'Stitching', status: 'completed', icon: Clock, date: '2025-01-14' },
        { name: 'Completed', status: 'completed', icon: CheckCircle, date: '2025-01-15' },
        { name: 'Handover to Courier (Return)', status: 'completed', icon: Truck, date: '2025-01-16' },
        { name: 'Received by Customer', status: 'completed', icon: MapPin, date: '2025-01-18' },
      ]
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'stitching':
      case 'cutting':
        return 'bg-blue-100 text-blue-700';
      case 'pickup':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Delivered';
      case 'stitching':
        return 'In Progress';
      case 'cutting':
        return 'Cutting';
      case 'pickup':
        return 'Pickup Pending';
      default:
        return 'Processing';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navbar />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">Track Your Orders</h1>

          {orders.length === 0 ? (
            <Card className="border-0 shadow-lg" data-testid="no-orders-message">
              <CardContent className="p-12 text-center">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Orders Yet</h3>
                <p className="text-gray-600 mb-6">Start placing orders to track them here</p>
                <Button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover">
                  Place Your First Order
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {orders.map((order, orderIndex) => (
                <Card key={order.id} className="border-0 shadow-xl" data-testid={`order-card-${orderIndex}`}>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <CardTitle className="text-2xl mb-2">Order #{order.id}</CardTitle>
                        <p className="text-sm text-gray-600">Placed on {new Date(order.dateOrdered).toLocaleDateString()}</p>
                      </div>
                      <Badge className={`${getStatusColor(order.status)} text-sm px-4 py-2`} data-testid={`order-status-badge-${orderIndex}`}>
                        {getStatusLabel(order.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Order Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Tailor</p>
                        <p className="font-semibold">{order.tailor}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Items</p>
                        <p className="font-semibold">{order.items}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total</p>
                        <p className="font-semibold">PKR {order.total}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Order Progress</span>
                        <span className="text-sm text-gray-600">{order.progress}%</span>
                      </div>
                      <Progress value={order.progress} className="h-3" data-testid={`order-progress-${orderIndex}`} />
                    </div>

                    {/* Order Stages */}
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Order Timeline</h4>
                      <div className="space-y-4">
                        {order.stages.map((stage, stageIndex) => (
                          <div key={stageIndex} className="flex items-start" data-testid={`order-stage-${orderIndex}-${stageIndex}`}>
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                              stage.status === 'completed'
                                ? 'bg-green-100'
                                : stage.status === 'in-progress'
                                ? 'bg-blue-100'
                                : 'bg-gray-100'
                            }`}>
                              <stage.icon className={`w-5 h-5 ${
                                stage.status === 'completed'
                                  ? 'text-green-600'
                                  : stage.status === 'in-progress'
                                  ? 'text-blue-600'
                                  : 'text-gray-400'
                              }`} />
                            </div>
                            <div className="ml-4 flex-1">
                              <p className={`font-medium ${
                                stage.status === 'completed' || stage.status === 'in-progress'
                                  ? 'text-gray-900'
                                  : 'text-gray-500'
                              }`}>
                                {stage.name}
                              </p>
                              <p className="text-sm text-gray-600">{stage.date}</p>
                            </div>
                            {stage.status === 'completed' && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t">
                      {order.status !== 'completed' && (
                        <Button variant="outline" className="border-2" data-testid={`cancel-order-btn-${orderIndex}`}>
                          Cancel Order
                        </Button>
                      )}
                      <Button variant="outline" className="border-2" data-testid={`contact-tailor-btn-${orderIndex}`}>
                        Contact Tailor
                      </Button>
                      {order.status === 'completed' && (
                        <Button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white btn-hover" data-testid={`reorder-btn-${orderIndex}`}>
                          Reorder
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderTrackingPage;
