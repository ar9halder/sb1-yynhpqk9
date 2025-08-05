import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We use only the finest materials and craftsmanship in every piece we create.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our skilled artisans and designers bring decades of experience to every project.'
    },
    {
      icon: Clock,
      title: '25+ Years',
      description: 'Over two decades of excellence in furniture design and manufacturing.'
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our priority, with personalized service and support.'
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Halder Furnitures
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 1998, Halder Furnitures has been a pioneer in creating exceptional 
              furniture that combines timeless design with modern functionality. Our journey 
              began with a simple vision: to craft furniture that doesn't just fill spaces, 
              but transforms them into havens of comfort and style.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every piece in our collection is meticulously designed and crafted by our team 
              of skilled artisans who share our passion for excellence. We believe that 
              furniture should be more than functional – it should tell a story, reflect 
              your personality, and enhance your daily life.
            </p>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-maroon-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-maroon-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Our Workshop"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-maroon-600 rounded-2xl flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-2xl font-bold">25+</div>
                <div className="text-sm">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;