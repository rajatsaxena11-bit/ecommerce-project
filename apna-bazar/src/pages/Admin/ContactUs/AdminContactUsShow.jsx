import React, { useEffect, useState } from 'react'
import Breadcrum from '../../../components/Breadcrum'
import Sidebar from '../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'


import { getContactUs, deleteContactUs, updateContactUs } from '../../../Redux/ActionCreators/ContactUsActionCreators'
import { useDispatch, useSelector } from 'react-redux'


export default function AdminContactUsShow() {
  
  let{id} = useParams()
  let[data, setData] = useState({})

  let dispatch = useDispatch()
  let ContactUsStateData = useSelector(state => state.ContactUsStateData)

  let navigate = useNavigate()

  function deleteRecord() {
    if (window.confirm("Are You Sure To Delete That Item : ")) {
      dispatch(deleteContactus({ id: id }))
      navigate("/admin/contactus")
    }
  }

  function updateRecord() {
    if (window.confirm("Are You Sure to Update Status : ")) {
      let item = ContactUsStateData.find(x => x.id === id)
      dispatch(updateContactUs({ ...item, active: !item.active }))
      getAPIData()
    }
  }

  function getAPIData() {
    dispatch(getContactUs())
    if (ContactUsStateData.length) {
        let item = ContactUsStateData.find(x=>x.id===id)
        if(item)
          setData(item)
        else
          navigate("/admin/contactus")

    }
  }
  useEffect(() => {
    getAPIData()
  }, [ContactUsStateData.length])
  return (
    <>
      <Breadcrum title="Admin" />
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className='bg-primary w-100 p-2 text-light text-center'>ContactUs</h5>
            <div className="table-responsive">
              {/* <table  className='table table-bordered table-striped table-hover'>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Active</th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    ContactUsStateData.map(item => {
                      return <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.subject}</td>
                        <td>{new Date(item.date).toLocaleString()}</td>
                        <td onClick={() => updateRecord(item.id)} style={{ cursor: "pointer" }}>{item.active ? "Yes" : "No"}</td>
                        <td><Link to={`/admin/contactus/show/${item.id}`} className='btn btn-primary'><i className='fa fa-eye'></i></Link></td>
                        <td>{localStorage.getItem("role") === "Super Admin" && item.active === false ? <button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='fa fa-trash'></i></button> : null}</td>
                      </tr>
                    })
                  }
                </tbody>
              </table> */}
              <table className='table table-bordered table-hover table-striped'>
                <tbody>
                  <tr>
                    <th>Id</th>
                    <td>{data.id}</td>
                  </tr>
                    <tr>
                    <th>Name</th>
                    <td>{data.name}</td>
                  </tr>
                    <tr>
                    <th>Email</th>
                    <td>{data.email}</td>
                  </tr>
                    <tr>
                    <th>Phone</th>
                    <td>{data.phone}</td>
                  </tr>
                    <tr>
                    <th>Subject</th>
                    <td>{data.subject}</td>
                  </tr>
                    <tr>
                    <th>Message</th>
                    <td>{data.message}</td>
                  </tr>
                   <tr>
                    <th>Date</th>
                    <td>{new Date(data.date).toLocaleString()}</td>
                  </tr>
                   <tr>
                    <th>Active</th>
                    <td>{data.active?"Yes":"No"}</td>
                  </tr>
                   <tr>
                    <td colSpan={2}>
                      {
                        data.active ?
                          <button className='w-100 btn btn-primary' onClick={updateRecord}>Update Status</button> :
                          <button className='w-100 btn btn-danger' onClick={deleteRecord}>Delete</button>
                      }
                    </td>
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






