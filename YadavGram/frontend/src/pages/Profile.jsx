import React, { useState } from 'react'
import axios from 'axios'
import { serverUrl } from '../App.jsx'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { setProfileData, setUserData } from '../redux/userSlice.js'
import { ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import dp from '../assets/dp.jpg'
import Button from '../components/Button.jsx'
import Nav from '../components/Nav.jsx'
import FollowBtn from '../components/FollowBtn.jsx'
import Post from '../components/Post.jsx'

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { profileData, userData } = useSelector(state => state.user)
  const { postData } = useSelector(state => state.post);
  const { reelData } = useSelector(state => state.reel)

  const [uploadType, setUploadType] = useState("post")
  // console.log("profile data", profileData)

  // console.log("profileData : ", profileData)
  // console.log("userData : ", userData)
  console.log("postData : ", postData)
  const handleProfile = async () => {
    try {
      // getProfile api ko call karenge

      const result = await axios.get(`${serverUrl}/api/user/getProfile/${username}`, { withCredentials: true });
      // console.log(result.data);
      dispatch(setProfileData(result.data));
      console.log("PROFILE API DATA:", result.data);

      console.log("PROFILE POSTS:", result.data.posts);

      console.log("PROFILE REELS:", result.data.reels);

      // dispatch(setProfileData(result.data));



    } catch (error) {
      console.error("error ", error.message);
      console.log("PROFILE ERROR:", error.response?.data);
    }
  }

  const handleLogout = async () => {
    try {
      // logout api call
      const res = await axios.post(`${serverUrl}/api/auth/logout`,
        {},
        { withCredentials: true }
      )
      dispatch(setUserData(null))
      console.log("left home ", res.data)
      toast.success("User Logout sucessfully!")
    } catch (error) {
      toast.error(error?.response?.data?.message)
      console.error("error", error.message)
    }
  }

  useEffect(() => {
    handleProfile();
  }, [username, dispatch])


  return (
    <div className='w-full min-h-screen bg-slate-900 lg:p-4 '>

      {/* Header div (back btn username and logout feature) */}
      <div className='text-gray-100 flex items-center justify-between p-4'>
        <div
          onClick={() => { navigate('/') }}
          className='cursor-pointer'
        >
          <ArrowLeft className='md:w-10 md:h-10' />
        </div>
        <div>
          <h3 className='text-sm md:text-2xl' > {profileData?.username} </h3>
        </div>

        {/* logout button */}
        <div>
          <button
            className='cursor-pointer bg-indigo-700 text-sm lg:text-2xl py-1.5 px-2.5 lg:px-3.5 rounded-2xl'
            onClick={handleLogout}
          >Logout
          </button>
        </div>

      </div>

      {/* profile section  */}
      <div className='lg:h-38 w-full flex items-start justify-center gap-7 md:gap-12 pt-6 px-6 '>
        {/* dp section  */}
        <div className=' w-10 h-10 md:w-38 md:h-38 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>
          <img
            className='w-full object-cover '
            src={profileData?.profileImage || dp}
            alt="profile picture" />
        </div>

        {/* name , bio , profession  */}
        <div className=''>
          <div className='text-gray-100 md:text-2xl text-xl font-semibold'> {profileData?.name} </div>
          <div className='text-gray-300 text-sm md:text-xl font-md'> {profileData?.profession || "New User"} </div>
          <div className='text-gray-300 text-sm md:text-xl font-md'> {profileData?.bio} </div>
        </div>


      </div>


      {/* post follower following section  */}
      <div className='w-full h-25 flex items-center justify-center gap-15 md:gap-30 pt-15 px-20 text-white '>
        {/* post  */}
        <div className='flex items-center justify-center gap-3'>
          <div className='text-sm  md:text-3xl font-semibold'> {profileData?.posts.length} </div>
          <div className='text-gray-300 text-sm md:text-xl'> <h4>posts</h4> </div>
        </div>
        {/* follower  */}
        <div className='flex items-center justify-center gap-3'>
          <div className='text-sm md:text-3xl font-semibold'> {profileData?.followers.length} </div>
          <div className='text-gray-300 lg:text-xl text-sm'> <h4>followers</h4> </div>
        </div>
        {/* following  */}
        <div className='flex items-center justify-center gap-3'>
          <div className='lg:text-2xl text-sm md:text-3xl font-semibold'> {profileData?.following.length} </div>
          <div className='text-gray-300 lg:text-sm '> <h4>following</h4> </div>
        </div>
      </div>

      {/* Edit profile button */}

      <div
        className='w-full h-20 flex  items-center justify-center lg:gap-8 gap-3 mt-6 '
      >
        {profileData?._id === userData?._id &&
          <Button btnName={"Edit Profile"} btnRoute={"editprofile"} />}

        {/* follow and message btn for non login user  */}

        {profileData?._id != userData?._id &&

          <>
            <FollowBtn targetUserId={profileData?._id} tailwind={'min-w-20 cursor-pointer rounded-full px-7 lg:px-14 py-1 lg:py-3 bg-gray-100 text-slate-900 text-sm lg:text-2xl font-semibold'} />
            <Button btnName={"Message"} />
          </>

        }


      </div>


      {/* post section  */}

      <div className='w-full min-h-screen  flex items-center justify-center '>
        <div className='w-full min-h-screen max-w-full md:max-w-350 bg-linear-to-b from-gray-400 to-gray-900 mt-4 rounded-t-3xl lg:rounded-t-4xl  gap-8 flex items-center flex-col relative'>
          {/* header div   */}

          <div className='w-[70%] md:w-[90%] mt-4 max-w-100 md:max-w-150 h-14 md:h-20 rounded-full bg-gray-300 flex items-center  justify-around  lg:gap-10 text-sm md:text-2xl font-semibold'>
            <div
              className={`w-[25%] h-[70%] flex items-center justify-center cursor-pointer ${uploadType === "post" ? "active-tab" : ""} `}
              onClick={() => setUploadType("post")}
            >Post</div>

            <div
              className={`w-[25%] h-[70%] flex items-center justify-center cursor-pointer  ${uploadType === "Reel" ? "active-tab" : ""} `}
              onClick={() => setUploadType("Reel")}
            >Reel</div>


            <div
              className={`w-[25%] h-[70%] flex items-center justify-center cursor-pointer ${uploadType === "saved" ? "active-tab" : ""} `}
              onClick={() => setUploadType("saved")}
            >Saved</div>
          </div>


          <Nav />
          {/* post  */}

          {
            uploadType === "post" && (
              <div className="grid grid-cols-3 gap-2  md:mt-2 p-2">

                {profileData?.posts?.map((post) => (
                  <div
                    key={post._id}
                    className="aspect-square overflow-hidden cursor-pointer"
                  >
                    <img
                      src={post.media}
                      alt="post"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                ))}

              </div>
            )
          }


          {/* Reel  */}
          {/* Reel section */}
          {uploadType === "Reel" && (
            <div className="w-full grid grid-cols-3 gap-2 mt-2 p-2">
              {profileData?.reels?.map((reel) => (
                <div
                  key={reel._id}
                  className="w-full aspect-9/16 overflow-hidden rounded-xl bg-slate-800"
                >
                  <video
                    className="w-full h-full object-cover"
                    src={reel.media}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
              ))}
            </div>
          )}

        </div>
      </div>


    </div>
  )
}

export default Profile
