import { MailIcon } from 'lucide-react';
import React, { useState } from 'react'
import { ClipLoader } from 'react-spinners';

const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [loader, setLoader] = useState(false)
    const [formData, setFormData] = useState({
        email: "",
        otp: "",
        newPassword: "",
        confirmPassword: ""
    })

    const [inputclicked, setinputclicked] = useState({
        email: false,
        otp: false,
        newPassword: false,
        confirmPassword: false

    })
    return (
        <div className='w-full h-screen bg-linear-to-b from-black to-slate-900 flex items-center justify-center flex-col'>

            <div className='w-[90%] lg:max-w-[60%] bg-gray-100 h-162 rounded-4xl flex items-center justify-center  '>

                {
                    step == 1 && <div>
                        <h1 className='text-5xl rounded-2xl bg-indigo-400 text-gray-950 font-semibold shadow-2xl shadow-slate-950 p-3  mb-10 absolute top-40 '>Forgot Password</h1>

                        {/* email input fields  */}

                        <div className='flex flex-col gap-1 '>
                            <label className='auth-input-label forgot-email-inp ' >Email </label>

                            <div className='relative -translate-y-2'>
                                <MailIcon className='auth-input-icon' />
                                <input
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className='input '
                                    type="email"
                                    placeholder='Enter your email'
                                />
                            </div>


                            {/* otp  input button  */}

                            <div className='flex text-slate-900 flex-col items-center justify-center'>
                                <button
                                    disabled={loader}
                                    // onClick={sendOtp}
                                    className='auth-btn'
                                >
                                    {
                                        loader ? <ClipLoader /> : "Send OTP"
                                    }
                                </button>



                            </div>

                        </div>

                    </div>
                }

            </div>

        </div>
    )
}

export default ForgotPassword
