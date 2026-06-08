import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePages from './pages/HomePages'
import AboutPage from './pages/AboutPage'
import ShopPage from './pages/ShopPage'
import FeaturesPage from './pages/FeaturesPage'
import TestimonialsPage from './pages/TestimonialsPage'
import ContactUs from './components/ContactUs'
import AdminHome from './pages/Admin/AdminHome'
import AdminMainCategory from './pages/Admin/Maincategory/AdminMainCategory'
import AdminCreateMainCategory from './pages/Admin/Maincategory/AdminCreateMainCategory'
import AdminUpdateMainCategory from './pages/Admin/Maincategory/AdminUpdateMainCategory'
import AdminSubCategory from './pages/Admin/Subcategory/AdminSubCategory'
import AdminCreateSubCategory from './pages/Admin/Subcategory/AdminCreateSubCategory'
import AdminUpdateSubCategory from './pages/Admin/Subcategory/AdminUpdateSubCategory'
import AdminBrand from './pages/Admin/Brand/AdminBrand'
import AdminCreateBrand from './pages/Admin/Brand/AdminCreateBrand'
import AdminUpdateBrand from './pages/Admin/Brand/AdminUpdateBrand'
import AdminTestimonial from './pages/Admin/Testimonial/AdminTestimonial'
import AdminCreateTestimonial from './pages/Admin/Testimonial/AdminCreateTestimonial'
import AdminUpdateTestimonial from './pages/Admin/Testimonial/AdminUpdateTestimonial'

import AdminProduct from './pages/Admin/Product/AdminProduct'
import AdminCreateProduct from './pages/Admin/Product/AdminCreateProduct'
import AdminUpdateProduct from './pages/Admin/Product/AdminUpdateProduct'
import ProductPage from './pages/ProductPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'

import SecondNavbar from './components/SecondNavbar'
import UpdateProfilePage from './pages/UpdateProfilePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import CartPage from './pages/CartPage.jsx'
import Checkout from './pages/CheckoutPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import OrderConfirmationPage from './pages/OrderConfirmationPage.jsx'
import AdminNewsletter from './pages/Admin/Newsletter/AdminNewsletter.jsx'
import AdminContactUs from './pages/Admin/ContactUs/AdminContactUs.jsx'
import AdminContactUsShow from './pages/Admin/ContactUs/AdminContactUsShow.jsx'
import AdminCheckout from './pages/Admin/Checkout/AdminCheckout.jsx'
import AdminCheckoutShow from './pages/Admin/Checkout/AdminCheckoutShow.jsx'
import AdminUser from './pages/Admin/User/AdminUser.jsx'
import AdminCreateUser from './pages/Admin/User/AdminCreateUser.jsx'
import ErrorPage from './pages/ErrorPage.jsx'




function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        {/* <SecondNavbar/> */}
        <main className='main-content'>
          <Routes>
            <Route exact path='' element={<HomePages />} />
            <Route exact path='/about' element={<AboutPage />} />
            <Route exact path='/shop' element={<ShopPage />} />
            <Route exact path='/features' element={<FeaturesPage />} />
            <Route exact path='/testimonials' element={<TestimonialsPage />} />
            <Route exact path='/contactus' element={<ContactUs />} />
            <Route exact path='/product/:id' element={<ProductPage />} />
            <Route exact path='/login' element={<LoginPage />} />
            <Route exact path='/signup' element={<SignUpPage />} />

            {/* // Buyer Routes */}
            {
              localStorage.getItem("login") ?
                <>
                  <Route exact path='/profile' element={<ProfilePage />} />
                  <Route exact path='/update-profile' element={<UpdateProfilePage />} />
                  <Route exact path='/cart' element={<CartPage />} />
                  <Route exact path='/checkout' element={<CheckoutPage />} />
                  <Route exact path='/order-confirmation' element={<OrderConfirmationPage />} />
                </> : null
            }

            {/* // Admin Routes */}

            {
              localStorage.getItem("login") && localStorage.getItem("role") !== "Buyer" ?
                <>
                  <Route exact path='/admin' element={<AdminHome />} />

                  <Route exact path='/admin/maincategory' element={<AdminMainCategory />} />
                  <Route exact path='/admin/maincategory/create' element={<AdminCreateMainCategory />} />
                  <Route exact path='/admin/maincategory/update/:id' element={<AdminUpdateMainCategory />} />

                  {/* // SubCategory */}
                  <Route path='/admin/subcategory' element={<AdminSubCategory />} />
                  <Route exact path='/admin/subcategory/create' element={<AdminCreateSubCategory />} />
                  <Route exact path='/admin/subcategory/update/:id' element={<AdminUpdateSubCategory />} />

                  {/* // Brand */}
                  <Route path='/admin/brand' element={<AdminBrand />} />
                  <Route exact path='/admin/brand/create' element={<AdminCreateBrand />} />
                  <Route exact path='/admin/brand/update/:id' element={<AdminUpdateBrand />} />

                  {/* // Testimonial */}
                  <Route path='/admin/testimonial' element={<AdminTestimonial />} />
                  <Route exact path='/admin/testimonial/create' element={<AdminCreateTestimonial />} />
                  <Route exact path='/admin/testimonial/update/:id' element={<AdminUpdateTestimonial />} />

                  {/* // Product */}
                  <Route path='/admin/product' element={<AdminProduct />} />
                  <Route exact path='/admin/product/create' element={<AdminCreateProduct />} />
                  <Route exact path='/admin/product/update/:id' element={<AdminUpdateProduct />} />

                  <Route exact path='/admin/newsletter' element={<AdminNewsletter />} />

                  {/* //ContactUs */}
                  <Route exact path='/admin/contactus' element={<AdminContactUs />} />
                  <Route exact path='/admin/contactus/show/:id' element={<AdminContactUsShow />} />

                  {/* //Checkout */}
                  <Route exact path='/admin/checkouts' element={<AdminCheckout />} />
                  <Route exact path='/admin/checkouts/show/:id' element={<AdminCheckoutShow />} />

                  {/* // User */}
                  {/* <Route path='/admin/user' element={<AdminUser />} />
              <Route exact path='/admin/user/create' element={<AdminCreateUser/>}/>
              <Route exact path='/admin/user/update/:id' element={<AdminUpdateUser/>}/> */}
                </> : null
            }



            <Route exact path='/*' element={<ErrorPage />} />

          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
