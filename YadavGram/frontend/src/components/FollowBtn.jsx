import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App';
import { toggleFollowing } from '../redux/userSlice';

const FollowBtn = ({ targetUserId, tailwind }) => {
    const { following } = useSelector(state => state.user);
    const isFollow = following.includes(targetUserId);
    const dispatch = useDispatch();

    const handleFollow = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/user/follow/${targetUserId}`, {withCredentials:true})

            console.log(result.data);
            dispatch(toggleFollowing(targetUserId));

        } catch (error) {
            console.error("error occur in handleFollow method", error.message)
        }
    }

    return (
        <div onClick={handleFollow}>
            <button className={tailwind}>
                {isFollow ? "Following" : "Follow"}
            </button>
        </div>
    )
}

export default FollowBtn
