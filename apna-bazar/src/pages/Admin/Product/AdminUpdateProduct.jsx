

import React, { useEffect, useRef, useState } from 'react'
import Breadcrum from '../../../components/Breadcrum'
import Sidebar from '../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'

import { useDispatch, useSelector } from 'react-redux'
// import { getProduct, updateProduct } from '../../../Redux/ActionCreators/ProductActionCreators'

import { getProduct, updateProduct } from '../../../Redux/ActionCreators/ProductActionCreators'
import { getMaincategory } from '../../../Redux/ActionCreators/MainCategoryActionCreators'
import { getSubcategory } from '../../../Redux/ActionCreators/SubCategoryActionCreators'
import { getBrand } from '../../../Redux/ActionCreators/BrandActionCreators'

let rte;

export default function AdminUpdateProduct() {
  let { id } = useParams()
  let refdiv = useRef(null);
  const[flag, setFlag] = useState(false)

  let [data, SetData] = useState({
    name: "",
    maincategory: "",
    submaincategory: "",
    brand: "",
    color: "",
    size: "",
    basePrice: "",
    discount: 0,
    finalprice: "",
    stock: true,
    stockQuantity: "",
    description: "",
    pic: [],
    active: true
  })

  let [errorMessage, setErrorMessage] = useState({
    name: "",
    color: "",
    size: "",
    basePrice: "",
    discount: "",
    stockQuantity: "",
    pic: ""

  })

  let [show, setShow] = useState(false)
  let navigate = useNavigate()

  let ProductStateData = useSelector(state => state.ProductStateData)
  let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)
  let dispatch = useDispatch() // Redux

  function getInputData(e) {
    var name = e.target.name
    var value = e.target.files && e.target.files.length ? data.pic.concat(Array.from(e.target.files).map(x => "product/" + x.name)) : e.target.value


    setErrorMessage((old) => {
      return {
        ...old,
        [name]: e.target.files ? ImageValidator(e) : FormValidator(e)
      }
    })
    SetData((old) => {
      return {
        ...old,
        [name]: name === "active" ? (value === "1" ? true : false) : value
      }
    })
  }
  async function PostData(e) {
    e.preventDefault();

    let bp = parseInt(data.basePrice)
    let d = parseInt(data.discount)
    let fp = parseInt(bp - bp * d / 100)
    let stockQuantity = parseInt(data.stockQuantity)

    let error = Object.values(errorMessage).find(x => x !== "")
    if (error)
      setShow(true)
    else {

      let item = ProductStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
      if (item) {
        setShow(true)
        setErrorMessage((old) => {
          return {
            ...old,
            'name': 'Product With Same Name Already Exist'
          }
        })
        return
      }

      dispatch(updateProduct({
        ...data,
        basePrice: bp,
        discount: d,
        finalprice: fp,
        stockQuantity: stockQuantity,
        maincategory: data.maincategory ? data.maincategory : MaincategoryStateData[0].name,
        submaincategory: data.submaincategory ? data.submaincategory : SubcategoryStateData[0].name,
        brand: data.brand ? data.brand : BrandStateData[0].name,
        description: rte.getHTMLCode()
      }))
      // For Backened
      // let formData = new FormData()
      // formData.append("id", data.id)
      // formData.append("_id", data._id) // For NodeJs Students 
      // formData.append("name", data.name)
      // formData.append("pic", data.pic)
      // formData.append("active", data.active)
      // dispatch(createProduct(formData))
      // For Backened
      navigate("/admin/product")
    }
  }

  useEffect(() => {
    dispatch(getMaincategory())
  }, [MaincategoryStateData.length])
  useEffect(() => {
    dispatch(getSubcategory())
  }, [SubcategoryStateData.length])
  useEffect(() => {
    dispatch(getBrand())
  }, [BrandStateData.length])
  // useEffect(() => {
  //   rte = new window.RichTextEditor(refdiv.current);
  //   rte.setHTMLCode("");
  // }, [])
  useEffect(() => {
    dispatch(getProduct())
    if (ProductStateData.length) {
      let item = ProductStateData.find(x => x.id === id)
      SetData(item)
      rte = new window.RichTextEditor(refdiv.current);
      rte.setHTMLCode(item.description);
    }
  }, [ProductStateData.length])
  return (
    <>
      <Breadcrum title="Admin" />

      <div className="container-fluid my-5">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <h5 className='bg-primary text-center text-light p-2 w-100'>Product <Link to="/admin/product/"><i className='fa fa-long-arrow-left text-light float-end'></i></Link></h5>
            <form onSubmit={PostData}>
              <div className="mb-3">
                <label>Name*</label>
                <input type="text" value={data.name} name="name" onChange={getInputData} placeholder='Product Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
              </div>
              <div className="row">
                <div className=" col-md-6 mb-3">
                  <label>Base Price*</label>
                  <input type="number" value={data.basePrice} name="basePrice" onChange={getInputData} placeholder='Product Base Price' className={`form-control border-3 ${show && errorMessage.basePrice ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.basePrice ? <p className='text-danger'>{errorMessage.basePrice}</p> : null}
                </div>
                <div className=" col-md-6 mb-3">
                  <label>Discount*</label>
                  <input type="number" name="discount" value={data.discount} onChange={getInputData} placeholder='Discount On Product' className={`form-control border-3 ${show && errorMessage.discount ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.discount ? <p className='text-danger'>{errorMessage.discount}</p> : null}
                </div>
              </div>
              {/* ------ */}
              <div className="row">
                <div className=" col-md-6 mb-3">
                  <label>Color*</label>
                  <input type="text" name="color" value={data.color} onChange={getInputData} placeholder='Product Color' className={`form-control border-3 ${show && errorMessage.color ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.color ? <p className='text-danger'>{errorMessage.color}</p> : null}
                </div>
                <div className=" col-md-6 mb-3">
                  <label>Size*</label>
                  <input type="text" name="size" value={data.size} onChange={getInputData} placeholder='Product Size' className={`form-control border-3 ${show && errorMessage.size ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.size ? <p className='text-danger'>{errorMessage.size}</p> : null}
                </div>
              </div>

              <div className="row">
                <div className="col-md-3 mb-3">
                  <label>Maincategory*</label>
                  <select name="maincategory" value={data.maincategory} onChange={getInputData} className='form-select border-3 border-primary'>
                    {
                      MaincategoryStateData && MaincategoryStateData.filter(x => x.active).map((item) => {
                        return <option key={item.id}>{item.name}</option>
                        //  return <option key={item._id} value={item._id}>{item.name}</option>
                      })
                    }
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Subcategory*</label>
                  <select name="subcategory" value={data.subcategory} onChange={getInputData} className='form-select border-3 border-primary'>
                    {
                      SubcategoryStateData && SubcategoryStateData.filter(x => x.active).map((item) => {
                        return <option key={item.id}>{item.name}</option>
                        //  return <option key={item._id} value={item._id}>{item.name}</option>
                      })
                    }
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Brand*</label>
                  <select name="brand" value={data.brand} onChange={getInputData} className='form-select border-3 border-primary'>
                    {
                      BrandStateData && BrandStateData.filter(x => x.active).map((item) => {
                        return <option key={item.id}>{item.name}</option>
                        //  return <option key={item._id} value={item._id}>{item.name}</option>
                      })
                    }
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Stock*</label>
                  <select name="stock" value={data.stock} onChange={getInputData} className='form-select border-3 border-primary'>
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <label>Description</label>
                <div className='form-control border-3 border-primary'>
                  <textarea ref={refdiv} name="description" value={data.description} onChange={getInputData} placeholder='Product Description' rows={5} ></textarea>
                </div>
              </div>

              <div className="row">
                <div className=" col-md-6 mb-3">
                  <label>Stock Quantity*</label>
                  <input type="number" name="stockQuantity" value={data.stockQuantity} onChange={getInputData} placeholder='stockQuantity' className={`form-control border-3 ${show && errorMessage.stockQuantity ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.stockQuantity ? <p className='text-danger'>{errorMessage.stockQuantity}</p> : null}
                </div>

                <div className=" col-md-6 mb-3">
                  <label>Active*</label>
                  <select name="active" value={data.active ? "1" : "0"} className='form-select border-3 border-primary' onChange={getInputData}>
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <div className=" col-md-6 mb-3">
                  <label>Pic</label>
                  <input type="file" name="pic" multiple onChange={getInputData} className={`form-control border-3 ${show && errorMessage.pic ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.pic ? <p className='text-danger'>{errorMessage.pic}</p> : null}
                </div>
                <div className=" col-md-6 mb-3">
                  <label>Pic(Click on pic to delete)</label>
                 <div>
                  {
                    data.pic?.map((item, index)=>{
                      return <img onClick={()=>{
                        data.pic.splice(index,1)
                        setFlag(!flag)
                      }} src={`${import.meta.env.VITE_API_BASE_URL}${item}`} className='me-1 mb-1' height={80} width={80} alt="" />
                    })
                  }
                 </div>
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
