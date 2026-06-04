import React, { useEffect } from 'react'
// import Breadcrum from '../components/Breadcrum'
import { Link, useNavigate } from 'react-router-dom'

export default function ErrorPage() {
    let navigate = useNavigate()
    useEffect(() => {
        setTimeout(() => {
            if (localStorage.getItem("login")) {
                if (localStorage.getItem("role") !== "Buyer" && window.location.pathname === "/admin")
                    navigate(0)
                else if (localStorage.getItem("role") === "Buyer" && window.location.pathname === "/dashboard")
                    navigate(0)
            }
        }, 500)
    }, [window.location.href])

    // ------------------Alert Login First------------------
    if (!localStorage.getItem("token")) {
        alert("Access to this page is restricted. Please login first to continue and unlock your personalized experience.");
        window.location.href = "/login"; // redirect to login page
    }

    return (
        <div className="page-content">
            {/* <Breadcrum title="404! Page Not Found" /> */}
            <section className="section-padding">
                <div className="container">

                    <div className="separator mb-3 mt-3">
                        <div className="line"></div>
                        <h3 className="mb-0 h3 fw-bold text-center fs-1">OOPS!</h3>
                        <div className="line"></div>
                    </div>

                    <div className="border p-4 text-center w-100">
                        <h5 className="fw-bold mb-2"><span className='text-danger' style={{ fontSize: "170px" }}>404!</span> Page Not Found</h5>
                        <div className="btn-group w-75 mt-2">
                            <Link to="/" className='w-50 btn btn-secondary fs-2'>Home</Link>
                            <Link to="/shop" className='w-50 btn btn-primary fs-2'>Shop Now</Link>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    )
}
