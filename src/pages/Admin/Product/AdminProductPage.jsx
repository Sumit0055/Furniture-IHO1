import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

import $ from 'jquery';  // Import jQuery
import 'datatables.net-dt/css/dataTables.dataTables.min.css'; // Import DataTables styles
import 'datatables.net';

import Sidebar from '../../../components/Sidebar'

import { getProduct, deleteProduct } from "../../../Redux/ActionCreators/ProductActionCreators"
export default function AdminProductPage() {
    let ProductStateData = useSelector(state => state.ProductStateData)
    let dispatch = useDispatch()

    function deleteRecord(_id) {
        if (confirm("Are You Sure to Delete That Item  : ")) {
            dispatch(deleteProduct({ _id: _id }))
            getAPIData()
        }
    }
    function getAPIData() {
        dispatch(getProduct())
        let time = setTimeout(() => {
            $('#DataTable').DataTable()
        }, 500)
        return time
    }
    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
    }, [ProductStateData.length])
    return (
        <>
            <div className="page-content">
                <div className="container-fluid my-3 px-5">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            <h5 className=' text-light p-2 text-center' style={{backgroundColor:"#3b5d50"}}>Product <Link to="/admin/product/create"><i className='fa-solid fa-plus fs-3 float-end text-light'></i></Link></h5>
                            <div className="table-responsive">
                                <table id='DataTable' className='table table-bordered'>
                                    <thead>
                                        <tr>
                                            <th>Id</th>
                                            <th>Name</th>
                                            <th>Maincategory</th>
                                            <th>Subcategory</th>
                                            <th>Brand</th>
                                            <th>Color</th>
                                            <th>Size</th>
                                            <th>Base Price</th>
                                            <th>Discount</th>
                                            <th>Final Price</th>
                                            <th>Stock</th>
                                            <th>Stock Quantity</th>
                                            <th>Product Weight</th>
                                            <th>Product Care</th>
                                            <th>Pic</th>
                                            <th>Active</th>
                                            <th></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            ProductStateData.map(item => {
                                                return <tr key={item._id}>
                                                    <td>{item._id}</td>
                                                    <td>{item.name}</td>
                                                    <td>{item.maincategory?.name}</td>
                                                    <td>{item.subcategory?.name}</td>
                                                    <td>{item.brand?.name}</td>
                                                    <td>{item.color.join()}</td>
                                                    <td>{item.size.join()}</td>
                                                    <td>&#8377;{item.basePrice}</td>
                                                    <td>{item.discount}%</td>
                                                    <td>&#8377;{item.finalPrice}</td>
                                                    <td>{item.stock ? "Yes" : "No"}</td>
                                                    <td>{item.stockQuantity}</td>
                                                    <td>{item.weight}</td>
                                                    <td>{item.care}</td>
                                                    <td>
                                                        <div style={{width:350}}>
                                                            {
                                                                item?.pic?.map((p,index) => {
                                                                    return <Link key={index} to={`${import.meta.env.VITE_APP_IMAGE_SERVER}/${p}`} target='_blank' rel='noreferrer'>
                                                                        <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}/${p}`} height={50} width={80} className='m-1' alt="" />
                                                                    </Link>
                                                                })
                                                            }
                                                        </div>
                                                    </td>
                                                    <td>{item.active ? "Yes" : "No"}</td>
                                                    <td><Link to={`/admin/product/edit/${item._id}`} className='btn btn-primary'><i className='fa-solid fa-pencil'></i></Link></td>
                                                    <td>{localStorage.getItem("role")==="Super Admin"?<button onClick={() => deleteRecord(item._id)} className='btn btn-danger'><i className='fa-solid fa-trash'></i></button>:null}</td>
                                                </tr>
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
