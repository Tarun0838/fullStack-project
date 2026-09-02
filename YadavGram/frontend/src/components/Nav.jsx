import React from 'react'
import { House, Plus } from 'lucide-react';
import { Play , Search} from 'lucide-react';
import dp from '../assets/dp.jpg'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Nav = ({profileImage}) => {
    const {userData} = useSelector(state => state.user)
    // console.log(userData)
    const navigate = useNavigate();
    return (
        <div className='w-[90%] lg:w-[40%] bg-slate-900 h-15 md:h-20 rounded-full fixed bottom-2 md:bottom-4 flex items-center justify-around shadow-2xl shadow-slate-950 z-100 '>

            {/* work icons  */}

            {/* profile icon  */}
            <div 
            onClick={() => { navigate(`/profile/${userData.username}`) }}
            className=' w-8 h-8 rounded-full border-2 border-slate-800 cursor-pointer overflow-hidden '>

                <img
                    className='w-full object-cover '
                    src={userData.profileImage || dp}
                    alt="profile picture" />
            </div>

            {/* Home icon div */}
            <div>
                <House
                onClick={() => { navigate('/')}}
                 className='w-8 h-6 text-gray-100  cursor-pointer' />
            </div>

            {/* reel icon  */}
            <div onClick={() => {navigate('/reel')}}>
                <Play className='w-8 h-6 text-gray-100 cursor-pointer' />
            </div>
            
            {/* search icon */}
            <div>
                 <Search className='w-8 h-6 text-gray-100 cursor-pointer' />
            </div>

            {/* plus icon  */}
            <div>
                  <Plus
                  onClick={()=> {navigate('/upload')}} 
                  className='w-8 h-6 text-gray-100 cursor-pointer'  />
            </div>

        </div>
    )
}

export default Nav
