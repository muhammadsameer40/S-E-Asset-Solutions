import React from 'react';
import { ArrowRight, TrendingUp, Shield, Users, Award, CheckCircle } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: TrendingUp,
      title: 'Finance Expertise',
      description: 'Deep understanding of asset financing and funding solutions'
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Reliable and transparent asset finance services you can count on'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Personalized financing solutions tailored to your specific needs'
    },
    {
      icon: Award,
      title: 'Professional Excellence',
      description: 'Committed to delivering the highest standards of finance service'
    }
  ];

  const services = [
    'Asset Finance Solutions',
    'Equipment Financing',
    'Commercial Vehicle Finance',
    'Business Asset Funding',
    'Finance Application Support'
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
            alt="Professional Asset Finance" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Professional
              <span className="text-pink-400 block">Asset Finance</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              S&E Asset Solutions provides expert asset finance services, helping you secure 
              the funding you need for your business assets and equipment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>Get Finance Today</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="border-2 border-pink-400 text-pink-400 px-8 py-4 rounded-lg font-semibold hover:bg-pink-400 hover:text-black transition-all duration-200"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose S&E Asset Solutions?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We combine industry expertise with personalized service to deliver 
              exceptional asset finance solutions for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gray-800 hover:bg-gray-700 transition-all duration-200 hover:shadow-lg border border-gray-700"
              >
                <div className="bg-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Comprehensive Asset Finance Services
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                From initial consultation to funding approval, we provide 
                end-to-end asset finance services designed to help you acquire 
                the equipment and assets your business needs.
              </p>
              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-pink-400 flex-shrink-0" />
                    <span className="text-gray-300 font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-600 to-pink-800 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-pink-100 mb-6 leading-relaxed">
                Contact us today for a consultation and discover how we can help 
                you secure the asset finance you need.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Finance Your Business Assets Together
          </h2>
          <p className="text-xl text-pink-100 mb-8 leading-relaxed">
            Partner with S&E Asset Solutions and take the first step towards 
            acquiring the equipment and assets your business needs to grow.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-pink-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Start Your Finance Journey
          </button>
        </div>
      </section>
    </div>
  );
}