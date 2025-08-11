import React from 'react';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We believe in empowering businesses to reach their full potential through innovative technology solutions.'
    },
    {
      icon: Users,
      title: 'Customer-Centric',
      description: 'Our customers are at the heart of everything we do. Their success is our success.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We continuously push the boundaries of what\'s possible with cutting-edge technology.'
    },
    {
      icon: Award,
      title: 'Excellence Always',
      description: 'We maintain the highest standards in everything we deliver, from product quality to customer service.'
    }
  ];

  const team = [
    {
      name: 'Alex Rivera',
      role: 'CEO & Founder',
      bio: 'Former VP of Engineering at major tech companies. 15+ years building scalable systems.',
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    },
    {
      name: 'Maya Kumar',
      role: 'CTO',
      bio: 'Cloud architecture expert with PhD in Computer Science. Led engineering teams at Fortune 500 companies.',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    },
    {
      name: 'Jordan Smith',
      role: 'Head of Design',
      bio: 'Award-winning designer with expertise in user experience and interface design for SaaS platforms.',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    },
    {
      name: 'Priya Patel',
      role: 'VP of Customer Success',
      bio: 'Customer experience specialist who has helped scale support teams from startup to enterprise.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About intro */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Building the Future of Business Automation
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Founded in 2020, CloudFlow emerged from a simple observation: businesses were spending too much time on 
            repetitive tasks and not enough time on what matters most - growth and innovation. Our team of experienced 
            engineers, designers, and business experts came together to create a platform that would change that.
          </p>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Meet Our Leadership Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
                <h4 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h4>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Company stats */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Our Journey So Far
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">$50M+</div>
              <div className="text-gray-600">Revenue Processed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">500M+</div>
              <div className="text-gray-600">Tasks Automated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600 mb-2">99.99%</div>
              <div className="text-gray-600">Platform Reliability</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Global Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;