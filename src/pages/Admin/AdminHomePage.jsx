import { useEffect, useState } from 'react'
import Sidebar from '../../components/Sidebar'

export default function AdminHomePage() {
    let [user, setUser] = useState({})

    useEffect(() => {
        (async () => {
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
                method: "GET",
                headers: {
                    "authorization": localStorage.getItem("token"),
                    "content-type": "application/json"
                }
            })
            response = await response.json()
            setUser({ ...response.data })
            // console.log("Response : ",response)
            // console.log("user Data : ",user)
        })()
    }, [])
    return (
        <>
            <div className="page-content">
                <div className="container-fluid my-3 px-5">
                    <div className="row">
                        <div className="col-md-3">
                            <Sidebar />
                        </div>
                        <div className="col-md-9">
                            <h5 className=' text-light p-2 text-center'style={{backgroundColor:"#3b5d50"}}>Admin Profile</h5>
                            <table className='table table-bordered'>
                                <tbody>
                                    <tr>
                                        <th>Name</th>
                                        <th>{user.name}</th>
                                    </tr> 
                                    <tr>
                                        <th>User Name</th>
                                        <th>{user.userName}</th>
                                    </tr>
                                    <tr>
                                        <th>Email</th>
                                        <th>{user.email}</th>
                                    </tr>
                                    <tr>
                                        <th>Phone</th>
                                        <th>{user.phone}</th>
                                    </tr>
                                    <tr>
                                        <th>Role</th>
                                        <th>{user.role}</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
