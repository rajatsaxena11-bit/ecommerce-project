import React, { useEffect } from 'react'
import Breadcrum from '../../../components/Breadcrum'
import Sidebar from '../Sidebar'
import { Link } from 'react-router-dom'
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import $ from 'jquery'

import { getCheckout, deleteCheckout, updateCheckout } from '../../../Redux/ActionCreators/CheckoutActionCreators'
import { useDispatch, useSelector } from 'react-redux'


export default function AdminCheckout() {

  let dispatch = useDispatch()
  let CheckoutStateData = useSelector(state => state.CheckoutStateData)

  function updateRecord(id) {
    if (window.confirm("Are You Sure to Update Status : ")) {
      let item = CheckoutStateData.find(x => x.id === id)
      dispatch(updateCheckout({ ...item, active: !item.active }))
      getAPIData()
    }
  }

  function updateRecord(id) {
    if (window.confirm("Are You Sure to Update Status : ")) {
      let item = CheckoutStateData.find(x => x.id === id)
      dispatch(updateCheckout({ ...item, active: !item.active }))
      getAPIData()
    }
  }

  function getAPIData() {
    dispatch(getCheckout())
    if (CheckoutStateData.length) {
      var time = setTimeout(() => {
        $('#myTable').DataTable()
      }, 300)
      return time
    }
  }
  useEffect(() => {
    let time = getAPIData()
    return () => clearTimeout(time)
  }, [CheckoutStateData.length])
  return (
    <>
      <Breadcrum title="Admin" />
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className='bg-primary w-100 p-2 text-light text-center'>Checkout</h5>
            <div className="table-responsive">
              <table id="myTable" className='table table-bordered table-striped table-hover'>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>User</th>
                    <th>Order Status</th>
                    <th>Payment Mode</th>
                    <th>Payment Status</th>
                    <th>Subtotal</th>
                    <th>Shipping</th>
                    <th>Total</th>
                    <th>RPPID</th>
                    <th></th>
                    {/* <th></th> */}
                  </tr>
                </thead>
                <tbody>
                  {
                    CheckoutStateData.map(item => {
                      return <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{new Date(item.date).toLocaleString()}</td>
                        <td>{item.user}</td>
                        <td>{item.orderStatus}</td>
                        <td>{item.paymentMode}</td>
                        <td>{item.paymentStatus}</td>
                        <td>&#8377;{item.subtotal}</td>
                        <td>&#8377;{item.shipping}</td>
                        <td>&#8377;{item.total}</td>
                        <td>{item.rppid ? item.rppid : "N/A"}</td>
                        <td><Link to={`/admin/checkouts/show/${item.id}`} className='btn btn-primary'><i className='fa fa-eye'></i></Link></td>
                        {/* <td>{item.active===false?<button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='fa fa-trash'></i></button>:null}</td> */}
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






