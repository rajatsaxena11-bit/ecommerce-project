import React, { useEffect, useState } from 'react'
import Breadcrum from '../../../components/Breadcrum'
import Sidebar from '../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'

import { useDispatch, useSelector } from 'react-redux'
import {getMaincategory, updateMaincategory} from '../../../Redux/ActionCreators/MainCategoryActionCreators'

// export default function AdminUpdateMainCategory() {
//   let { id } = useParams()

//   let [data, SetData] = useState({
//     name: "",
//     pic: "",
//     active: true
//   })

//   let [errorMessage, setErrorMessage] = useState({
//     name: "",
//     pic: ""
//   })

//   let [show, setShow] = useState(false)
//   let navigate = useNavigate()
  
//   let MainCategoryStateData = useSelector(state=>state.MainCategoryStateData)
//   let dispatch = useDispatch()

//   function getInputData(e) {
//     var name = e.target.name
//     let value = e.target.files && e.target.files.length ? "maincategory/" + e.target.files[0].name : e.target.value

//     setErrorMessage((old) => {
//       return {
//         ...old,
//         [name]: e.target.files ? ImageValidator(e) : FormValidator(e)
//       }
//     })
//     SetData((old) => {
//       return {
//         ...old,
//         [name]: name === "active" ? (value === "1" ? true : false) : value
//       }
//     })
//   }
//   async function PostData(e) {
//     e.preventDefault();
//     let error = Object.values(errorMessage).find(x => x !== "")
//     if (error)
//       setShow(true)
//     else {
//       let item = MainCategoryStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
//       if (item) {
//         setShow(true)
//         setErrorMessage((old) => {
//           return {
//             ...old,
//             "name": "Maincategory With Same Name Already Exist"
//           }
//         })
//         return
//       }
//       dispatch(updateMaincategory({...data}))
//       navigate("/admin/maincategory")
//     }
//   }
//   // agar ek item add hai or usi item ko dubara add na ho
//   useEffect(() => {
//      dispatch(getMaincategory())
//   }, [MainCategoryStateData.length])
//   return (
//     <>
//       <Breadcrum title="Admin" />
//       <div className="container-fluid my-3">
//         <div className="row">
//           <div className="col-md-3">
//             <Sidebar />
//           </div>
//           <div className="col-md-9">
//             <h5 className='bg-primary p-2 text-light text-center'>Maincategory <Link to="/admin/maincategory"><i className='fa fa-long-arrow-left text-light float-end'></i></Link></h5>
//             <form onSubmit={PostData}>
//               <div className="mb-3">
//                 <label>Name*</label>
//                 <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='MainCategory Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
//                 {show && errorMessage.name ? <p className='text-capitalize text-danger'>{errorMessage.name}</p> : null}
//               </div>
//               <div className="row">
//                 <div className=" col-md-6 mb-3">
//                   <label>Pic</label>
//                   <input type="file" name="pic" onChange={getInputData} className={`form-control border-3 ${show && errorMessage.pic ? 'border-danger' : 'border-primary'}`} />
//                   {show && errorMessage.pic ? <p className='text-danger'>{errorMessage.pic}</p> : null}
//                 </div>
//                 <div className=" col-md-6 mb-3">
//                   <label>Active*</label>
//                   <select name="active" value={data.active ? "1" : "0"} className='form-select border-3 border-primary' onChange={getInputData}>
//                     <option value="1">Yes</option>
//                     <option value="0">No</option>
//                   </select>
//                 </div>
//               </div>
//               <div className="mb-3">
//                 <button type='submit' className='btn btn-primary w-100'>Update</button>
//               </div>
//             </form>

//           </div>
//         </div>
//       </div>
//     </>
//   )
// }
export default function AdminUpdateMainCategory() {
  let { id } = useParams()
  // let [MaincategoryStateData, setMaincategoryStateData] = useState([])
  let [data, setData] = useState({
    name: "",
    pic: "",
    active: true
  })

  let [errorMessage, setErrorMessage] = useState({
    name: "",
    pic: ""

  })

  let [show, setShow] = useState(false)
  let navigate = useNavigate()

  let MaincategoryStateData = useSelector(state => state.MaincategoryStateData) // Redux
  let dispatch = useDispatch() // Redux

  function getInputData(e) {
    var name = e.target.name

    var value = e.target.files && e.target.files.length ? "maincategory/" + e.target.files[0].name : e.target.value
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

      let item = MaincategoryStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
      if (item) {
        setShow(true)
        setErrorMessage((old) => {
          return {
            ...old,
            'name': 'Maincategory With Same Name Already Exist'
          }
        })
        return
      }

      dispatch(updateMaincategory({ ...data }))
      // For Backened
      // let formData = new FormData()
      // formData.append("id", data.id)
      // formData.append("_id", data._id) // For NodeJs Students 
      // formData.append("name", data.name)
      // formData.append("pic", data.pic)
      // formData.append("active", data.active)
      // dispatch(createMaincategory(formData))
      // For Backened
      navigate("/admin/maincategory")
    }
  }

  // 1. Redux Implement
  useEffect(() => {
    dispatch(getMaincategory())
    if (MaincategoryStateData.length) {
      setData(MaincategoryStateData.find(x => x.id===id))
    }
  }, [MaincategoryStateData.length])
  return (
    <>
      <Breadcrum title="Admin" />

      <div className="container-fluid my-5">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className='bg-primary text-center text-light p-2 w-100'>MainCategory <Link to="/admin/maincategory/"><i className='fa fa-long-arrow-left text-light float-end'></i></Link></h5>
            <form onSubmit={PostData}>
              <div className="mb-3">
                <label>Name*</label>
                <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='MainCategory Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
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
