import React from 'react'
import AdminSidebar from '../../components/AdminSidebar'

export default function AdminHome() {
  return (
    <>
     <div className="container-fluid my-3">
        <div className="row">
            <div className="col-md-3">
        <div className="row">
                <AdminSidebar/>
            </div>
        </div>
        <div className="col-md-8 ">
            <h5 className='border p-2 text-center'>Admin</h5>
            <table className='table'>
                <tbody>
                    <tr>
                        <th>Name</th>
                        {/* <td>{data.name}</td> */}
                        <td>Sumit</td>
                    </tr>
                      <tr>
                        <th>User Name</th>
                        {/* <td>{data.username}</td> */}
                        <td>Sumit Dutt</td>
                    </tr>
                     <tr>
                        <th>Email</th>
                        {/* <td>{data.email}</td> */}
                        <td>sumitduttdev@gmail.com</td>
                    </tr> 
                    <tr>
                        <th>Phone</th>
                        {/* <td>{data.phone}</td> */}
                        <td>+91 9643762686</td>
                    </tr> 
                    <tr>
                        <th>Role</th>
                        {/* <td>{data.role}</td> */}
                        <td>Super Admin</td>
                    </tr> 
                </tbody>
            </table>
        </div>
    </div>
    </div>
    </>
  )
}
