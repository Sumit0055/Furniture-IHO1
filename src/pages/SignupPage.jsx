import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import FormValidator from '../Validators/FormValidator'
export default function SignupPage() {
    let [data, setData] = useState({
        name: "",
        userName: "",
        email: "",
        phone: "",
        password: "",
        cpassword: "",
        concent: false
    })
    let [show, setShow] = useState(false)
    let [errorMessage, setErrorMessage] = useState({
        name: "Name Field is Mendatory",
        userName: "Username Field is Mendatory",
        email: "Email Address Field is Mendatory",
        phone: "Phone Field is Mendatory",
        password: "Password Field is Mendatory",
        concent: "Please Agree to Our Terms and Condition"
    })
    let navigate = useNavigate()

    function getInputData(e) {
        let { name, value } = e.target
        setErrorMessage(old => {
            return {
                ...old,
                [name]: name === "concent" ? (data.concent === false ? "" : "Please Agree to Our Terms and Condition") : FormValidator(e)
            }
        })
        setData(old => {
            return {
                ...old,
                [name]: name === "concent" ? !data.concent : value
            }
        })
    }

    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error) {
            setShow(true)
        } else if (data.password !== data.cpassword) {
            setShow(true)
            setErrorMessage(old => ({
                ...old,
                password: "Password and Confirm Password Doesn't Matched"
            }))
        } else {
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`, {
                // let response = await fetch(`http://localhost:8000/api/user`,{
                method: "POST",
                headers: {
                    "authorization": import.meta.env.VITE_SITE_PUBLIC_KEY,
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    name: data.name,
                    userName: data.userName,
                    email: data.email,
                    phone: data.phone,
                    password: data.password,
                    role: "Buyer",
                    active: true
                })
            })
            response = await response.json()
            // console.log("Signup Response : ",response) 

            if (response.result === "Fail") {
                setErrorMessage(old => ({
                    ...old,
                    ...response.reason
                }))
                setShow(true)
                return;
            }
            navigate("/login")
        }
    }

    return (
        <>
            <div className="page-content">
                <section className="section-padding">
                    <div className="container">
                        <div className="row">
                            <div className="col-12 col-lg-8 col-xl-7 col-xxl-7 mx-auto">
                                <div className="card rounded-0">
                                    <div className="card-body p-4">
                                        <h4 className="mb-0 fw-bold text-center">Registration</h4>
                                        <hr />
                                        <p className="mb-2">Join / Sign Up using</p>
                                        <div className="social-login mb-4">
                                            <div className="row g-4">
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-facebook btn-ecomm w-100 text-white border-primary" style={{ backgroundColor: "#005fd5" }}><i className="fa-brands fa-facebook me-2"></i>Facebook</button>
                                                </div>
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-pinterest btn-ecomm w-100 text-white border-danger" style={{ backgroundColor: "#f44b59" }}><i className="fa-brands fa-google me-2"></i>Google</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="separator mb-4">
                                            <div className="line"></div>
                                            <p className="mb-0 fw-bold text-center">Or</p>
                                            <div className="line"></div>
                                        </div>
                                        <form onSubmit={postData}>
                                            <div className="row g-4">
                                                <div className="col-md-6">
                                                    <label className="form-label">Name*</label>
                                                    <input type="text" onChange={getInputData} name='name' className={`form-control rounded-0 ${show && errorMessage.name ? 'border-danger' : 'border-dark'}`} placeholder='Full Name' />
                                                    {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                                                </div>
                                                <div className="col-md-6">
                                                    <label className="form-label">Phone*</label>
                                                    <input type="text" onChange={getInputData} name='phone' className={`form-control rounded-0 ${show && errorMessage.phone ? 'border-danger' : 'border-dark'}`} placeholder='Phone Number' />
                                                    {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label">Username*</label>
                                                    <input type="text" onChange={getInputData} name='userName' className={`form-control rounded-0 ${show && errorMessage.userName ? 'border-danger' : 'border-dark'}`} placeholder='UserName ' />
                                                    {show && errorMessage.userName ? <p className='text-danger'>{errorMessage.userName}</p> : null}
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label">Email Address*</label>
                                                    <input type="email" onChange={getInputData} name='email' className={`form-control rounded-0 ${show && errorMessage.email ? 'border-danger' : 'border-dark'}`} placeholder='Email Address' />
                                                    {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label">Password*</label>
                                                    <input type="password" onChange={getInputData} name='password' className={`form-control rounded-0 ${show && errorMessage.password ? 'border-danger' : 'border-dark'}`} placeholder='Enter Password' />
                                                    {show && errorMessage.password ? <p className='text-danger'>{errorMessage.password}</p> : null}
                                                </div>


                                                <div className="col-md-6">
                                                    <label className="form-label">Confirm Password*</label>
                                                    <input type="password" onChange={getInputData} name='cpassword' className={`form-control rounded-0 ${show && errorMessage.password ? 'border-danger' : 'border-dark'}`} placeholder='Confirm Password' />
                                                </div>

                                                <div className="col-12">
                                                    <div className="form-check">
                                                        <input className="form-check-input" onChange={getInputData} type="checkbox" name='concent' />
                                                        <label className="form-check-label">
                                                            I agree to Terms and Conditions
                                                        </label>
                                                        {show && errorMessage.concent ? <p className='text-danger'>{errorMessage.concent}</p> : null}
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <hr className="my-0" />
                                                </div>
                                                <div className="col-12">
                                                    <button type="submit" className="btn rounded-0 btn-ecomm w-100" style={{ backgroundColor: "#005fd5" }}>Sign Up</button>
                                                </div>
                                                <div className="col-12 text-center">
                                                    <p className="mb-0 rounded-0 w-100">Already have an account? <Link to="/login" className="text-danger">Sign In</Link></p>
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
