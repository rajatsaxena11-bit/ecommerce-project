import React, { useEffect, useState } from 'react'
// Swiper Import
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
// Swiper Import End
import { useDispatch, useSelector } from 'react-redux'

import { getMaincategory } from '../Redux/ActionCreators/MainCategoryActionCreators'
import { getSubcategory } from '../Redux/ActionCreators/SubCategoryActionCreators'
import { getBrand } from '../Redux/ActionCreators/BrandActionCreators'
import { Link } from 'react-router-dom';

export default function CategorySlider({ title }) {

  let [data, setData] = useState([])

  let MaincategoryStateData = useSelector((state) => state.MaincategoryStateData)
  let SubcategoryStateData = useSelector((state) => state.SubcategoryStateData)
  let BrandStateData = useSelector((state) => state.BrandStateData)

  let dispatch = useDispatch()

  let [ShowPerPage, SetShowPerPage] = useState(title === "Brand" ? 6 : 3)
  let options = {
    slidesPerView: ShowPerPage,
    spaceBetween: 50,
    freeMode: true,
    loop: true,
    pagination: {
      clickable: true,
    },
    modules: [FreeMode, Pagination],
    className: "mySwiper"
  }

  // Events on window Size
  function HandleWindowResize() {
    if (window.innerWidth < 576)
      SetShowPerPage(1)
    else if (window.innerWidth < 768)
      SetShowPerPage(2)
    else
      SetShowPerPage(title === "Brand" ? 6 : 3)
  }

  window.addEventListener("resize", HandleWindowResize)

  useEffect(() => {
    dispatch(getMaincategory())
  }, [MaincategoryStateData.length])
  useEffect(() => {
    dispatch(getSubcategory())
  }, [SubcategoryStateData.length])
  useEffect(() => {
    dispatch(getBrand())
  }, [BrandStateData.length])

  useEffect(() => {
    if (title === "Maincategory" && MaincategoryStateData.length !== 0)
      setData(MaincategoryStateData.filter(x => x.active))

    if (title === "Subcategory" && SubcategoryStateData.length !== 0)
      setData(SubcategoryStateData.filter(x => x.active))

    if (title === "Brand" && BrandStateData.length !== 0)
      setData(BrandStateData.filter(x => x.active))

  }, [title, MaincategoryStateData.length, SubcategoryStateData.length, BrandStateData.length])
  return (
    <>
      <section id="clients" className="clients section">


        <div className="container section-title" data-aos="fade-up">
          <h2>{title}</h2>

        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">

          {/* <div className="swiper init-swiper"> */}
          <Swiper {...options}>
            {
              data.map((item) => {
                return <SwiperSlide className="swiper-slide" key={item.id}>
                 <Link to={`/shop?${title==="Maincategory"?"mc":(title==="Subcategory"?"sc":"br")}=${item.name}`}>
                    <img src={`${import.meta.env.VITE_API_BASE_URL}${item.pic}`} style={{ height: title === "Brand" ? 100 : 300 }} className="w-100" alt="" />
                 </Link>
                </SwiperSlide>

              })
            }
            <div className="swiper-pagination"></div>
          </Swiper>
        </div>

      </section >
    </>
  )
}
