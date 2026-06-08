import React from 'react'
import Breadcrum from '../../components/Breadcrum'
import Sidebar from './Sidebar'
import Profile from '../../components/Profile'

export default function AdminHome() {
  return (
    <>
     <Breadcrum title = "Admin"/>
     <div className="container-fluid my-3">
        <div className="row">
            <div className="col-md-3">
                <Sidebar/>
            </div>
            <div className="col-md-9">
               <Profile title = "Admin Profile"/>
            </div>
        </div>
     </div>
    </>
  )
}
