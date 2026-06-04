import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Swiper, SwiperSlide } from 'swiper/react';

import { Autoplay, FreeMode, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import { getTestimonial } from "../Redux/ActionCreators/TestimonialActionCreators"
export default function Testimonial() {
    let [testimonial, setTestimonial] = useState([])
    let TestimonialStateData = useSelector(state => state.TestimonialStateData)
     let options = {
        loop: true,
        autoplay: {
            delay: 2000
        },
        pagination: false,
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            }
        },
        modules: [Autoplay, FreeMode, Pagination]
    }

    let dispatch = useDispatch()

    function getStar(_id) {
        let review = testimonial.find(x => x._id === _id)
        if (review.star === 5)
            return "<i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i>"
        else
            return "<i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-solid fa-star text-warning'></i><i class='fa-regular fa-star text-warning'></i>"
    }

    useEffect(() => {
        (() => {
            dispatch(getTestimonial())
            if (TestimonialStateData.length) {
                setTestimonial(TestimonialStateData.filter(x => x.star >= 4))
            }
        })()
    }, [TestimonialStateData.length])
    return (
        <>
            <div className="page-content">
                <section className="section-padding">
                    <div className="container">
                        <div className="text-center pb-3">
                            <h3 className="mb-0 h3 fw-bold">Our Customers Review</h3>
                            <p className="mb-0 text-capitalize">At {import.meta.env.VITE_APP_SITE_NAME}, our customers are at the heart of everything we do. Read genuine experiences shared by happy shoppers who love our quality, fast delivery, and reliable service. Their words inspire us to keep improving and delivering the best shopping experience every time you choose Shopingo.</p>
                        </div>
                        <div className="">
                            <Swiper {...options}>
                                {
                                    testimonial.map(item => {
                                        return <SwiperSlide key={item._id}>
                                            <div className='card p-3 border-3 mx-2' style={{backgroundColor:"#dadada"}}>
                                                <h6 className='text-center fs-5'>{item.user.name}</h6>
                                                <p className='text-center fs-4' dangerouslySetInnerHTML={{ __html: getStar(item._id) }} />
                                                <div className='testimonial-message'>{item.message}</div>
                                            </div>
                                        </SwiperSlide>
                                    })
                                }
                            </Swiper>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
