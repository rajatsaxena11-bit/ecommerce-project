import React from 'react'
import { Link } from 'react-router-dom'

export default function About({ title }) {
  return (
    <>
      <section id="about" className="about section">

        <div className="container" data-aos="fade-up">
          <div className="row gx-0">

            <div className="col-lg-6 d-flex flex-column justify-content-center" data-aos="fade-up" data-aos-delay="200">
              <div className="content">
                <h3>Who We Are</h3>
                <h2>Apna Bazar - Shop Top Brand Clothing for Men, Women & Kids at Greate Prices, Delivered to Your Doorstep with Trust and Style.</h2>
                <p className='text-justify'>
                  Welcome to Apna Bazar — your ultimate destination for branded clothing for the whole family. We proudly offer a curated collection from top global brands like Adidas, Nike, Puma, and Mufit, ensuring high-quality fashion for men, women, and kids. Whether you’re shopping for everyday wear, activewear, or something stylish and trendy, Apna Bazar has it all. We’re committed to giving you a smooth, secure, and enjoyable shopping experience with fast delivery and excellent service. Discover fashion that fits your lifestyle and budget — all from the comfort of your home. Style starts here, only at Apna Bazar.
                </p>
                <div className="text-center text-lg-start">
                  {title === "Home" ? <Link to="/about" className="btn-read-more d-inline-flex align-items-center justify-content-center align-self-center">
                    <span>Read More</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link> : null}

                </div>
              </div>
            </div>

            <div className="col-lg-6 d-flex align-items-center" data-aos="zoom-out" data-aos-delay="200">
              <img src="src/assets/img/banner/banner6.jpg" className="img-fluid" alt="" />
            </div>

          </div>
        </div>

      </section>
    </>
  )
}
