import React, { useEffect, useState } from 'react'
import Breadcrum from '../../../components/Breadcrum'
import Sidebar from '../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'

import { useDispatch, useSelector } from 'react-redux'
import {getTestimonial, updateTestimonial} from '../../../Redux/ActionCreators/TestimonialActionCreators'

export default function AdminUpdateTestimonial() {
  let { id } = useParams()
  
  let [data, setData] = useState({
    name: "",
    message:"",
    pic: "",
    active: true
  })

  let [errorMessage, setErrorMessage] = useState({
    name: "",
    message: "",
    pic: ""

  })

  let [show, setShow] = useState(false)
  let navigate = useNavigate()

  let TestimonialStateData = useSelector(state => state.TestimonialStateData) // Redux
  let dispatch = useDispatch() // Redux

  function getInputData(e) {
    var name = e.target.name

    var value = e.target.files && e.target.files.length ? "testimonial/" + e.target.files[0].name : e.target.value
    // For Backened
    // var value = e.target.files && e.target.files.length ? e.target.files[0]: e.target.value
    // For Backened
    


    setErrorMessage((old) => {
      return {
        ...old,
        [name]: e.target.files ? ImageValidator(e) : FormValidator(e)

      }
    })
    setData((old) => {
      return {
        ...old,
        [name]: name === "active" ? (value === "1" ? true : false) : value

      }
    })
  }
  async function PostData(e) {
    e.preventDefault();
    let error = Object.values(errorMessage).find(x => x !== "")
    if (error)
      setShow(true)
    else {

      let item = TestimonialStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
      if (item) {
        setShow(true)
        setErrorMessage((old) => {
          return {
            ...old,
            'name': 'Testimonial With Same Name Already Exist'
          }
        })
        return
      }

      dispatch(updateTestimonial({ ...data }))
      // For Backened
      // let formData = new FormData()
      // formData.append("id", data.id)
      // formData.append("_id", data._id) // For NodeJs Students 
      // formData.append("name", data.name)
      // formData.append("pic", data.pic)
      // formData.append("active", data.active)
      // dispatch(createTestimonial(formData))
      // For Backened
      navigate("/admin/testimonial")
    }
  }

  // 1. Redux Implement
  useEffect(() => {
    dispatch(getTestimonial())
    if (TestimonialStateData.length) {
      setData(TestimonialStateData.find(x => x.id===id))
    }
  }, [TestimonialStateData.length])
  return (
    <>
      <Breadcrum title="Admin" />

      <div className="container-fluid my-5">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className='bg-primary text-center text-light p-2 w-100'>Testimonial <Link to="/admin/testimonial/"><i className='fa fa-long-arrow-left text-light float-end'></i></Link></h5>
            <form onSubmit={PostData}>
              <div className="mb-3">
                <label>Name*</label>
                <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='Testimonial Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
              </div>
              <div className="mb-3">
                <label>Message*</label>
                <textarea name="message" value={data.message} onChange={getInputData} id="" placeholder='Message...' rows={5} className={`form-control border-3 ${show && errorMessage.message?'border-danger':'border-primary'}`}></textarea>
                  {show && errorMessage.message ? <p className='text-danger'>{errorMessage.message}</p> : null}
              </div>
              <div className="row">
                <div className=" col-md-6 mb-3">
                  <label>Pic</label>
                  <input type="file" name="pic" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.pic ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.pic ? <p className=' text-capitalize text-danger'>{errorMessage.pic}</p> : null}
                </div>
                <div className=" col-md-6 mb-3">
                  <label>Active*</label>
                  <select name="active" value={data.active ? "1" : "0"} className='form-select border-3 border-primary' onChange={getInputData}>
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <button type='submit' className='btn btn-primary w-100'>Update</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
