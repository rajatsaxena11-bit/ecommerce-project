

import React, { useState } from 'react'
// Swiper Import
import { Swiper, SwiperSlide } from 'swiper/react';
// import { FreeMode, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
// Swiper Import End

export default function ProductSliders({ title, data }) {
    let [ShowPerPage, SetShowPerPage] = useState(4)
    let options = {
        slidesPerView: ShowPerPage,
        spaceBetween: 50,
        freeMode: true,
        loop: true,
        // pagination: {
        //     clickable: true,
        // },
        // modules: [FreeMode, Pagination],
        className: "mySwiper"
    }

    // Events on window Size
    function HandleWindowResize() {
        if (window.innerWidth < 576)
            SetShowPerPage(1)
        else if (window.innerWidth < 768)
            SetShowPerPage(2)
        else if (window.innerWidth < 1200)
            SetShowPerPage(3)
        else
            SetShowPerPage(4)
    }

    window.addEventListener("resize", HandleWindowResize)
    return (
        <>
            <section id="team" className="team section">

                <div className="container section-title" data-aos="fade-up">
                    <h2>{title}</h2>
                    <p>Checkout Our Latest {title} Products </p>
                </div>

                <div className="container">

                    <div className=" gy-4">
                        <Swiper {...options}>
                            {
                                data.map(item => {
                                    return <SwiperSlide key={item.id}>
                                        <div className=" d-flex align-items-stretch" data-aos="fade-up" data-aos-delay="100">
                                            <div className="team-member">
                                                <div className="member-img">
                                                    <img src={`${import.meta.env.VITE_API_BASE_URL}${item.pic[0]}`} style={{ height: 300 }} className="w-100" alt="" />
                                                </div>
                                                   
                                                <div className="member-info">
                                                    <h4 style={{height:50}}>{item.name}</h4>
                                                    <span>{item.stock ? `${item.stockQuantity} Left In Stock` : "Out Of Stock"}</span>
                                                    <p><del>&#8377; {item.basePrice}</del>  &#8377; {item.finalPrice} <sup>{item.discount}% Off</sup></p>
                                                     <div class="">
                                                        <Link to = {`/product/${item.id}`} className='btn btn-primary text-light w-100'><i class="fa fa-shopping-cart">Add to Cart</i></Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* <Link to="" className='btn btn-primary w-100'>Add to Cart</Link> */}
                                    </SwiperSlide>
                                })
                            }
                        </Swiper>
                    </div>

                </div>

            </section>
        </>
    )
}
