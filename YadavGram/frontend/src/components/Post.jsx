import React, { useState } from 'react'
import dp from '../assets/dp.jpg'
import { MessageCircle, Heart, SendHorizontal, Ellipsis } from 'lucide-react';
import axios from 'axios';
import { serverUrl } from '../App';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { setPostData } from '../redux/postSlice';
import FollowBtn from './FollowBtn';
import { useNavigate } from 'react-router-dom';

const Post = ({ postData }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { postData: allPost } = useSelector(state => state.post)
  const { userData } = useSelector(state => state.user)
  const [showComment, setshowComment] = useState(false)
  const [message, setMessage] = useState("")

  const handlelike = async () => {
    try {
      // yah likes to handle karenge
      const result = await axios.post(`${serverUrl}/api/post/likes/${postData?._id}`, {}, { withCredentials: true })

      console.log(result.data)


      // updated post Redux mein update karo
      const updatedPost = result.data;

      const updatedPosts = allPost.map((post) =>
        post._id === updatedPost._id ? updatedPost : post
      );

      dispatch(setPostData(updatedPosts));

    } catch (error) {
      console.log("error in handle Like in post ", error)
      toast.error(error.response?.data?.message || "Something went wrong");

    }
  }

  
  const handleComment = async () => {
    console.log("button clicked")
    console.log(message);

    try {
      // yah likes to handle karenge
      setshowComment(true)
      const result = await axios.post(`${serverUrl}/api/post/comment/${postData?._id}`, { message }, { withCredentials: true })

      console.log(result.data)


      // updated post Redux mein update karo
      const updatedPost = result.data;

      const updatedPosts = allPost.map((post) =>
        post._id === updatedPost._id ? updatedPost : post
      );

      dispatch(setPostData(updatedPosts));
      // setshowComment(false)

    } catch (error) {
      // setshowComment(false);
      console.log("error in handle comment in post ", error)
      toast.error(error.response?.data?.message || "Something went wrong");

    }
  }

  const deleteComment = async () => {
    try {

    } catch (error) {
      console.log("error in delete  comment in post ", error)
      toast.error(error.response?.data?.message || "Something went wrong");

    }
  }


  return (
    <div className='w-full  md:min-h-100 bg-gray-100 shadow-2xl shadow-gray-900  rounded-2xl flex flex-col items-center p-0.5 lg:p-2'>

      {/* dp profile and follow button  */}
      <div className='w-full flex items-center justify-between p-4'>
        {/* dp and username  */}
        <div className=' flex  items-center justify-center gap-2 p-2 text-md text-slate-900'>

          {/* dp section  */}
          <div 
          onClick={() => navigate(`/profile/${postData?.author?.username}`)}
          className='w-10 h-10 lg:w-12 lg:h-12 md:w-12 md:h-12 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>
            <img
              className='w-full object-cover '
              src={postData.author?.profileImage || dp}
              alt="profile picture" />
          </div>

          <div 
          onClick={() => navigate(`/profile/${postData?.author?.username}`)}
          className='text-sm lg:text-xl cursor-pointer'>
            {postData?.author.username}
          </div>


        </div>


        {/* follow button */}
        <div className='w-20 md:w-24 flex items-center justify-center gap-3 '>
         {
          postData?.author?._id !== userData?._id && <FollowBtn targetUserId={postData?.author?._id} tailwind={'w-full cursor-pointer bg-indigo-700 py-1 px-2 lg:py-2 lg:px-4 text-sm lg:text-md rounded-full '} />
          }

          <div
            className=' flex items-center justify-center  font-bold cursor-pointer'>
            <Ellipsis  className='text-sm lg:text-2xl  text-slate-900 font-bold' />
          </div>
        </div>

      </div>

      {/* post div  */}

      {
        postData?.mediaType === "image" &&
        <div className='w-full lg:w-[90%]   lg:aspect-square aspect-auto  overflow-hidden rounded-3xl bg-slate-800 flex items-center justify-center'>
          <img
            className='w-full h-full  object-cover'
            src={postData?.media} alt="post" />
        </div>
      }

      {/* Video */}
      {
        postData?.mediaType === "video" && (
          <div className='md:w-[90%] w-full md:aspect-square aspect-video overflow-hidden rounded-xl lg:rounded-3xl bg-slate-800 flex items-center justify-center'>
            <video
              className='w-full h-full object-cover'
              src={postData?.media}
              controls
            />
          </div>
        )
      }

      {/* like comment  */}

      <div className='w-full  flex items-center justify-between px-10 pt-2 '>

        {/* like */}

        <div className='w-20'>

          <button
            onClick={handlelike}
            className='w-full cursor-pointer  py-2 px-4 lg:text-2xl  rounded-full flex items-center justify-center gap-2 '


          >
            <Heart
              fill={postData?.likes?.includes(userData?._id) ? "red" : "none"}
              stroke={postData?.likes?.includes(userData?._id) ? "red" : "currentColor"}
              className='text-slate-900 text-xl font-bold' />


            <div className='text-md text-slate-900 md:text-2xl '> {postData?.likes.length} </div>
          </button>
        </div>

        {/* comment  */}

        <div onClick={() => setshowComment(prev => !prev)}>
          <button

            className='w-full text-center cursor-pointer  py-2 px-4 text-2xl rounded-full flex items-center justify-center gap-2 '

          >
            <MessageCircle className='text-slate-900 lg:text-2xl font-bold' />
            <div className='text-md text-slate-900 md:text-2xl '> {postData?.comment.length} </div>
          </button>


          {/* Save feature  */}
         
        </div>



      </div>

      {/* caption  */}
      <div className='text-slate-900 w-full  flex items-start  gap-2 px-3 py-2  '>
        <h2 className='text-md font-semibold ml-3 shrink-0'> {postData?.author.username} </h2>
        <p className='min-w-0 wrap-break-word' > {postData?.caption} </p>
      </div>

      {
        showComment && <div className='w-full relative flex  items-start justify-center gap-1 p-2'>

          {/* dp and username  */}
          <div className=' flex  items-center justify-center gap-2 p-2 text-md text-slate-900'>

            {/* dp section  */}
            <div className=' w-8 h-8 md:w-8 md:h-8 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>
              <img
                className='w-full object-cover '
                src={postData.author?.profileImage || dp}
                alt="profile picture" />
            </div>

            <div>
              {postData?.author.username}
            </div>


          </div>

          {/* input field  */}
          <div className='w-full flex items-center justify-center mt-2'>
            <input
              type="text"
              placeholder='Write Comment...'
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className='w-[90%] border-b-2 text-slate-900 border-b-slate-900 outline-none ' />
          </div>

          {/* send button  */}
          <button
            type='button'
            onClick={handleComment}
            className='flex z-50 relative cursor-pointer items-center justify-center '>
            <SendHorizontal

              size={32}
              className='text-slate-900 lg:text-2xl lg:font-bold absolute right-6' />
          </button>
        </div>


      }

      {/* show all comments  */}
      {
        showComment && <div className='w-full flex-col items-center justify-center gap-3 '>
          {postData.comment.map((post, index) => (
            <div key={index} className='flex items-center   gap-2'>
              {/* dp and username  */}
              <div className=' flex  items-center justify-center gap-2 p-2 lg:text-md text-slate-900'>

                {/* dp section  */}
                <div className=' w-7 h-7 md:w-10 md:h-10 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>
                  <img
                    className='w-full object-cover '
                    src={post.author?.profileImage || dp}
                    alt="profile picture" />
                </div>

                <div className='text-sm md:text-xl' >
                  {post.author?.username}
                </div>


              </div>

              <div className='text-slate-900 font-semibold text-sm lg:text-2xl'> {post.message} </div>

              <div
                onClick={deleteComment}
                className=' flex items-center justify-center cursor-pointer'>
                <Ellipsis className='text-xl lg:text-2xl absolute right-20 text-slate-900 font-semibold' />
              </div>
            </div>
          ))}

        </div>
      }

    </div>
  )
}

export default Post
