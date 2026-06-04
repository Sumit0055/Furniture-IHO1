import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';
import 'datatables.net';

import Sidebar from '../../../components/Sidebar'

import { getFaq, deleteFaq } from "../../../Redux/ActionCreators/FaqActionCreators"
export default function AdminFaqPage() {
    let FaqStateData = useSelector(state => state.FaqStateData)
    let dispatch = useDispatch()

    function deleteRecord(_id) {
        if (confirm("Are You Sure to Delete That Item  : ")) {
            dispatch(deleteFaq({ _id: _id }))
            getAPIData()
        }
    }
    function getAPIData() {
        dispatch(getFaq())
        let time = setTimeout(() => {
            $('#DataTable').DataTable()
        }, 500)
        return time
    }
    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
    }, [FaqStateData.length])
    return (
        <>
            <div className="page-content">
                <div className="container-fluid my-3 px-5">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            <h5 className=' text-light p-2 text-center' style={{backgroundColor:"#3b5d50"}}>Faq <Link to="/admin/faq/create"><i className='fa-solid fa-plus fs-3 float-end text-light'></i></Link></h5>
                            <div className="table-responsive">
                                <table id='DataTable' className='table table-bordered'>
                                    <thead>
                                        <tr>
                                            <th>Id</th>
                                            <th>Question</th>
                                            <th>Answer</th>
                                            <th>Active</th>
                                            <th></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            FaqStateData.map(item => {
                                                return <tr key={item._id}>
                                                    <td>{item._id}</td>
                                                    <td>{item.question}</td>
                                                    <td>{item.answer}</td>
                                                    <td>{item.active ? "Yes" : "No"}</td>
                                                    <td><Link to={`/admin/faq/edit/${item._id}`} className='btn btn-primary'><i className='fa-solid fa-pencil'></i></Link></td>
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
