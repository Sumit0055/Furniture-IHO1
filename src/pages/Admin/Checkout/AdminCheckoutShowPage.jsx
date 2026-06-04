import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import Sidebar from '../../../components/Sidebar'

import { getCheckout, updateCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreators"
import { Link, useParams } from 'react-router-dom';
export default function AdminCheckoutShowPage() {
    let {_id } = useParams()
    let [data, setData] = useState({})
    let [flag, setFlag] = useState(false)

    let [orderStatus, setOrderStatus] = useState("")
    let [paymentStatus, setPaymentStatus] = useState("")

    let CheckoutStateData = useSelector(state => state.CheckoutStateData)
    let dispatch = useDispatch()

    function updateRecord() {
        if (confirm("Are You Sure to Update Status of That Item  : ")) {
            data.orderStatus = orderStatus
            data.paymentStatus = paymentStatus
            dispatch(updateCheckout({ ...data }))
            setFlag(!flag)
        }
    }

    function getAPIData() {
        dispatch(getCheckout())
        if (CheckoutStateData.length) {
            let item = CheckoutStateData.find(x => x._id === _id)
            setData(item)
            setOrderStatus(item.orderStatus)
            setPaymentStatus(item.paymentStatus)
        }
    }
    useEffect(() => {
        getAPIData()
    }, [CheckoutStateData.length])
    return (
        <>
            <div className="page-content">
                <div className="container-fluid my-3 px-5">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            <h5 className=' text-light p-2 text-center' style={{backgroundColor:"#3b5d50"}}>Checkout Query <Link to="/admin/checkout"><i className='fa-solid fa-arrow-left fs-3 float-end text-light'></i></Link></h5>
                            <div className="table-responsive">
                                <table className='table table-bordered'>
                                    <tbody>
                                        <tr>
                                            <th>Id</th>
                                            <td>{data._id}</td>
                                        </tr>
                                        <tr>
                                            <th>User</th>
                                            <td>
                                                {data.deliveryAddress?.name}<br />
                                                {data.deliveryAddress?.email},{data.deliveryAddress?.phone}<br />
                                                {data.deliveryAddress?.address}<br />
                                                {data.deliveryAddress?.pin},{data.deliveryAddress?.city},{data.deliveryAddress?.state}
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Order Status</th>
                                            <td>{data.orderStatus}
                                                {
                                                    data.orderStatus !== "Delivered" ?
                                                        <select onChange={(e) => setOrderStatus(e.target.value)} className='form-select border-dark mt-3'>
                                                            <option>Order is Placed</option>
                                                            <option>Order is Packed</option>
                                                            <option>Order is Ready to Ship</option>
                                                            <option>Order is Shipped</option>
                                                            <option>Order is in Transit</option>
                                                            <option>Order is Reached to the Final Delivery Station</option>
                                                            <option>Order is Out for Delivery</option>
                                                            <option>Delivered</option>
                                                        </select> : null
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Payment Mode</th>
                                            <td>{data.paymentMode}</td>
                                        </tr>
                                        <tr>
                                            <th>Payment Status</th>
                                            <td>{data.paymentStatus}
                                                {
                                                    data.paymentStatus !== "Done" ?
                                                        <select onChange={(e) => setPaymentStatus(e.target.value)} className='form-select border-dark mt-3'>
                                                            <option>Pending</option>
                                                            <option>Done</option>
                                                        </select> : null
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <th>Subtotal</th>
                                            <td>&#8377;{data.subtotal}</td>
                                        </tr>
                                        <tr>
                                            <th>Shipping</th>
                                            <td>&#8377;{data.shipping}</td>
                                        </tr>
                                        <tr>
                                            <th>Total</th>
                                            <td>&#8377;{data.total}</td>
                                        </tr>
                                        <tr>
                                            <th>RPPID</th>
                                            <td>{data.rppid ?? "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>Date</th>
                                            <td>{new Date(data.createdAt).toLocaleString()}</td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2}>
                                                {
                                                    data.orderStatus !== "Delivered" || data.paymentStatus === "pending" ?
                                                        <button onClick={updateRecord} className='btn btn-dark border-success w-100' style={{backgroundColor:"#3b5d49"}}>Update</button> : null
                                                }
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <h5 className='text-center'>Checkout Products</h5>
                            {/* <div className="card-body">
                                {
                                    data?.products?.map((p, index) => {
                                        return <div className="d-flex flex-xl-row gap-3 mb-3" key={index}>
                                            <div className="product-img">
                                                <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}/${p.product?.pic[0]}`} width="120" height={100} alt="" />
                                                {
                                                    console.log(`check out bottom Image : ${import.meta.env.VITE_APP_IMAGE_SERVER}/${p.product?.pic[0]}`)
                                                }
                                            </div>
                                            <div className="product-info flex-grow-1">
                                                <h5 className="fw-bold mb-1">{p.product?.name}</h5>
                                                <p className="mb-0"> {p?.product?.brand?.name} - {p.color}</p>
                                                <div className="mt-3 hstack gap-2">
                                                    <button type="button" className="btn btn-sm border rounded-full">Size : {p.size}</button>
                                                    <button type="button" className="btn btn-sm border rounded-0">Qty : {p.quantity}</button>
                                                </div>
                                            </div>
                                        </div>
                                    })
                                }
                            </div> */}
                            <div className="card-body">
                                {
                                    data?.products?.map((p, index) => {
                                        return <div className="d-flex flex-xl-row flex-md-row flex-sm-row gap-3 mb-3" key={index}>
                                            <div className="product-img">
                                                <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}/${p.product?.pic[1]}`} width="120" height={100} alt="" />
                                            </div>
                                            <div className="product-info flex-grow-1">
                                                <h5 className="fw-bold mb-1">{p.product?.name}</h5>
                                                <p className="mb-0"> {p?.product?.brand?.name} - {p.color}</p>
                                                <div className="mt-3 hstack gap-2 ">
                                                    <button type="button" className="btn btn-sm border rounded-0 col-md-6" style={{fontSize:"10px"}} >Size : {p.size}</button>
                                                    <button type="button" className="btn btn-sm border rounded-0 " style={{fontSize:"10px"}}>Qty : {p.quantity}</button>
                                                </div>
                                            </div>
                                        </div>
                                    })
                                }
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
