import React, { useState } from 'react'
import { Eye, EyeOff, Lock, Mail, UserIcon } from 'lucide-react'
import { ClipLoader } from "react-spinners";
import { useNavigate } from 'react-router-dom';
import axios  from 'axios';
import { serverUrl } from '../App';
import toast from 'react-hot-toast';

const SignUp = () => {

    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loader, setLoader] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        username: "",
        email: "",
        password: ""
    })

    const signupHandler = async () => {
        setLoader(true)
        try {
            const result = await axios.post(`${serverUrl}/api/auth/signup`, formData ,{withCredentials: true})
            console.log(result)
            toast.success("User SignUp Successfully!")
            setLoader(false)

        } catch (error) {
            setLoader(false)
            toast.error(error.response.data.message)
            console.log("error " , error.message)
            
        }
    }
    // console.log(formData)
    return (
        <div className='h-screen w-full bg-linear-to-b from-black to-slate-900 flex  flex-col justify-center items-center '>
            <div className='w-[90%] lg:max-w-[60%] bg-white h-165  rounded-2xl flex justify-center items-center overflow-hidden border-2 border-slate-100 '>

                {/* ab iske andar 2 div banege 1 for form and 1 for images  */}
                <div className='w-full  md:w-1/2 h-full bg-white flex flex-col gap-5 p-2 items-center flex-start '>

                    {/* HEADER PART  */}
                    <div className='flex items-center text-black mt-10 gap-3 '>
                        <span className='text-xl font-semibold text-blue-800  '>Sign Up to </span>
                        <h1 className='text-4xl font-bold font-sans shadow-4xl shadow-gray-200 '>YadavGram</h1>
                    </div>

                    {/* Now ab input ke liye 
                     */}

                    <form action="" className='space-y-6'>

                        {/* full name fields  */}

                        <div>
                            <label htmlFor="name" className='auth-input-label'>Full Name </label>

                            <div className='relative '>
                                <UserIcon className='auth-input-icon' />

                                <input type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className='input'
                                    placeholder='Enter Your Name'
                                />
                            </div>
                        </div>

                        {/* username fields  */}

                        <div>
                            <label htmlFor="username" className='auth-input-label'> Username</label>
                            <div className='relative'>
                                <UserIcon className='auth-input-icon' />
                                <input
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    type="text"
                                    placeholder='Enter Username'
                                    className='input'
                                />
                            </div>
                        </div>

                        {/* email fields  */}

                        <div>
                            <label htmlFor="username" className='auth-input-label'> Email</label>
                            <div className='relative'>
                                <Mail className='auth-input-icon' />
                                <input
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    type="email"
                                    placeholder='Enter Email'
                                    className='input'
                                />
                            </div>
                        </div>

                        {/* password fields  */}
                        <div>
                            <label htmlFor="username" className='auth-input-label'> Password</label>
                            <div className='relative'>
                                <Lock className='auth-input-icon' />
                                <input
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    type={showPassword ? "text" : "password"}
                                    placeholder='Enter Password'
                                    className='input'
                                />


                                {
                                    !showPassword && <Eye
                                        onClick={() => setShowPassword(true)}
                                        className='absolute text-slate-200 cursor-pointer right-8 bottom-3' />
                                }
                                {
                                    showPassword && <EyeOff
                                        onClick={() => setShowPassword(false)}
                                        className='absolute text-slate-200 cursor-pointer right-8 bottom-3' />
                                }
                            </div>
                        </div>

                    </form>

                    {/* button  */}

                    {/* signUp button part  */}

                    <div className='flex text-slate-900 flex-col items-center justify-center'>
                        <button
                            disabled={loader}
                            onClick={signupHandler}
                            className='auth-btn'
                        >
                            {
                                loader ? <ClipLoader /> : "Sign Up"
                            }
                        </button>

                        <p
                            onClick={() => navigate('/login')}
                            className='text-lg  cursor-pointer  font-medium '
                        > Already have an account?
                            <span
                                onClick={() => navigate('/login')}
                                className='text-2xl font-semibold ml-2 cursor-pointer '
                            >Login</span> </p>
                    </div>


                </div>


                <div className='md:w-1/2 h-full lg:flex hidden justify-center items-center flex-col  text-white text-[16px] font-semibold  rounded-l-[30px] bg-[#000000] shadow-3xl shadow-black'>

                    <div className='flex flex-col items-center justify-center gap-20 relative'>
                        <div className='p-4 flex items-center justify-center gap-4 flex-col mt-6 '>
                            <h1 className='text-2xl text-amber-500 font-bold pt-6'>WELCOME TO YADAVGRAM</h1>
                            <h1 className='text-2xl text-amber-300 ml-11 font-semibold'>YadavGram || A Social Media Plateform App </h1>
                        </div>
                        {/* <img 
                        className='w-40'
                        src='/signup1.svg' alt="signup image" /> */}

                        <img
                            className='w-full'
                            src="/signup2.svg" alt="signup Page" />
                    </div>



                </div>

            </div>
        </div>
    )
}

export default SignUp
