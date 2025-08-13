import React, { useState } from 'react';
import { 
  Truck, 
  FileText, 
  MapPin, 
  Wrench, 
  Users, 
  Search, 
  Navigation, 
  AlertCircle,
  Camera,
  Star,
  TrendingUp,
  BarChart3,
  Fuel,
  DollarSign
} from 'lucide-react';

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState('vehicle');

  const tabs = [
    { id: 'vehicle', label: 'Vehicle Management', icon: Truck },
    { id: 'request', label: 'Request Management', icon: Search },
    { id: 'tracking', label: 'Trip Monitoring & GPS', icon: MapPin },
    { id: 'amenities', label: 'Nearby Services', icon: Star },
    { id: 'optimization', label: 'Return Load Optimization', icon: TrendingUp }
  ];

  const amenities = [
    {
      name: 'Highway Dhaba',
      type: 'Restaurant',
      image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
      distance: '2.3 km'
    },
    {
      name: 'Trucker\'s Rest Inn',
      type: 'Hotel',
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.2,
      distance: '1.8 km'
    },
    {
      name: 'Fuel Stop Cafe',
      type: 'Restaurant',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      distance: '0.9 km'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'vehicle':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">Complete Vehicle Management</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Vehicle Profiles</h4>
                    <p className="text-gray-600">Comprehensive vehicle registration, insurance, and documentation management</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Digital Document Vault</h4>
                    <p className="text-gray-600">Secure storage and easy access to all vehicle documents</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Wrench className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Maintenance Alerts</h4>
                    <p className="text-gray-600">Automated reminders for servicing, insurance renewal, and compliance</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Driver Assignment</h4>
                    <p className="text-gray-600">Easy driver allocation and performance tracking</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <div className="flex items-center space-x-4 mb-4">
                  <Truck className="h-8 w-8 text-blue-600" />
                  <div>
                    <h4 className="font-semibold text-navy-900">MH 12 AB 1234</h4>
                    <p className="text-gray-600">Tata LPT 1618</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Insurance</p>
                    <p className="font-semibold text-green-600">Valid till Mar 2025</p>
                  </div>
                  <div>
                    <p className="text-gray-500">PUC</p>
                    <p className="font-semibold text-yellow-600">Expires in 15 days</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="font-semibold text-navy-900 mb-4">Recent Maintenance</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Engine Service</span>
                    <span className="text-sm text-gray-500">15 Jan 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tire Replacement</span>
                    <span className="text-sm text-gray-500">8 Jan 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'request':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">Smart Load Management</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Search className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Advanced Filtering</h4>
                    <p className="text-gray-600">Filter loads by location, weight, time, and route preferences</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Navigation className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Load Marketplace</h4>
                    <p className="text-gray-600">Browse and bid on available loads in real-time</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Auto-Matching</h4>
                    <p className="text-gray-600">AI-powered matching based on route optimization and capacity</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <h4 className="font-semibold text-navy-900 mb-6">Available Loads</h4>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-semibold text-navy-900">Mumbai → Delhi</h5>
                    <span className="text-blue-600 font-semibold">₹45,000</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">Electronics goods • 18 tons</p>
                  <p className="text-gray-500 text-xs">Posted 2 hours ago</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-green-600">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-semibold text-navy-900">Pune → Bangalore</h5>
                    <span className="text-green-600 font-semibold">₹32,000</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">Textiles • 15 tons</p>
                  <p className="text-gray-500 text-xs">Posted 4 hours ago</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-600">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-semibold text-navy-900">Chennai → Hyderabad</h5>
                    <span className="text-orange-600 font-semibold">₹28,000</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">Industrial equipment • 20 tons</p>
                  <p className="text-gray-500 text-xs">Posted 6 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'tracking':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">Real-time GPS Monitoring</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Live Tracking Map</h4>
                    <p className="text-gray-600">Real-time vehicle location with route visualization</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <AlertCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Geofencing Alerts</h4>
                    <p className="text-gray-600">Automatic notifications for route deviations and stops</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">POD Uploads</h4>
                    <p className="text-gray-600">Digital proof of delivery with photo and signature capture</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Navigation className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Live Delivery Status</h4>
                    <p className="text-gray-600">Real-time updates for shippers and consignees</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <h4 className="font-semibold text-navy-900 mb-4">Live Trip Status</h4>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="h-16 w-16 text-gray-400" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Location</span>
                    <span className="font-semibold">Nashik, Maharashtra</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Distance Covered</span>
                    <span className="font-semibold">245 km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ETA</span>
                    <span className="font-semibold text-green-600">2 hours 15 mins</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="font-semibold text-navy-900 mb-4">Recent Alerts</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Vehicle entered delivery zone</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Extended stop detected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'amenities':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">Rest & Eat Services</h3>
              <p className="text-gray-600 mb-8">
                Discover nearby hotels, restaurants, and essential services along your route. 
                Make informed decisions with ratings, reviews, and real-time availability.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Verified Ratings</h4>
                    <p className="text-gray-600">Authentic reviews from fellow truck drivers</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Navigation className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Turn-by-Turn Directions</h4>
                    <p className="text-gray-600">GPS navigation to your selected destination</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-2">Distance & ETA</h4>
                    <p className="text-gray-600">Accurate distance and arrival time estimates</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <h4 className="font-semibold text-navy-900 mb-6">Nearby Services</h4>
              <div className="space-y-4">
                {amenities.map((amenity, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex space-x-4">
                      <img
                        src={amenity.image}
                        alt={amenity.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-semibold text-navy-900">{amenity.name}</h5>
                          <span className="text-sm text-gray-500">{amenity.distance}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{amenity.type}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-semibold">{amenity.rating}</span>
                          </div>
                          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors">
                            Get Directions
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'optimization':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-navy-900 mb-6">AI-Powered Optimization</h3>
              <p className="text-gray-600 mb-8">
                Maximize your profitability with intelligent return load matching and route optimization. 
                Our AI algorithms analyze historical data and real-time market conditions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border-l-4 border-green-500">
                  <Fuel className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-green-600 mb-1">2,850</div>
                  <div className="text-sm text-gray-600">Liters Fuel Saved</div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border-l-4 border-blue-500">
                  <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-blue-600 mb-1">147</div>
                  <div className="text-sm text-gray-600">Return Trips Matched</div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm text-center border-l-4 border-purple-500">
                  <DollarSign className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-purple-600 mb-1">₹4.2L</div>
                  <div className="text-sm text-gray-600">Additional Profit</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h5 className="font-semibold text-navy-900 mb-2">Weekly Performance</h5>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Empty Miles Reduced</span>
                    <span className="font-semibold text-green-600">↓ 35%</span>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h5 className="font-semibold text-navy-900 mb-2">Route Efficiency</h5>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Average Route Optimization</span>
                    <span className="font-semibold text-blue-600">↑ 28%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <h4 className="font-semibold text-navy-900 mb-6">Optimization Analytics</h4>
              
              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <h5 className="font-semibold text-navy-900 mb-4">Monthly Savings Trend</h5>
                <div className="h-32 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-16 w-16 text-blue-600" />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h5 className="font-semibold text-navy-900 mb-4">Smart Recommendations</h5>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-600">Consider return load from Delhi to Mumbai (15% profit increase)</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-600">Route via NH-8 saves 45 minutes and ₹850 in fuel</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-600">Peak traffic alert: Consider departure after 11 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              Powerful Features for Modern Logistics
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto">
              Comprehensive tools designed to streamline your transport operations, 
              increase efficiency, and maximize profitability.
            </p>
          </div>
        </div>
      </section>

      {/* Features Tabs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm md:text-base transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-blue-600 hover:border-blue-200'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {renderTabContent()}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience These Features?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of transport professionals who are already benefiting from HighwayHub's advanced features.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300">
              Start Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;