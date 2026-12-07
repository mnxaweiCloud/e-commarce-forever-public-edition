import React from 'react';

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex items-center gap-3">
      <h2 className="font-headline text-[24px] sm:text-[28px] font-medium leading-9 text-[#3A383A] uppercase tracking-wide">
        <span className="text-[#6E6A6F] font-normal">{text1}</span> {text2}
      </h2>
      <span className="w-10 h-0.5 bg-[#C288A4] inline-block" aria-hidden="true" />
    </div>
  );
};

export default Title;
