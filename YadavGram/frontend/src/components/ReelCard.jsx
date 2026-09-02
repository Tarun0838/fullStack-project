import React from 'react'

const ReelCard = ({media}) => {
  return (
    <div className='h-full w-[50%] relative rounded-4xl text-slate-900  bg-gray-200' >
      
      <div className='w-full h-full flex items-center justify-center '>
        <video className='w-full h-full object-cover ' src={media} controls  />
      </div>
    </div>
  )
}

export default ReelCard
