import React, { useState } from 'react'

import { Link } from 'react-router-dom'


import { createContactUs } from '../Redux/ActionCreators/ContactusActionCreators'
import { useDispatch } from 'react-redux'
import FormValidator from '../Validators/FormValidator'
import Breadcrum from './Breadcrum'

export default function ContactUsPage() {
    let [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    })

    let [errorMessage, setErrorMessage] = useState({
        name: "Name Field is Mendatory",
        email: "Email Field is Mendatory",
        phone: "Phone Field is Mendatory",
        subject: "Subject Field is Mendatory",
        message: "Message Field is Mendatory"
    })

    let [show, setShow] = useState(false)
    let [message, setMessage] = useState("")

    let dispatch = useDispatch()

    function getInputData(e) {
        let { name, value } = e.target

        setErrorMessage((old) => {
            return {
                ...old,
                [name]: FormValidator(e)
            }
        })
        setData((old) => {
            return {
                ...old,
                [name]: value
            }
        })
    }

    function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            dispatch(createContactUs({ ...data, active: true, date: new Date() }))
            setData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            })
            setErrorMessage({
                name: "Name Field is Mendatory",
                email: "Email Field is Mendatory",
                phone: "Phone Field is Mendatory",
                subject: "Subject Field is Mendatory",
                message: "Message Field is Mendatory"
            })
            setMessage("Thanks to Share Query With Us....Out Team Will Contact You Soon")
        }
    }
    return (
        <>
            <Breadcrum title="Contact Us" />
            <section id="contact" className="contact section">


                <div className="container section-title" data-aos="fade-up">
                    {/* <h2>Contact</h2> */}
                    <p>Contact Us</p>
                </div>

                <div className="container" data-aos="fade-up" data-aos-delay="100">

                    <div className="row gy-4">

                        <div className="col-lg-6">

                            <div className="row gy-4">
                                <div className="col-md-6">
                                    <div className="info-item text-center" data-aos="fade" data-aos-delay="200">
                                        <i className="bi bi-geo-alt"></i>
                                        <h3>Address</h3>
                                        <p>{import.meta.env.VITE_React_APP_ADDRESS}</p>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="info-item text-center" data-aos="fade" data-aos-delay="300">
                                        <i className="bi bi-telephone"></i>
                                        <h3>Call Us</h3>
                                        <Link to={`${import.meta.env.VITE_REACT_APP_PHONE}`} target='_blank' rel='noreferrer'>{import.meta.env.VITE_REACT_APP_PHONE}</Link>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="info-item text-center" data-aos="fade" data-aos-delay="400">
                                        <i className="bi bi-envelope"></i>
                                        <h3>Email Us</h3>
                                        <Link to={`${import.meta.env.VITE_REACT_APP_EMAIL}`} target='_blank' rel='noreferrer'>{import.meta.env.VITE_REACT_APP_EMAIL}</Link>
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="info-item text-center" data-aos="fade" data-aos-delay="500">
                                        <i className="bi bi-clock"></i>
                                        <h3>Whats App</h3>
                                        <Link to={`https://wa.me/7987468211`} target='_blank' rel='noreferrer'>{import.meta.env.VITE_REACT_APP_WHATSAPP}</Link>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="col-lg-6">
                            <form  onSubmit={postData} data-aos="fade-up" data-aos-delay="200">
                                <p className='text-center mb-3'>{message ? message : 'Do you have any query ? Please write to us'}</p>
                                <div className="row gy-4">

                                    <div className="col-12">
                                        <input type="text" onChange={getInputData} value={data.name} name="name"
                                            className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} placeholder="Your Name" />
                                        {show && errorMessage.name ? <p>{errorMessage.name}</p> : null}
                                    </div>

                                    <div className="col-md-6 ">
                                        <input type="email" onChange={getInputData} value={data.email}
                                            className={`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`} name="email" placeholder="Your Email" />
                                        {show && errorMessage.email ? <p>{errorMessage.email}</p> : null}
                                    </div>

                                    <div className="col-md-6 ">
                                        <input type="text" onChange={getInputData} value={data.phone}
                                            className={`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`} name="phone" placeholder="Your Number" />
                                        {show && errorMessage.phone ? <p>{errorMessage.phone}</p> : null}
                                    </div>

                                    <div className="col-12">
                                        <input type="text" onChange={getInputData} value={data.subject}
                                            className={`form-control ${show && errorMessage.subject ? 'border-danger' : 'border-primary'}`} name="subject" placeholder="Subject" />
                                        {show && errorMessage.subject ? <p>{errorMessage.subject}</p> : null}
                                    </div>

                                    <div className="col-12">
                                        <textarea onChange={getInputData} value={data.message} rows={8}
                                            className={`form-control ${show && errorMessage.message ? 'border-danger' : 'border-primary'}`} name="message" rows="6" placeholder="Message" ></textarea>
                                        {show && errorMessage.message ? <p>{errorMessage.message}</p> : null}
                                    </div>

                                    <div className="col-12 text-center">
                                        <button type="submit" className='btn btn-primary'>Send Message</button>
                                    </div>

                                </div>
                            </form>
                        </div>

                    </div>

                </div>

                <div className='w-100 mt-5'>
                    <iframe width="100%" height="300" id='gmap_canvas'
                        src="https://maps.google.com/maps?q=Indore IT Park&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed">
                    </iframe>
                </div>

            </section>
        </>
    )
}
