import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function ForgetPassword1() {

    let [userName, setUserName] = useState("")
    let [errorMessage, setErrorMessage] = useState("")

    let navigate = useNavigate()

    async function postData(e) {
        e.preventDefault()

        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/forget-password1`, {
            method: "POST",
            headers: {
                "authorization": import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify({ userName: userName })
        })
        response = await response.json()
        if (response.result === "Done") {
            // localStorage.setItem("reset-password-userName", userName)
            localStorage.setItem("reset-password-userName", userName)
            navigate('/forget-password2')
        }
        else {
            setErrorMessage(response.reason)
        }
    }

    return (
        <div className="page-content">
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
                                                <label htmlFor="username" className="form-label">User Name</label>
                                                <input type="text" name='userName' onChange={(e) => setUserName(e.target.value)} className={`${errorMessage ? 'border-danger' : 'border-dark'} form-control rounded-0`} id="username" placeholder='Please Enter Username or Yourn Registered Email Address' />
                                                {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
                                            </div>
                                            <div className="col-12">
                                                <button type="submit" className="btn border-primary rounded-0 btn-ecomm w-100" style={{backgroundColor:"#005fd5"}}>Submit</button>
                                            </div>
                                            <div className="col-12 text-center">
                                                <Link to={`/login`} className="mb-0 rounded-0 w-100 btn  btn-ecomm border border-dark" style={{backgroundColor:"#3b5d49"}}><i className="fa-solid fa-arrow-left me-2 text-white" ></i>Return to Login</Link>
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