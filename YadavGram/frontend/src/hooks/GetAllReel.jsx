import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App';
import { setReelData } from '../redux/reelSlice';


const GetAllReel = () => {

    // dispatch leke ayenge
    const dispatch = useDispatch();
    const {userData} = useSelector(state => state.user);

    useEffect(() => {
      // yah api call hogi
      const fetchAllReel = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/reel/getAll`, {withCredentials: true})
            // console.log("reel Data ",result.data);
            dispatch(setReelData(result.data))

        } catch (error) {
            console.log("Error getting all Reel data", error)
        }
      }


      fetchAllReel();
    }, [dispatch, userData])
    
}

export default  GetAllReel
