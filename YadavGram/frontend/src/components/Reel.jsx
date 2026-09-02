import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ReelCard from './ReelCard'

const Reel = () => {
    const {reelData} = useSelector(state => state.reel)
    const navigate = useNavigate();
    console.log("reelData : " , reelData)
  return (
    <div className='w-screen  h-screen flex items-center justify-center overflow-hidden bg-slate-900 text-gray-100'>
       
          {/* header section back button  */}
            <div
                className='cursor-pointer w-full h-25 flex items-center gap-6 p-6 fixed left-3 top-4 '
            >
                <ArrowLeft
                    onClick={() => { navigate(`/`) }}
                    className='w-10 h-10' />

                <div>
                    <h1 className='text-gray-100 text-3xl font-semibold '> Reels</h1>
                </div>
            </div>

        {/* Reel card component  */}

       <div className='h-200 w-250  rounded-4xl relative overflow-y-scroll  '>
         <ReelCard media={reelData[0].media} />
         <ReelCard media={reelData[1].media} />
         <ReelCard media={reelData[2].media} />
       </div>

    </div>
  )
}

export default Reel
