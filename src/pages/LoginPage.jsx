import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage() {
    let [data, setData] = useState({
        userName: "",
        password: ""
    })
    let [errorMessage, setErrorMessage] = useState("")
    let navigate = useNavigate()

    function getInputData(e) {
        let { name, value } = e.target
        setErrorMessage("")
        setData(old => {
            return {
                ...old,
                [name]: value
            }
        })
    }
// console.log("Public Token : ",import.meta.env.VITE_SITE_PUBLIC_KEY)
    async function postData(e) {
        e.preventDefault()
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/login`, {
            method: "POST",
            headers: {
                "authorization": import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            body:JSON.stringify({...data})
        })
        response = await response.json()
        // console.log("Response Result",response)
        if(response.result==="Done" && response.data.active===false){
            setErrorMessage("Your Account is Blocked Due to Some UnAuthoried Activity. Plase Contact Us to Un Block Your Account")
        }
        else if (response.result==="Done") {
            // console.log(response.result)
            //------------setToken------------------
            localStorage.setItem("login", true)
            localStorage.setItem("userid", response.data._id)
            localStorage.setItem("name", response.data.name)
            localStorage.setItem("role", response.data.role)
            localStorage.setItem("token", response.token)
            if (response.data.role === "Buyer")
                navigate("/dashboard")
            else
                navigate("/admin")
        }
        else
        setErrorMessage(response.reason)
    }
    return (
        <>
            <div className="page-content">
                <section className="section-padding">
                    <div className="container">

                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mx-auto">
                                <div className="card rounded-0">
                                    <div className="card-body p-4">
                                        <h4 className="mb-0 fw-bold text-center">User Login</h4>
                                        <hr />
                                        <p className="mb-2">Join / Sign In using</p>
                                        <div className="social-login mb-4">
                                            <div className="row g-4">
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-facebook border-primary btn-ecomm w-100 text-white" style={{backgroundColor:"#005fd5"}}><i className="fa-brands fa-facebook me-2"></i>Facebook</button>
                                                </div>
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-pinterest border-danger btn-ecomm w-100 text-white" style={{backgroundColor:"#f44b59"}}><i className="fa-brands fa-google me-2"></i>Google</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="separator mb-4">
                                            <div className="line"></div>
                                            <p className="mb-0 fw-bold">Or</p>
                                            <div className="line"></div>
                                        </div>
                                        <form onSubmit={postData}>
                                            <div className="row g-4">
                                                <div className="col-12">
                                                    <label className="form-label">Username</label>
                                                    <input type="text" name='userName' onChange={getInputData} className={`form-control rounded-0 ${errorMessage ? 'border-danger' : 'border-dark'}`} placeholder='Username or Email Address' />
                                                    {errorMessage ? <p className='text-danger'>{errorMessage}</p> : null}
                                                </div>
                                                <div className="col-12">
                                                    <label className="form-label">Password</label>
                                                    <input type="password" name='password' onChange={getInputData} className={`form-control rounded-0 ${errorMessage ? 'border-danger' : 'border-dark'}`} placeholder='Password' />
                                                </div>
                                                <div className="col-12">
                                                    <Link to={"/forget-password1"}  className="text-content btn bg-dark rounded-0 w-100"><i className="bi bi-lock me-2"></i>Forgot Password</Link>
                                                </div>
                                                <div className="col-12">
                                                    <hr className="my-0" />
                                                </div>
                                                <div className="col-12">
                                                    <button type="submit" className="btn border-primary rounded-0 btn-ecomm w-100" style={{backgroundColor:"#005fd5"}}>Login</button>
                                                </div>
                                                <div className="col-12 text-center">
                                                    <p className="mb-0 rounded-0 w-100">Don't have an account? <Link to="/signup" className="text-danger">Sign Up</Link></p>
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
        </>
    )
}
