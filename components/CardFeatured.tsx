import React from 'react';
import Image from 'next/image';
import ButtonFeatured from './ButtonFeatured';

export default function CardFeatured({
  imgsrc,
  category,
  title,
  description,
}: {
  imgsrc: string;
  title: string;
  category: string;
  description: string;
}) {
  return (
    <div className='flex flex-col w-1/4 bg-white shadow-lg rounded-lg transition-transform duration-200 hover:scale-105'>
      <div className='transition-transform duration-200 hover:scale-105 shadow-lg'>
        <Image
          src={imgsrc}
          alt='{title}'
          width={276}
          height={192}
          style={{ borderRadius: '5px' }}
          className='w-full h-[192px] object-cover rounded-md'
        />
      </div>
      <div className='my-[16px] mx-[16px]'>
        <div className='flex items-center justify-center my-[16px] h-[22px] w-[80px] bg-[#4F97A3] rounded-lg'>
          <p className='text-[12px] font-bold'>{category}</p>
        </div>
        <h2 className='text-[20px] my-[16px]'>{title}</h2>
        <p className='text-[14px] my-[16px]'>{description}</p>
      </div>
      <div className='flex mt-[15px] mb-[18px] mx-[16px] justify-end mt-auto'>
        <ButtonFeatured text='View Recipe' />
      </div>
    </div>
  );
}
