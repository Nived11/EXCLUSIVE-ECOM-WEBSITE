import { Truck, Headphones, ShieldCheck } from 'lucide-react';

const Section8 = () => {
  const features = [
    {
      id: 1,
      icon: Truck,
      title: 'FREE AND FAST DELIVERY',
      description: 'Free delivery for all orders over $140',
    },
    {
      id: 2,
      icon: Headphones,
      title: '24/7 CUSTOMER SERVICE',
      description: 'Friendly 24/7 customer support',
    },
    {
      id: 3,
      icon: ShieldCheck,
      title: 'MONEY BACK GUARANTEE',
      description: 'We return money within 30 days',
    },
  ];

  return (
       <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-20 mb-20">

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div key={feature.id} className="flex flex-col items-center text-center">
              {/* Icon Circle */}
              <div className="relative mb-6">
                {/* Outer Gray Circle */}
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                  {/* Inner Black Circle */}
                  <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center">
                    <IconComponent className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-base lg:text-lg font-bold mb-2 uppercase">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Section8;