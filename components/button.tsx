import React from 'react';

export default function Button({ text }: { text: string }) {
  return (
    <button className='text-[18px] p-[14px] outline rounded-lg transition-transform duration-200 hover:scale-105 hover:bg-[#299617]'>
      {text}
    </button>
  );
}
