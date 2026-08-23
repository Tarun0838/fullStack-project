import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",

    initialState: {
        userData : null,
        suggestedUser : null,
        profileData: null,
        following: [],
    },

    reducers: {
        // yah state parameter ke through hum userData state ko access kar sakte hai 
        // and action parameter ke through jo bhi data ayega usko userdata ke andar daal denge
        setUserData : (state, action) => {

            state.userData = action.payload;
        },

        setSuggestedUser : (state , action) => {
            state.suggestedUser = action.payload;
        },

        setProfileData : (state, action) => {
            state.profileData = action.payload;
        },
        setFollowing : (state , action) => {
            state.following = action.payload
        },

        toggleFollowing : (state , action) => {
            const targetUserId = action.payload;
            const isFollowing = state.following.includes(targetUserId);
            if(isFollowing){
                state.following = state.following.filter((id)=> id !== targetUserId)
            }
            else{
                state.following.push(targetUserId);
            }
        },
    }
})


export const {setUserData, setSuggestedUser, setProfileData , setFollowing , toggleFollowing} = userSlice.actions
export default userSlice.reducer;