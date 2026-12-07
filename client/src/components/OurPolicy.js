import React from 'react';

const OurPolicy = () => {
  const policies = [
    {
      icon: '/assets/exchange_icon.png',
      title: 'Easy Exchange Policy',
      description:
        'We offer a complimentary, effortless size and silhouette exchange on every order.',
    },
    {
      icon: '/assets/quality_icon.png',
      title: '7 Days Return Policy',
      description:
        'Enjoy a 7-day free return window with scheduled doorstep courier collection.',
    },
    {
      icon: '/assets/support_img.png',
      title: 'Best Customer Support',
      description:
        'Our atelier client advisors are available 24/7 for sizing, styling, and order care.',
    },
  ];

  return (
    <section className="bg-[#FAF8F9] border-y border-[#E5E1E6] py-14 lg:py-16">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {policies.map((policy, idx) => (
          <div
            key={policy.title}
            className={`flex flex-col items-center gap-3 px-6 ${
              idx === 1 ? 'md:border-x md:border-[#E5E1E6]' : ''
            }`}
          >
            <img
              src={policy.icon}
              alt={policy.title}
              className="w-11 h-11 object-contain mb-1"
            />
            <h3 className="font-title text-[15px] font-semibold text-[#3A383A]">
              {policy.title}
            </h3>
            <p className="font-body text-[13px] leading-5 text-[#6E6A6F] max-w-xs">
              {policy.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurPolicy;
