import React from 'react'

export default function Values() {
  return (
    <>
      <section id="values" className="values section">


        <div className="container section-title" data-aos="fade-up">
          <h2>Our Values</h2>
          <p>What we value most<br /></p>
        </div>

        <div className="container">

          <div className="row gy-4">

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="card">
                <img src="src/assets/img/values-1.png" className="img-fluid" alt="" />
                <h3> Quality You Can Trust</h3>
                <p>We partner with top brands like Adidas, Nike, Puma, and Mufit to ensure every product meets high standards. From stitching to style, quality is at the heart of everything we offer.</p>
              </div>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <div className="card">
                <img src="src/assets/img/values-2.png" className="img-fluid" alt="" />
                <h3>Fashion for Everyone</h3>
                <p>Our collection is designed for men, women, and kids — so the whole family can shop in one place. Whether it’s casual, sporty, or trendy, we’ve got styles for every vibe.</p>
              </div>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
              <div className="card">
                <img src="src/assets/img/values-3.png" className="img-fluid" alt="" />
                <h3>Customer-First Approach</h3>
                <p>Your satisfaction matters most. From secure payments to fast delivery and smooth returns, we’re here to make your shopping experience simple, safe, and stress-free — every single time.</p>
              </div>
            </div>

          </div>

        </div>

      </section>
    </>
  )
}
