import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Truck, 
  MapPin, 
  FileText, 
  Settings, 
  Plus, 
  Filter,
  Navigation,
  Clock,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Star,
  TrendingUp
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState('overview');
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  const [vehicles] = useState([
    { 
      id: '1', 
      number: 'MH 12 AB 1234', 
      type: 'Tata LPT 1618', 
      status: 'On Trip', 
      location: 'Mumbai - Pune Highway',
      driver: 'Rajesh Kumar',
      eta: '2 hours'
    },
    { 
      id: '2', 
      number: 'GJ 05 CD 5678', 
      type: 'Ashok Leyland', 
      status: 'Available', 
      location: 'Surat Depot',
      driver: 'Amit Patel',
      eta: 'Ready'
    },
    { 
      id: '3', 
      number: 'UP 16 EF 9012', 
      type: 'Mahindra Blazo', 
      status: 'Maintenance', 
      location: 'Delhi Service Center',
      driver: 'Vikram Singh',
      eta: '1 day'
    }
  ]);

  const [trips] = useState([
    {
      id: '1',
      origin: 'Mumbai',
      destination: 'Delhi',
      cargo: 'Electronics',
      weight: '18 tons',
      price: '₹45,000',
      status: 'active',
      progress: 65
    },
    {
      id: '2',
      origin: 'Pune',
      destination: 'Bangalore',
      cargo: 'Textiles',
      weight: '15 tons',
      price: '₹32,000',
      status: 'completed',
      progress: 100
    },
    {
      id: '3',
      origin: 'Chennai',
      destination: 'Hyderabad',
      cargo: 'Industrial Equipment',
      weight: '20 tons',
      price: '₹28,000',
      status: 'pending',
      progress: 0
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'on trip':
      case 'active':
        return 'text-blue-600 bg-blue-100';
      case 'available':
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'maintenance':
      case 'pending':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const renderFleetOwnerDashboard = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Map Section */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-navy-900">Live Fleet Tracking</h2>
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Vehicle</span>
            </button>
          </div>
          
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive map showing real-time vehicle locations</p>
              <p className="text-sm text-gray-500 mt-2">Click on vehicle pins to view details</p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{vehicles.filter(v => v.status === 'On Trip').length}</div>
              <div className="text-sm text-gray-600">Active Trips</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{vehicles.filter(v => v.status === 'Available').length}</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{vehicles.filter(v => v.status === 'Maintenance').length}</div>
              <div className="text-sm text-gray-600">Maintenance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Vehicle List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-navy-900">Fleet Status</h3>
            <Filter className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-navy-900">{vehicle.number}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                    {vehicle.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-1">{vehicle.type}</div>
                <div className="text-sm text-gray-500 mb-2">{vehicle.location}</div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Driver: {vehicle.driver}</span>
                  <span className="font-medium text-blue-600">{vehicle.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">Recent Activity</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="text-gray-600">Trip completed: Mumbai → Delhi</p>
                <p className="text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="text-gray-600">Vehicle MH 12 AB 1234 started journey</p>
                <p className="text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div className="text-sm">
                <p className="text-gray-600">Maintenance scheduled for UP 16 EF 9012</p>
                <p className="text-gray-500">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTransporterDashboard = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* Trip Booking Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-navy-900 mb-6">Book New Trip</h2>
          
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Origin</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Pickup location"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Drop location"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cargo Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Electronics</option>
                <option>Textiles</option>
                <option>Industrial Equipment</option>
                <option>Food Products</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (tons)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="18"
              />
            </div>
            
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Search Available Loads
              </button>
            </div>
          </form>
        </div>

        {/* Current Trips */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">My Trips</h3>
          
          <div className="space-y-4">
            {trips.map((trip) => (
              <div key={trip.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-navy-900">{trip.origin} → {trip.destination}</h4>
                    <p className="text-sm text-gray-600">{trip.cargo} • {trip.weight}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{trip.price}</div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </span>
                  </div>
                </div>
                
                {trip.status === 'active' && (
                  <div className="mt-3">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{trip.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${trip.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Return Load Suggestions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-navy-900">Return Load Suggestions</h3>
          </div>
          
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="font-semibold text-navy-900 text-sm">Delhi → Mumbai</div>
              <div className="text-sm text-gray-600">Auto Parts • 15 tons</div>
              <div className="text-sm font-semibold text-blue-600">₹38,000</div>
            </div>
            
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="font-semibold text-navy-900 text-sm">Bangalore → Chennai</div>
              <div className="text-sm text-gray-600">Pharmaceuticals • 12 tons</div>
              <div className="text-sm font-semibold text-green-600">₹29,000</div>
            </div>
          </div>
          
          <button className="w-full mt-4 text-blue-600 font-semibold py-2 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
            View All Suggestions
          </button>
        </div>

        {/* Digital Documents */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-navy-900">Digital Documents</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Driving License</span>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Vehicle RC</span>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Insurance</span>
              <AlertCircle className="h-4 w-4 text-orange-500" />
            </div>
          </div>
          
          <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Upload Documents
          </button>
        </div>
      </div>
    </div>
  );

  const renderShipperDashboard = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* Post Load Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-navy-900 mb-6">Post New Load</h2>
          
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Pickup address"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Location</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Delivery address"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cargo Description</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Electronics, Textiles"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget (₹)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="45000"
              />
            </div>
            
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Post Load Request
              </button>
            </div>
          </form>
        </div>

        {/* Load History */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">Load History</h3>
          
          <div className="space-y-4">
            {trips.map((trip) => (
              <div key={trip.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-navy-900">{trip.origin} → {trip.destination}</h4>
                    <p className="text-sm text-gray-600">{trip.cargo} • {trip.weight}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{trip.price}</div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </span>
                  </div>
                </div>
                
                {trip.status === 'active' && (
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-sm text-gray-600">In Transit</span>
                    <button className="text-blue-600 text-sm font-semibold hover:underline">
                      Track Shipment
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">Overview</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Active Shipments</span>
              <span className="text-2xl font-bold text-blue-600">3</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Completed This Month</span>
              <span className="text-2xl font-bold text-green-600">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Spent</span>
              <span className="text-2xl font-bold text-navy-900">₹5.2L</span>
            </div>
          </div>
        </div>

        {/* Transporter Messages */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">Messages</h3>
          
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="font-semibold text-navy-900 text-sm">Rajesh Kumar</div>
              <div className="text-sm text-gray-600">Your shipment will reach by 6 PM today</div>
              <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
            </div>
            
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold text-navy-900 text-sm">Amit Transport</div>
              <div className="text-sm text-gray-600">Interested in your Mumbai-Delhi load</div>
              <div className="text-xs text-gray-500 mt-1">4 hours ago</div>
            </div>
          </div>
          
          <button className="w-full mt-4 text-blue-600 font-semibold py-2 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
            View All Messages
          </button>
        </div>
      </div>
    </div>
  );

  const renderDashboardContent = () => {
    switch (user?.role) {
      case 'fleet-owner':
        return renderFleetOwnerDashboard();
      case 'transporter':
        return renderTransporterDashboard();
      case 'shipper':
        return renderShipperDashboard();
      default:
        return renderFleetOwnerDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-navy-900">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-gray-600 capitalize">
                {user?.role?.replace('-', ' ')} Dashboard
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderDashboardContent()}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
        <div className="grid grid-cols-4 py-2">
          <button className="flex flex-col items-center py-2 text-blue-600">
            <Truck className="h-5 w-5" />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          <button className="flex flex-col items-center py-2 text-gray-600">
            <Navigation className="h-5 w-5" />
            <span className="text-xs mt-1">Trips</span>
          </button>
          <button className="flex flex-col items-center py-2 text-gray-600">
            <FileText className="h-5 w-5" />
            <span className="text-xs mt-1">Documents</span>
          </button>
          <button className="flex flex-col items-center py-2 text-gray-600">
            <Settings className="h-5 w-5" />
            <span className="text-xs mt-1">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;