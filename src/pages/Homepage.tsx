import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, MapPin, DollarSign, Clock, Users, BarChart3, Shield, Zap } from 'lucide-react';

const Homepage: React.FC = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Profitability',
      description: 'Maximize earnings with AI-powered return load optimization and reduced empty miles.'
    },
    {
      icon: Clock,
      title: 'Efficiency',
      description: 'Streamline operations with automated load matching and digital document management.'
    },
    {
      icon: MapPin,
      title: 'Real-time GPS',
      description: 'Track vehicles live with precise GPS monitoring and geofencing alerts.'
    },
    {
      icon: Users,
      title: 'Network Connectivity',
      description: 'Connect with verified shippers, transporters, and fleet owners nationwide.'
    }
  ];

  const testimonials = [
    {
      quote: "HighwayHub transformed our logistics operations. We've reduced empty return trips by 60% and increased profitability significantly.",
      author: "Rajesh Kumar",
      role: "Fleet Owner",
      company: "TransLogistics Pvt Ltd"
    },
    {
      quote: "The real-time tracking and automated load matching has made our business more efficient than ever before.",
      author: "Priya Sharma",
      role: "Transport Manager",
      company: "Swift Cargo Solutions"
    },
    {
      quote: "As a shipper, finding reliable transporters was always challenging. HighwayHub made it seamless and transparent.",
      author: "Amit Patel",
      role: "Logistics Head",
      company: "Industrial Corp"
    }
  ];

  const features = [
    { icon: BarChart3, title: 'AI Optimization', description: 'Smart algorithms for optimal route planning' },
    { icon: Shield, title: 'Transparency', description: 'Complete visibility into your logistics operations' },
    { icon: Zap, title: 'Easy Interface', description: 'Intuitive design for seamless user experience' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-white/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-navy-900 mb-6 leading-tight">
              Revolutionizing Transport Logistics:
              <span className="text-blue-600 block mt-2">The Future of Freight</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
              Unlocking efficiency and profitability for transport businesses through an advanced digital platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/auth"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started
              </Link>
              <Link
                to="/contact"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                Request Demo
              </Link>
              <Link
                to="/features"
                className="text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300"
              >
                Explore Features
              </Link>
            </div>
          </div>
          
          {/* Animated Truck Illustration */}
          <div className="mt-16 flex justify-center">
            <div className="relative">
              <div className="animate-pulse">
                <Truck className="h-32 w-32 text-blue-600" />
              </div>
              <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-2 animate-bounce">
                <MapPin className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Transform Your Logistics Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the power of digital transformation in transport logistics
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-colors duration-300">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Case Animation Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              See HighwayHub in Action
            </h2>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Fleet Management</h3>
                  <p className="text-blue-100">Manage your entire fleet from one dashboard</p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Live Tracking</h3>
                  <p className="text-blue-100">Real-time GPS monitoring and alerts</p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">AI Optimization</h3>
                  <p className="text-blue-100">Smart route and load optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by transport professionals across the country
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-blue-600 text-6xl font-serif mb-4">"</div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  {testimonial.quote}
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-navy-900">{testimonial.author}</p>
                  <p className="text-blue-600">{testimonial.role}</p>
                  <p className="text-gray-500 text-sm">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose HighwayHub */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Why Choose HighwayHub?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology meets practical solutions for modern logistics
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-colors duration-300">
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-navy-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Logistics?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of transport professionals who trust HighwayHub for their logistics needs
          </p>
          <Link
            to="/auth"
            className="bg-blue-600 text-white px-12 py-4 rounded-lg font-semibold text-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Homepage;