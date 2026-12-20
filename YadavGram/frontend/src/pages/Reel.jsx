import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ReelCard from '../components/ReelCard'

const Reel = () => {
    const {reelData} = useSelector(state => state.reel)
    const navigate = useNavigate();
    console.log("reelData : " , reelData)
  return (
    <div className='w-screen  h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-black to-slate-800 text-gray-100'>
       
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

       <div className='h-screen w-full lg:w-130 lg:rounded-4xl relative overflow-y-scroll flex flex-col items-center justify-center lg:border-2 border-gray-500 snap-y snap-mandatory scrollbar-none'>
         

         {/* rendering the reels from reelData to ui */}

         {
          reelData.map((reels , index) => (
            <div key={reels._id} className='w-full h-screen snap-start '>
              <ReelCard reels = {reels }  />
            </div>
          ))
         }


       </div>

    </div>
  )
}

export default Reel
