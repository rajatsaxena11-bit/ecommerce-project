import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function SecondNavbar() {

    const [mobileNav, setMobileNav] = useState(false)

    const logout = () => {
        localStorage.clear()
        window.location.href = "/login"
    }

    // body scroll stop on mobile menu open
    useEffect(() => {
        if (mobileNav) {
            document.body.classList.add("mobile-nav-active")
        } else {
            document.body.classList.remove("mobile-nav-active")
        }
    }, [mobileNav])

    return (
        <>
            <div className="top-bar  p-2">
                <div className="row">
                    <div className="col-lg-9 col-6">
                        <div className='ms-5 '>
                            <Link className='me-3' target='_blank' rel='noreferrer' to={`mailto:${import.meta.env.VITE_REACT_APP_EMAIL}`}><i className='fa fa-envelope text-light'> <span className='d-none d-md-inline'>{import.meta.env.VITE_REACT_APP_EMAIL}</span></i></Link>
                            <Link className='me-3' target='_blank' rel='noreferrer' to={`tel:${import.meta.env.VITE_REACT_APP_PHONE}`}><i className='fa fa-phone text-light'> <span className='d-none d-md-inline'>{import.meta.env.VITE_REACT_APP_PHONE}</span></i></Link>
                            <Link className='me-3' target='_blank' rel='noreferrer' to={`http://wa.me/${import.meta.env.VITE_REACT_APP_WHATSAPP}`}><i className='fa fa-whatsapp text-light'> <span className='d-none d-md-inline'>{import.meta.env.VITE_REACT_APP_WHATSAPP}</span></i></Link>
                        </div>
                    </div>
                    <div className="col-lg-3 col-6">
                        <div className="float-end me-5">
                            <Link to={`${import.meta.env.VITE_REAT_APP_FACEBOOK}`} target='_blank' className='me-3' rel='noreferrer'><i className=' text-light bi bi-facebook '></i></Link>
                            <Link to={`${import.meta.env.VITE_REAT_APP_INSTAGRAM}`} target='_blank' className='me-3' rel='noreferrer'><i className=' text-light bi bi-instagram '></i></Link>
                            <Link to={`${import.meta.env.VITE_REAT_APP_LINKEDIN}`} target='_blank' className='me-3' rel='noreferrer'><i className=' text-light bi bi-linkedin -'></i></Link>
                            <Link to={`${import.meta.env.VITE_REAT_APP_TWITTER}`} target='_blank' className='me-3' rel='noreferrer'><i className=' text-light bi bi-twitter-x '></i></Link>
                            <Link to={`${import.meta.env.VITE_REAT_APP_YOUTUBE}`} target='_blank' className='me-3' rel='noreferrer'><i className=' text-light bi bi-youtube '></i></Link>
                        </div>

                    </div>
                </div>
            </div>
            <header
                id="header"
                className="header d-flex align-items-center sticky-top"
            >
                <div className="container container-xl position-relative d-flex align-items-center justify-content-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="logo d-flex align-items-center"
                    >
                        <h1 className="sitename m-0">
                            {import.meta.env.VITE_APP_SITE_NAME}
                        </h1>
                    </Link>

                    {/* Navbar */}
                    <nav
                        id="navmenu"
                        className={`navmenu ${mobileNav ? "mobile-nav-active" : ""}`}
                    >

                        <ul>

                            <li>
                                <NavLink
                                    to="/"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/about"
                                    onClick={() => setMobileNav(false)}
                                >
                                    About
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/shop"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Shop
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/features"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Features
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/testimonials"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Testimonials
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/contactus"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Contact Us
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/admin"
                                    onClick={() => setMobileNav(false)}
                                >
                                    Admin
                                </NavLink>
                            </li>

                            {
                                localStorage.getItem("login")
                                    ?
                                    <li className="dropdown">

                                        <button
                                            className="btn-getstarted border-0"
                                            data-bs-toggle="dropdown"
                                        >
                                            {localStorage.getItem("name")}
                                        </button>

                                        <ul className="dropdown-menu">

                                            {
                                                localStorage.getItem("role") === "Buyer"
                                                    ?
                                                    <>
                                                        <li>
                                                            <Link
                                                                className="dropdown-item"
                                                                to="/profile"
                                                            >
                                                                Profile
                                                            </Link>
                                                        </li>

                                                        <li>
                                                            <Link
                                                                className="dropdown-item"
                                                                to="/cart"
                                                            >
                                                                Cart
                                                            </Link>
                                                        </li>

                                                        <li>
                                                            <Link
                                                                className="dropdown-item"
                                                                to="/checkout"
                                                            >
                                                                Checkout
                                                            </Link>
                                                        </li>
                                                    </>
                                                    :
                                                    <li>
                                                        <Link
                                                            className="dropdown-item"
                                                            to="/admin"
                                                        >
                                                            Profile
                                                        </Link>
                                                    </li>
                                            }

                                            <li>
                                                <button
                                                    className="dropdown-item"
                                                    onClick={logout}
                                                >
                                                    Logout
                                                </button>
                                            </li>

                                        </ul>

                                    </li>
                                    :
                                    <li>
                                       <Link   to="/login">
                                        <button
                                            className="btn-getstarted border-0"
                                          
                                            onClick={() => setMobileNav(false)}
                                        >
                                            Login
                                        </button>
                                       </Link>
                                    </li>
                            }

                        </ul>

                    </nav>

                    {/* Mobile Toggle */}
                    <i
                        className={`mobile-nav-toggle d-xl-none bi ${mobileNav ? "bi-x" : "bi-list"
                            }`}
                        onClick={() => setMobileNav(!mobileNav)}
                    ></i>

                </div>
            </header>
        </>
    )
}