import React from 'react'
import Service from '../components/Service'
import Team from '../components/Team'
import Testimonials from '../components/Testimonials'
import imgsofa from "../assets/sofa.png"

export default function Aboutus() {
  return (
    <>
      <section className="section-padding mt-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-xl-6">
              <h3 className="fw-bold text-center">Our Story</h3>
              <p>We began with a simple vision — to make premium furniture more accessible, affordable, and enjoyable for every home. What started as a small idea has grown into a vibrant collection where quality meets comfort. Our journey began with the belief that customers deserve not just furniture, but a complete home experience that’s stylish, user‑friendly, and reliable.</p>
              <p>From the very beginning, we’ve focused on understanding what homeowners truly need. Whether it’s stylish sofas, cozy recliners, or versatile storage solutions, we are committed to bringing you the best, all in one place. We work closely with trusted craftsmen and suppliers to ensure quality, comfort, and value in every piece of furniture.</p>
              <p>As a customer‑first brand, we’ve built our furniture collection to be more than just a store. It’s a space where design, trust, and comfort come together. With features like smart filtering, secure payment options, easy returns, and fast delivery, we aim to provide a seamless furniture shopping experience you can rely on.</p>
              <p>Our team continues to innovate and improve, all with one goal in mind — making furniture shopping simple, satisfying, and smart. From enhancing product designs to streamlining the online experience, we are dedicated to ensuring that every customer finds comfort, style, and reliability with ease.</p>
            </div>
            <div className="col-12 col-xl-6">
              <img src={imgsofa} className="img-fluid h-100" alt="" />
            </div>
          </div>
          <Team />
          <Testimonials />
        </div>
      </section>
    </>
  )
}
