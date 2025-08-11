import React from 'react';
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Globe, 
  Users, 
  Smartphone,
  Cloud,
  Lock
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description: 'Experience blazing-fast load times and real-time updates with our optimized infrastructure.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with end-to-end encryption and compliance with industry standards.',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Gain deep insights with comprehensive reporting and customizable dashboard views.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Deploy worldwide with our global CDN and multi-region infrastructure support.',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamlessly collaborate with your team using built-in communication and project tools.',
      color: 'from-teal-400 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Access your dashboard anywhere with our responsive design and native mobile apps.',
      color: 'from-red-400 to-pink-500'
    },
    {
      icon: Cloud,
      title: 'Cloud Integration',
      description: 'Connect seamlessly with your existing cloud services and third-party applications.',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      icon: Lock,
      title: 'Data Protection',
      description: 'Your data is protected with automated backups and disaster recovery systems.',
      color: 'from-gray-400 to-gray-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Modern Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to streamline operations, boost productivity, and scale your business efficiently.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;