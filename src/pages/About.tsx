import React from 'react';
import { Target, Eye, Users, Award, Truck, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology to solve real-world logistics challenges'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Building bridges between shippers, transporters, and fleet owners'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering superior service and continuous improvement'
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Providing complete visibility and trust in every transaction'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Active Vehicles' },
    { number: '50,000+', label: 'Loads Delivered' },
    { number: '500+', label: 'Partner Companies' },
    { number: '98%', label: 'Customer Satisfaction' }
  ];

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              About HighwayHub
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              We are on a mission to modernize transport logistics with digital infrastructure, 
              addressing fragmented operations, empty return loads, and lack of tracking in the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                To modernize transport logistics with comprehensive digital infrastructure that connects 
                every stakeholder in the supply chain. We believe in creating a transparent, efficient, 
                and profitable ecosystem for all participants.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                HighwayHub was built to address the core challenges of the logistics industry: 
                fragmented operations, inefficient empty return loads, and the complete lack of 
                real-time tracking and visibility.
              </p>
              
              <div className="mt-8 flex items-center space-x-4">
                <div className="bg-blue-600 p-3 rounded-full">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900">Digital Transformation</h3>
                  <p className="text-gray-600">Leading the industry into the digital age</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Key Challenges We Solve</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-200 mt-1 flex-shrink-0" />
                  <span>Fragmented operations across multiple platforms</span>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-200 mt-1 flex-shrink-0" />
                  <span>High percentage of empty return trips</span>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-200 mt-1 flex-shrink-0" />
                  <span>Lack of real-time tracking and visibility</span>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="h-6 w-6 text-blue-200 mt-1 flex-shrink-0" />
                  <span>Poor communication between stakeholders</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by transport professionals nationwide
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Our Vision
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              To become India's leading digital logistics platform, creating a connected ecosystem 
              where every mile is optimized, every load is tracked, and every stakeholder prospers.
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Building the Future of Logistics
            </h3>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              We envision a world where technology seamlessly integrates with traditional logistics, 
              creating unprecedented efficiency, transparency, and profitability for all stakeholders 
              in the transport ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Experienced professionals driving innovation in logistics
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-48 h-48 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="h-24 w-24 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">Leadership Member</h3>
                <p className="text-blue-600 mb-3">Executive Position</p>
                <p className="text-gray-600 text-sm">
                  Experienced professional with deep expertise in logistics and technology innovation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;