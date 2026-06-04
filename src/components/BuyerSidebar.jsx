import React from 'react'
import { Link } from 'react-router-dom'

export default function BuyerSidebar() {
  return (
    <>
      <div className="offcanvas-body account-menu">
        <div className="list-group w-100 rounded-0">
          <Link to="/dashboard" className="list-group-item border-success text-light" style={{ backgroundColor: "#3b5d50" }}><i className="fa-solid fa-house me-2" ></i>Dashboard</Link>
          <Link to="/profile" className="list-group-item"><i className="fa-solid fa-person  me-2"></i>Profile</Link>
          <Link to="/update-profile" className="list-group-item"><i className="fa-solid fa-pencil me-2"></i>Edit Profile</Link>
          <Link to="/buyer-address" className="list-group-item"><i className="fa-solid fa-location-arrow me-2"></i>Saved Address</Link>
          <Link to="/orders" className="list-group-item"><i className="fa-solid fa-bag-shopping me-2"></i>Orders</Link>
          <Link to="/wishlist" className="list-group-item"><i className="fa-solid fa-heart me-2"></i>Wishlist</Link>
        </div>
      </div>
    </>
  )
}
