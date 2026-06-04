import React from 'react'
import HeroSection from '../components/HeroSection'
import ProductSection from '../components/ProductSection'
import Service from '../components/Service'
import PopularProduct from '../components/PopularProduct'
import Testimonials from '../components/Testimonials'
import Blog from '../components/Blog'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductSection />
      {/* <Service /> */}
      
      <PopularProduct />
      <Testimonials />
      <Blog />
    </>
  )
}
