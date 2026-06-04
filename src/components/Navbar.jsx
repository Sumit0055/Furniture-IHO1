import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

import { getMaincategory } from "../Redux/ActionCreators/MaincategoryActionCreators"
import { getSubcategory } from "../Redux/ActionCreators/SubcategoryActionCreators"
import { getBrand } from "../Redux/ActionCreators/BrandActionCreators"
import { deleteCart, getCart } from "../Redux/ActionCreators/CartActionCreators"
export default function Navbar() {
    let [cart, setCart] = useState([])
    let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
    let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let CartStateData = useSelector(state => state.CartStateData)

    let dispatch = useDispatch()
    let navigate = useNavigate()

    function logout() {
        localStorage.clear()
        navigate("/login")
    }

    // function deleteRecord(_id) {
    //     if (confirm("Are You Sure to Remove That Item From Cart  : ")) {
    //         dispatch(deleteCart({ _id: _id }))
    //         getAPIData()
    //     }
    // }

    // function getAPIData() {
    //     dispatch(getCart())
    //     if (CartStateData.length)
    //         setCart(CartStateData.filter(x => x.user === localStorage.getItem("userid")))
    //     else
    //         setCart([])
    // }

    // useEffect(() => {
    //     dispatch(getMaincategory())
    // }, [MaincategoryStateData.length])

    // useEffect(() => {
    //     dispatch(getSubcategory())
    // }, [SubcategoryStateData.length])

    // useEffect(() => {
    //     dispatch(getBrand())
    // }, [BrandStateData.length])

    // useEffect(() => {
    //     getAPIData()
    // }, [CartStateData.length])


    return (
        <>
            {/* <!-- Start Header/Navigation --> */}
            <nav className="custom-navbar navbar navbar navbar-expand-md navbar-dark bg-dark" arial-label="Furni navigation bar">
                <div className="container">
                    <Link className="navbar-brand" to="/">{import.meta.env.VITE_APP_SITE_NAME}<span>.</span></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsFurni" aria-controls="navbarsFurni" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarsFurni">
                        <ul className="custom-navbar-nav navbar-nav ms-auto mb-2 mb-md-0">
                            <li className="nav-item active">
                                <Link className="nav-link" to={`/`}>Home</Link>
                            </li>
                            <li><Link className="nav-link" to={`/shop`}>Shop</Link></li>
                            <li><Link className="nav-link" to={`/aboutus`}>About us</Link></li>
                            {/* <li><Link className="nav-link" to="/services">Services</Link></li> */}
                            <li><Link className='nav-link' to={`/feature`}>Features</Link></li>
                            <li><Link className="nav-link" to={`/faq`}>Faq's</Link></li>
                            <li><Link className="nav-link" to={`/contactus`}>Contact us</Link></li>
                            {/* <li className="nav-item">
								<a className="nav-link disabled" aria-disabled="true">Disabled</a>
							</li> */}
                            {/* <li className="nav-item dropdown">
								<a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
									Profile
								</a>
								<ul className="dropdown-menu bg-dark">
									<li><Link className="dropdown-item " to={`/profile`}>Profile</Link></li>
									<li><Link className="dropdown-item " to={`/admin`}>Admin Dashboard</Link></li>
									<li><Link className="dropdown-item " to={`/cart`}>Cart</Link></li>
									<li><Link className="dropdown-item " to={`/checkout`}>Checkout</Link></li>
									<li><Link className="dropdown-item " to={`logout`}>Logout</Link></li>
									<li><Link className="dropdown-item " to={`/login`}>Login</Link></li>
									<li><hr className="dropdown-divider text-light" /></li>
									<li><Link className="dropdown-item" to={`/`}>Developed By Sumit 🧑‍💻</Link></li>
								</ul>
							</li> */}
                        </ul>

                        {
                            localStorage.getItem("login") ?
                                <li className="nav-item dropdown">
                                    <a className="nav-link btn btn-primary dropdown-toggle dropdown-toggle-nocaret" href="javascript:;" data-bs-toggle="dropdown">
                                        {localStorage.getItem("name")}
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to="/dashboard">Dashboard</Link></li>
                                        {
                                            localStorage.getItem("role") !== "Buyer" ?
                                                <li><Link className="dropdown-item" to="/admin">Admin Dashboard</Link></li> : null
                                        }
                                        <li><Link className="dropdown-item" to="/profile">My Profile</Link></li>
                                        <li><Link className="dropdown-item" to="/update-profile">Edit Profile</Link></li>
                                        <li><Link className="dropdown-item" to="/cart">Cart</Link></li>
                                        <li><Link className="dropdown-item" to="/orders">Orders</Link></li>
                                        <li><Link className="dropdown-item" to="/wishlist">Wishlist</Link></li>
                                        <li><Link className="dropdown-item" to="/buyer-address">Addresses</Link></li>
                                        <hr />
                                        <li><button className="dropdown-item" onClick={logout}>Logout</button></li>
                                    </ul>
                                </li> :
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                        }


                        <ul className="custom-navbar-cta navbar-nav mb-2 mb-md-0 ms-5">
                            <li><Link className="nav-link" to={`/profile`}><i className='fa-solid fa-user fs-5'></i></Link></li>
                            <li><Link className="nav-link" to={`/cart`}><i className='fa-solid fa-shopping-cart fs-5'></i></Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
            {/* <!-- End Header/Navigation --> */}
        </>
    )
}
