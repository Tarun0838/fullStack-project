import React, { useEffect, useRef } from 'react'
import dp from '../assets/dp.jpg'
import { Heart, MessageCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../App';
import toast from 'react-hot-toast';
import { setReelData } from '../redux/reelSlice';
import { useNavigate } from 'react-router-dom';

const ReelCard = ({ reels }) => {

  const videoRef = useRef(null);
  const { userData } = useSelector(state => state.user)
  const { reelData } = useSelector(state => state.reel)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }


    const observer = new IntersectionObserver(([entry]) => {
      // console.log(entry);


      if (entry.isIntersecting) {
        video.play().catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Video error ", error)
          }
        });
      }
      else {
        video.pause();
      }


    }, { threshold: 0.6 });

    if (videoRef.current) {
      observer.observe(video);
    }

    return () => {
      if (videoRef.current) {
        observer.disconnect();
        video.pause();
      }
    }

  }, [])

  const handlelike = async () => {
    try {
      // yah likes to handle karenge
      const result = await axios.post(`${serverUrl}/api/reel/likes/${reels?._id}`, {}, { withCredentials: true })

      console.log(result.data)


      // updated post Redux mein update karo
      const updatedReel = result.data;

      const updatedReels = reelData.map((post) =>
        post._id === updatedReel._id ? updatedReel : post
      );

      dispatch(setReelData(updatedReels));

    } catch (error) {
      console.log("error in handle Like in Reels ", error)
      toast.error(error.response?.data?.message || "Something went wrong");

    }
  }


  return (
    <div className='h-full min-h-full w-full lg:w-130 shrink-0 relative lg:rounded-3xl text-slate-900 bg-gray-200'>

      <div className='w-full h-full flex  items-center justify-center ' >
        <video
          ref={videoRef}
          src={reels?.media}
          loop
          controls
          autoPlay
          playsInline
          preload="metadata"
          loading="lazy"
          className="w-full h-full object-cover"
        />

        {/* profile-photo and username  */}

        <div className='absolute w-full h-20 bottom-20 ml-3'>

          <div className='flex items-center gap-3'>
            <div
              onClick={() => navigate(`/profile/${reels?.author?.username}`)}
              className=' w-10 h-10 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>

              <img
                className='w-full object-cover '
                src={reels?.author?.profileImage || dp}
                alt="profile picture" />
            </div>

            {/* name and username part  */}
            <div className='text-white'>
              <div
                className='cursor-pointer'
                onClick={() => navigate(`/profile/${reels?.author?.username}`)}
              >
                <h2
                  className='text-gray-200'
                > {reels?.author.username}  </h2>
              </div>

            </div>
          </div>

          {/* caption  */}

          <div className=' text-gray-100 ml-14 pt-0 mt-0 '>
            <h4>{reels?.caption} </h4>
          </div>
        </div>

        {/* Reels  likes  and comment  */}

        <div className='flex flex-col items-center justify-center absolute right-0 bottom-50 gap-6 '>

          {/* reels likes  */}

          <div >

            <button
              onClick={handlelike}
              className='w-full cursor-pointer  py-2 px-4 text-2xl rounded-full flex items-center justify-center gap-2 flex-col  '


            >
              <Heart
                fill={reels?.likes?.includes(userData?._id) ? "red" : "none"}
                stroke={reels?.likes?.includes(userData?._id) ? "red" : "currentColor"}
                className='text-slate-100 text-xl font-bold' />


              <div className='text-md text-slate-100 md:text-2xl '> {reels?.likes.length} </div>
            </button>
          </div>

          {/* Reels comment  */}
          {/* comment  */}

          <div>
            <div>
              <button

                className='w-full text-center cursor-pointer   text-2xl rounded-full flex flex-col items-center justify-center gap-2 '

              >
                <MessageCircle className='text-slate-100 text-2xl font-bold' />
                <div className='text-md text-slate-100 md:text-2xl '> {reels?.comment.length} </div>
              </button>


              {/* Save feature  */}

            </div>
          </div>


        </div>










      </div>


    </div>
  )
}

export default ReelCard
