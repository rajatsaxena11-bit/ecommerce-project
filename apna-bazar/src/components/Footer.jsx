import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { getNewsletter, createNewsletter } from '../Redux/ActionCreators/NewsletterActionCreators'
import { useDispatch, useSelector } from 'react-redux'

export default function Footer() {

  let [email, setEmail] = useState("")
  let [message, setMessage] = useState("")

  let NewsletterStateData = useSelector((state) => state.NewsletterStateData)

  let dispatch = useDispatch()

  function PostData(e) {
        e.preventDefault()
        if (email) {
            let item = NewsletterStateData.find(x => x.email === email)
            if (item)
                setMessage("This Email Address Is Already Registered With Us ")
            else {
                dispatch(createNewsletter({
                    email: email,
                    active: true

                }))
                setMessage("Thanks to Subscribe Our Newsletter Service, Now We Can Send Regrading New Products And Best Offers")
            }
            setEmail("")
        }
        else
        setMessage("Please Enter a Valid Email Address")
    }

  useEffect(() => {
    (() => {
      dispatch(getNewsletter())
    })()
  }, [NewsletterStateData.length])
  return (
    <>
      <footer id="footer" className="footer text-light">

        <div className="footer-newsletter">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-7">
                <h2 className='text-light'>Join Our Newsletter</h2>
                <p>{message ? message : 'Subscribe to our newsletter and receive the latest news about our products and services!'}</p>
                <form onSubmit={PostData}>
                  <div className="newsletter-form">
                    <input type="email" value={email} name="email" onChange={(e) => setEmail(e.target.value)} />
                    <input type="submit" value="Subscribe" />

                  </div>
                  <div className="loading">Loading</div>
                  <div className="error-message"></div>
                  <div className="sent-message">Your subscription request has been sent. Thank you!</div>
                </form>
              </div>
            </div>
          </div>
        </div> 

        <div className="container footer-top">
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6 footer-about">
              <a href="index.html" className="d-flex align-items-center">
                <span className="sitename text-light">{import.meta.env.VITE_APP_SITE_NAME}</span>
              </a>
              <div className="footer-contact pt-3">
                <p>{import.meta.env.VITE_APP_ADDRESS}</p>
                <p className="mt-3 "><strong>Phone:</strong> <Link to={`tel:${import.meta.env.VITE_REACT_APP_PHONE}`} className='text-light '><span className='fontwriter'>+91 {import.meta.env.VITE_REACT_APP_PHONE}</span></Link></p>
                <p><strong>Email:</strong> <Link to={`mailto:${import.meta.env.VITE_REACT_APP_EMAIL}`} className='text-light'><span className='fontwriter'>{import.meta.env.VITE_REACT_APP_EMAIL}</span></Link ></p>
                <p><strong>WhatsApp:</strong> <Link to={`https://wa.me/${import.meta.env.VITE_REACT_APP_WHATSAPP}`} className='text-light'><span className='fontwriter'>{import.meta.env.VITE_REACT_APP_WHATSAPP}</span></Link ></p>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4 className='text-light'>Useful Links</h4>
              <ul>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/">Home</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/about">About us</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/shop">Shop</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/contactus">Contact Us</Link></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4 className='text-light'>Our Services</h4>
              <ul>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/features">Features</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="/testimonials">Testimonials</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="#">Privacy Policy</Link></li>
                <li><i className="text-light bi bi-chevron-right"></i> <Link className="text-light" to="#">Terms & Conditions</Link></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-12">
              <h4 className='text-light '>Follow Us</h4>
              <p className='text-light'>Cras fermentum odio eu feugiat lide par naso tierra videa magna derita valies</p>
              <div className="social-links d-flex">
                <Link className="text-light" to={import.meta.env.VITE_REACT_APP_TWITTER}><i className="bi bi-twitter-x"></i></Link>
                <Link className="text-light" to={import.meta.env.VITE_REACT_APP_FACEBOOK}><i className="bi bi-facebook"></i></Link>
                <Link className="text-light" to={import.meta.env.VITE_REACT_APP_INSTAGRAM}><i className="bi bi-instagram"></i></Link>
                <Link className="text-light" to={import.meta.env.VITE_REACT_APP_LINKEDIN}><i className="bi bi-linkedin"></i></Link>
                <Link className="text-light" to={import.meta.env.VITE_REACT_APP_YOUTUBE}><i className="bi bi-youtube"></i></Link>
              </div>
            </div>

          </div>
        </div>

        <div className="container copyright text-center mt-4">
          <p>© <span>Copyright</span> <strong className="px-1 sitename">{import.meta.env.VITE_APP_SITE_NAME}</strong> <span>All Rights Reserved</span></p>

        </div>

      </footer>
    </>
  )
}
