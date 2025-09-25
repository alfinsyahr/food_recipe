import React from 'react';

export default function ButtonFeatured({ text }: { text: string }) {
  return (
    <button className='h-[40px] w-[110px] bg-[#299617] rounded-lg transition-transform duration-200 hover:scale-105 font-bold text-[14px]'>
      {text}
    </button>
  );
}
