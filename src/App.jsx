import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ShopPage from './pages/ShopPage'
import Aboutus from './pages/Aboutus'
import ServicePage from './pages/ServicePage'
import BlogPage from './pages/BlogPage'
import ContactUsPage from './pages/ContactUsPage'
import AdminHome from './pages/Admin/AdminHome'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />}></Route>
          <Route path='/shop' element={<ShopPage />}></Route>
          <Route path='/aboutus' element={<Aboutus />}></Route>
          <Route path='/services' element={<ServicePage />}></Route>
          <Route path='/blog' element={<BlogPage />}></Route>
          <Route path='/contactus' element={<ContactUsPage />}></Route>

          {/* ==============Admin Routes================ */}
          <Route path='/admin' element={<AdminHome/>}></Route>


        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}
