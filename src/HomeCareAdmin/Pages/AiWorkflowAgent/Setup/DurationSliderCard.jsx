import React, { useState } from 'react'
import { Slider } from '@mui/material';

export default function DurationSliderCard({
  icon = "ri-hashtag",      // default icon
  title = "Title",
  description = "Description goes here...",
  min = 10,
  max = 36000,
  defaultValue = 45
}) {
  const [value, setValue] = useState(defaultValue);

  const handleSliderChange = (e, newValue) => {
    setValue(newValue);
  };
 
  return (
    <div>
        <div className='bg-[#f8f9fa] py-2 px-3 grid grid-cols-12 items-center gap-3'>
            <div className='col-span-1'>
                <div className='w-10 h-10 rounded-lg flex items-center justify-center text-white bg-[#0a91d5]'>
                <i className={`${icon} text-lg`} />
                </div>
            </div>
            <div className='col-span-7'>
                <h2 className='text-[18px] font-semibold'>{title}</h2>
                <p className='text-sm text-gray-700'>{description}</p>
            </div>
            <div className='col-span-3'>
                <Slider
                value={value}
                onChange={handleSliderChange}
                min={min}
                max={max}
                className='py-1'
                />
                <p className='flex justify-between text-sm text-gray-500 mt-1'>
                <span>{min} sec</span>
                <span>{max} sec</span>
                </p>
            </div>
            <div className='col-span-1'>
                <p className='border p-3 border-blue-500 text-center rounded-lg font-medium text-blue-700'>
                {value}
                </p>
            </div>
        </div>
    </div>
  )
}
