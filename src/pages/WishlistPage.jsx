import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { getWishlist, deleteWishlist } from "../Redux/ActionCreators/WishlistActionCreators"
export default function WishlistPage() {
    let [wishlist, setWishlist] = useState([])
    let WishlistStateData = useSelector(state => state.WishlistStateData)
    
    let dispatch = useDispatch()
    
    function getAPIData() {
        dispatch(getWishlist())
        if (WishlistStateData.length)
            setWishlist(WishlistStateData)
        else
            setWishlist([])
    }
    
    function deleteRecord(_id) {
        if (confirm("Are You Sure to Remove That Item From Wishlist  : ")) {
            dispatch(deleteWishlist({ _id: _id }))
            getAPIData()
        }
    }
    useEffect(() => {
        getAPIData()
    }, [WishlistStateData.length])

    // console.log("Wishlist : ", wishlist)

    return (
        <>
            <div className="page-content">
                <section className="section-padding">
                    <div className="container">
                        <div className="d-flex align-items-center px-3 py-2 border mb-4">
                            <div className="text-start">
                                <h4 className="mb-0 h4 fw-bold mt-2">Wishlist ({wishlist.length} Items)</h4>
                            </div>
                            <div className="ms-auto">
                                <Link to="/shop" className="btn btn-ecomm" style={{backgroundColor:"#3b5d49"}}>Continue Shopping</Link>
                            </div>
                        </div>

                        <div className="similar-products">
                            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-4">
                                {
                                    wishlist.map(item => {
                                        return <div className="col" key={item._id}>
                                            <div className="card rounded-0">
                                                <button onClick={() => deleteRecord(item._id)} className="btn-close wishlist-close position-absolute end-0 top-0 p-2"></button>
                                                <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}/${item.product?.pic[0]}`} height={230} width="100%" alt="" className="card-img-top rounded-0" />
                                                <div className="card-body border-top text-center">
                                                    <p className="mb-0 product-short-name">{item.product?.name}</p>
                                                    <div className="product-price d-flex align-items-center gap-2 mt-2 justify-content-center">
                                                        <div className="h6 fw-bold">&#8377; {item.product?.finalPrice}</div>
                                                    </div>
                                                </div>
                                                <div className="card-footer bg-transparent text-center">
                                                    <Link to={`/product/${item.product?._id}`} className="btn btn-primary w-100"><i className="fa-solid fa-bag-shopping me-2"></i> Move to Bag</Link>
                                                </div>
                                            </div>
                                        </div>
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
