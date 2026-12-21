import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setFollowing, setUserData } from '../redux/userSlice'

const GetCurrentUser = () => {

    const dispatch = useDispatch();
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`${serverUrl}/api/user/current`,
                    { withCredentials: true }
                )


                const loggedInUser = res.data?.loggedInUser;
                if (!loggedInUser || !Array.isArray(loggedInUser.following)) {
                    throw new Error('Current-user API returned an invalid response');
                }

                dispatch(setUserData(loggedInUser));

                const followingIds = loggedInUser.following.map(
                    (user) => user._id
                );
                dispatch(setFollowing(followingIds));
                // console.log(res.data);

            } catch (error) {
                console.error(`error : ${error.message}`)
            }
        }

        fetchUser();
    }, [])

}

export default GetCurrentUser
