import React from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import bannerImg1 from "../assets/couch.png"
import bannerImg2 from "../assets/product-1.png"
import bannerImg3 from "../assets/product-2.png"

export default function HeroSection() {
  return (
    <>
      <div className="hero bg-gradient-to-r from-gray-100 to-gray-200 py-5" >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            {/* Left Content */}
            <div className="col-lg-5 col-md-6 col-12 mb-4 mb-md-0">
              <div className="intro-excerpt text-center text-md-start">
                <h1 className="fw-bold">
                  Modern Interior <span className="d-block">Design Studio</span>
                </h1>
                <p className="mb-4">
                  Discover furniture that blends timeless craftsmanship with modern comfort. Each piece is thoughtfully designed to elevate your living space, offering durability, elegance, and a touch of luxury. From cozy sofas to stylish recliners and versatile puffies, our collection transforms everyday moments into extraordinary experiences.
                </p>
                <p>
                  <Link to="/shop" className="btn btn-secondary me-2">Shop Now</Link>
                  <Link to="/feature" className="btn btn-outline-dark">Explore</Link>
                </p>
              </div>
            </div>
            <div className="col-lg-7 col-md-6 col-12 ">
              <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                autoplay={{ delay: 1500, disableOnInteraction: false }}
                // pagination={{ clickable: true ,dynamicBullets: true,type: "fraction",type: "progressbar"}}
                pagination={{ clickable: true, dynamicBullets: true }}
                navigation={true}
                loop={true}
                style={{ maxHeight: "450px" }}
              >
                <SwiperSlide>
                  <h3 className='text-center text-warning mt-3'>Sofa...</h3>
                  <img
                    src={bannerImg1}
                    className="img-fluid w-100 h-auto"
                    alt="Couch"
                    style={{ objectFit: "contain", maxHeight: "450px" }}
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <h3 className='text-center text-warning mt-3'>Recliner...</h3>
                  <img
                    src={bannerImg2}
                    className="img-fluid w-100 h-auto"
                    alt="Sofa"
                    style={{ objectFit: "contain", maxHeight: "450px" }}
                  />
                </SwiperSlide>
                <SwiperSlide>
                  <h3 className='text-center text-warning mt-3'>Puffy...</h3>
                  <img src={bannerImg3} className="img-fluid w-100 h-auto" alt="Recliner" style={{ objectFit: "contain", maxHeight: "450px" }} />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}





