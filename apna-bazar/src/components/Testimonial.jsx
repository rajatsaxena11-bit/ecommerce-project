import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
// Swiper Import
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/free-mode';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
// Swiper Import End

import { getTestimonial } from '../Redux/ActionCreators/TestimonialActionCreators'

export default function Testimonial() {

  let TestimonialStateData = useSelector((state) => state.TestimonialStateData)
  let dispatch = useDispatch()

  let [ShowPerPage, SetShowPerPage] = useState(3)
  let options = {
    effect: 'coverflow',
    slidesPerView: ShowPerPage,
    spaceBetween: 50,
    freeMode: true,
    loop: true,
    pagination: {
      clickable: true,
    },
    modules: [EffectCoverflow, Pagination],
    className: "mySwiper"
  }

  // Events on window Size
  function HandleWindowResize() {
    if (window.innerWidth < 768)
      SetShowPerPage(1)
    else
      SetShowPerPage(3)


  }

  window.addEventListener("resize", HandleWindowResize)

  useEffect(() => {
    dispatch(getTestimonial())
  }, [TestimonialStateData.length])
  return (
    <>
      <section id="testimonials" className="testimonials section">


        <div className="container section-title" data-aos="fade-up">
          <h2>Testimonials</h2>
          <p>What they are saying about us<br /></p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">

          <Swiper {...options}>
            {
              TestimonialStateData.filter(x => x.active).map((item) => {
                return <SwiperSlide key={item.id}>
                  <div className="testimonial-item">
                    <div className="stars">
                      <i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i>
                    </div>
                    <p className='slider-message'>{item.message}</p>
                    <div className="profile mt-auto">
                      <img src={`${import.meta.env.VITE_API_BASE_URL}${item.pic}`} className="testimonial-img" alt="" />
                      <h3>{item.name}</h3>
                      <h4>Ceo &amp; Founder</h4>
                    </div>
                  </div>
                </SwiperSlide>
              })
            }
          </Swiper>
        </div >

      </section >
    </>
  )
}
