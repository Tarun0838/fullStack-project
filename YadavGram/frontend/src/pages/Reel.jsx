import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ReelCard from '../components/ReelCard'

const Reel = () => {
  const { reelData } = useSelector(state => state.reel)
  const navigate = useNavigate();
  console.log("reelData : ", reelData)
  return (
    <div className='w-screen h-dvh flex items-center justify-center overflow-hidden overscroll-none bg-linear-to-b from-black to-slate-800 text-gray-100'>

      {/* Header section - Back button */}
      <div className='fixed top-2 left-2 lg:top-4 lg:left-4 z-9999 flex items-center gap-2 lg:gap-4 p-2 text-white'>
        <ArrowLeft
          onClick={() => navigate('/')}
          className='w-4 h-4 lg:w-8 lg:h-8 cursor-pointer'
        />

        <h1 className='text-sm lg:text-2xl font-semibold'>
          Reels
        </h1>
      </div>

      {/* Reel card component  */}

      <div className='h-dvh w-full lg:w-130 lg:rounded-4xl relative overflow-y-auto overflow-x-hidden overscroll-y-contain flex flex-col items-center justify-start lg:border-2 border-gray-500 snap-y snap-mandatory scrollbar-none'>


        {/* rendering the reels from reelData to ui */}

        {reelData?.map((reels) => (
          <div
            key={reels._id}
            className='w-full h-dvh min-h-dvh shrink-0 snap-start snap-always'
          >
            <ReelCard reels={reels} />
          </div>
        ))}


      </div>

    </div>
  )
}

export default Reel
