 import React from 'react';
import { Target, Eye, Award, Users, TrendingUp, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We operate with complete transparency and honesty in all our finance dealings'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality asset finance service and results'
    },
    {
      icon: Users,
      title: 'Client-First',
      description: 'Your business success is our priority, and we tailor finance solutions to your needs'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Leveraging cutting-edge finance strategies and funding solutions'
    }
  ];

  const stats = [
    { number: '100+', label: 'Satisfied Clients' },
    { number: '$50M+', label: 'Assets Financed' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Client Support' }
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
              About
              <span className="text-pink-400 block">S&E Asset Solutions</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We are a dedicated team of asset finance professionals committed to 
              helping our clients secure the funding they need for business equipment and assets.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center mb-6">
                <div className="bg-pink-600 p-3 rounded-lg mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                To provide exceptional asset finance services that empower our clients 
                to acquire the equipment and assets they need to grow their businesses. 
                We strive to build long-term relationships based on trust, expertise, 
                and consistent funding solutions.
              </p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center mb-6">
                <div className="bg-pink-600 p-3 rounded-lg mr-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                To become the leading asset finance provider in Australia, recognized 
                for our innovative funding solutions, client-centric service, and ability to 
                deliver superior finance outcomes in an ever-evolving business landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              These principles guide everything we do and shape our relationships with clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-700"
              >
                <div className="bg-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 text-center">
                  {value.title}
                </h3>
                <p className="text-gray-300 text-center leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">100% CUSTOMER SATISFACTION</h2>
          
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
          </div>
          
          <div className="prose prose-lg mx-auto text-gray-300">
            <p className="text-xl leading-relaxed mb-6">
              S&E Asset Solutions was founded with a simple yet powerful vision: to democratize 
              access to professional asset finance services and help businesses acquire the equipment 
              and assets they need to grow and succeed.
            </p>
            
            <p className="leading-relaxed mb-6">
              As a growing company in the asset finance space, we understand the challenges 
              that come with securing funding for business equipment and assets. Our team is dedicated to 
              providing personalized service and expert guidance to help our clients achieve 
              their business objectives through strategic asset financing.
            </p>
            
            <p className="leading-relaxed mb-6">
              We believe that successful asset finance requires more than just funding knowledge—it 
              demands a deep understanding of each client's unique business circumstances, growth goals, and 
              financial requirements. This client-centric approach is what sets us apart in the industry.
            </p>
            
            <p className="leading-relaxed">
              As we continue to grow and evolve, our commitment remains unchanged: to provide 
              exceptional service, maintain the highest ethical standards, and help our clients 
              build successful businesses through strategic asset financing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}