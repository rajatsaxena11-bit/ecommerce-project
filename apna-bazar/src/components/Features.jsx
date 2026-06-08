import React from 'react'

export default function Features() {
  return (
    <>
      <section id="features" className="features section">


        <div className="container section-title" data-aos="fade-up">
          <h2>Features</h2>
          <p>Our Advacedd Features<br /></p>
        </div>

        <div className="container">

          <div className="row gy-5">

            <div className="col-xl-6" data-aos="zoom-out" data-aos-delay="100">
              <img src="src/assets/img/banner/banner10.jpg" className="img-fluid" alt="" />
            </div>

            <div className="col-xl-6 d-flex">
              <div className="row align-self-center gy-4">

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Top Brand Collection</h3>
                  </div>
                </div>

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="300">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>All-In-One Fashion Hub</h3>
                  </div>
                </div>

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="400">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Fast & Safety Delivery</h3>
                  </div>
                </div>

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="500">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Easy Reruns & Exchanges</h3>
                  </div>
                </div>

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="600">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Secure Online Payments</h3>
                  </div>
                </div>

                <div className="col-md-6" data-aos="fade-up" data-aos-delay="700">
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Regular Offers & Discounts</h3>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </section>


      <section id="alt-features" className="alt-features section">

        <div className="container">

          <div className="row gy-5">

            <div className="col-xl-7 d-flex order-2 order-xl-1" data-aos="fade-up" data-aos-delay="200">

              <div className="row align-self-center gy-5">

                <div className="col-md-6 icon-box">
                  <i className="bi bi-award"></i>
                  <div>
                    <h4>Top Brand Collection</h4>
                    <p>We bring you the latest collections from trusted names like Adidas, Nike, Puma, and Mufit — ensuring premium quality and style in every piece you buy.</p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-card-checklist"></i>
                  <div>
                    <h4>All-In-One Fashion Hub</h4>
                    <p>From everyday casuals to sporty fits and trendy outfits, we’ve got options for men, women, and kids. Discover something for every occasion, all under one roof.</p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-dribbble"></i>
                  <div>
                    <h4>Fast & Safety Delivery</h4>
                    <p>No more waiting endlessly! We offer quick and reliable shipping, so your favorite outfits reach your doorstep without delay.</p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-filter-circle"></i>
                  <div>
                    <h4>Easy Reruns & Exchanges</h4>
                    <p>Shop with confidence! Our platform is user-friendly and secured with the latest tech, making browsing, checkout, and payment smooth and safe.</p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-lightning-charge"></i>
                  <div>
                    <h4>Secure Online Payments</h4>
                    <p>Shop with confidence! Our platform is user-friendly and secured with the latest tech, making browsing, checkout, and payment smooth and safe.</p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-patch-check"></i>
                  <div>
                    <h4>Regular Offers & Discounts</h4>
                    <p>Enjoy amazing prices and special deals on top-brand clothing. Save more while staying stylish — because great fashion shouldn’t come with a high price tag.</p>
                  </div>
                </div>

              </div>

            </div>

            <div className="col-xl-5 d-flex align-items-center order-1 order-xl-2" data-aos="fade-up" data-aos-delay="100">
              <img src="src/assets/img/alt-features.png" className="img-fluid" alt="" />
            </div>

          </div>

        </div>

      </section>
    </>
  )
}
