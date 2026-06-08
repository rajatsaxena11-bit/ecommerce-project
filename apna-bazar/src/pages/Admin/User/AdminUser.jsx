import React, { useEffect } from 'react'

import SideBar from '../SideBar'
import { Link } from 'react-router-dom'
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { getUser, deleteUser } from '../../../Redux/ActionCreators/UserActionCreators'
import { useDispatch, useSelector } from 'react-redux';
import Breadcrum from '../../../components/Breadcrum';


export default function AdminUser() {

  let dispatch = useDispatch()  // Redux
  let UserStateData = useSelector(state => state.UserStateData)

  function deleteRecord(id) {
    if (window.confirm("Are You Sure To Delete That Item : ")) {
      dispatch(deleteUser({ id: id }))
      getApiData()
    }
  }

  function getApiData() {

    dispatch(getUser())
    if (UserStateData.length) {
      var time = setTimeout(() => {
        $('#myTable').DataTable()
      }, 300)
      return time
    }
  }
  useEffect(() => {
    let time = getApiData()
    return () => clearTimeout(time)

  }, [UserStateData.length])
  
  return (
    <>
      <Breadcrum title="Admin" />

      <div className="container-fluid my-5">
        <div className="row">
          <div className="col-md-3">
            <SideBar />
          </div>
          <div className="col-md-9">
            {/* <h5 className='bg-primary text-center text-light p-2 w-100'>User <Link to="/admin/user/create"><i className='fa fa-plus text-light float-end'></i></Link></h5> */}
              <h5 className='bg-primary w-100 p-2 text-light text-center'>User {localStorage.getItem("role")==="Super Admin"?<Link to="/admin/user/create"><i className='fa fa-plus text-light float-end'></i></Link>:null}</h5>
            <div className="table-responsive">
              <table id="myTable" className='table table-bordered table-striped table-hover'>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    UserStateData.map(item => {
                      return <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.username}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.role}</td>
                        <td>{item.active ? "Yes" : "No"}</td>
                        <td>{localStorage.getItem("role")==="Super Admin" && item.role!=="Buyer"?<Link to={`/admin/user/update/${item.id}`} className='btn btn-primary'><i className='fa fa-edit'></i></Link>:null}</td>
                                                                        <td>{localStorage.getItem("role")==="Super Admin"?<button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='fa fa-trash'></i></button>:null}</td>
                      </tr>
                    })
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
