import React, { useState } from 'react'
// import Breadcrum from '../components/Breadcrum'
import { Link, useNavigate } from 'react-router-dom'

export default function ForgetPassword2() {

    let [otp, setOtp] = useState("")
    let [errorMessage, setErrorMessage] = useState("")

    let navigate = useNavigate()

    async function postData(e) {
        e.preventDefault()

        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/forget-password2`, {
            method: "POST",
            headers: {
                "authorization": import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            // body: JSON.stringify({ username: localStorage.getItem("reset-password-username"),otp:otp })
            body: JSON.stringify({ userName: localStorage.getItem("reset-password-userName"),otp:otp })
        })
        response = await response.json()
        // console.log(response.reason)
        if (response.result === "Done") {
            navigate('/forget-password3')
        }
        else {
            setErrorMessage(response.reason)
        }
    }

    return (
        <div className="page-content">
            {/* <Breadcrum title="Reset Password" /> */}
            <section className="py-5">
                <div className="container">

                    <div className="row">
                        <div className="col-12 col-lg-8 col-xl-7 col-xxl-5 mx-auto">
                            <div className="card rounded-0">
                                <div className="card-body p-4">
                                    <h4 className="mb-4 fw-bold text-center">Reset Password</h4>

                                    <form onSubmit={postData}>
                                        <div className="row g-4">
                                            <div className="col-12">
                                                <label htmlFor="otp" className="form-label">OTP</label>
                                                <input type="text" name='otp' onChange={(e) => setOtp(e.target.value)} className={`${errorMessage ? 'border-danger' : 'border-dark'} form-control rounded-0`} id="otp" placeholder='Please Enter OTP Which is Sent On Your Registered Email Address ' />
                                                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
                                            </div>
                                            <div className="col-12">
                                                <button type="submit" className="btn border-primary rounded-0 btn-ecomm w-100" style={{backgroundColor:"#005fd5"}}>Submit OTP</button>
                                            </div>
                                            <div className="col-12 text-center">
                                                <Link to={`/login`} className="mb-0 rounded-0 w-100 btn  btn-ecomm border border-dark" style={{backgroundColor:"#3b5d49"}}><i className="fa-solid fa-arrow-left me-2 text-white"></i>Return to Login</Link>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
// part 37 : video paused : 11:31