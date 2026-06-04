// import React from 'react'
// import Testimonials from '../components/Testimonials'

// export default function BlogPage() {
//   return (
//     <>
//         {/* <!-- Start Blog Section --> */}
// 		<div className="blog-section">
// 			<div className="container">
				
// 				<div className="row">

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-1.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">First Time Home Owner Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 19, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-2.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">How To Keep Your Furniture Clean</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Robert Fox</a></span> <span>on <a href="#">Dec 15, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-3.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">Small Space Furniture Apartment Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 12, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-1.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">First Time Home Owner Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 19, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-2.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">How To Keep Your Furniture Clean</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Robert Fox</a></span> <span>on <a href="#">Dec 15, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-3.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">Small Space Furniture Apartment Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 12, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-1.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">First Time Home Owner Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 19, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-2.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">How To Keep Your Furniture Clean</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Robert Fox</a></span> <span>on <a href="#">Dec 15, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="col-12 col-sm-6 col-md-4 mb-5">
// 						<div className="post-entry">
// 							<a href="#" className="post-thumbnail"><img src="images/post-3.jpg" alt="Image" className="img-fluid"/></a>
// 							<div className="post-content-entry">
// 								<h3><a href="#">Small Space Furniture Apartment Ideas</a></h3>
// 								<div className="meta">
// 									<span>by <a href="#">Kristin Watson</a></span> <span>on <a href="#">Dec 12, 2021</a></span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>

// 				</div>
// 			</div>
// 		</div>
// 		{/* <!-- End Blog Section -->	 */}
// {/* ==========================Testimonials============================ */}
//         <Testimonials/>
//     </>
//   )
// }



import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getFaq } from "../Redux/ActionCreators/FaqActionCreators"
// import { getFaq } from "../../../Redux/ActionCreators/FaqActionCreators"

export default function FaqPage() {
  const dispatch = useDispatch()
  const faqData = useSelector(state => state.FaqStateData)

  useEffect(() => {
    dispatch(getFaq())
  }, [dispatch])

  return (
    <div className="container my-5 mb-2">
      <h4 className="fw-bold text-center fs-2 mb-3"><i className="fa-solid fa-person-circle-question fs-1"></i> FAQ'S</h4>
      <div className="accordion" id="faqAccordion ">
        {faqData && faqData.map((item, index) => (
          <div className="accordion-item mb-3" key={item._id}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button 
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`} 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target={`#collapse${index}`} 
                aria-expanded={index === 0 ? "true" : "false"} 
                aria-controls={`collapse${index}`}
              >
                {item.question}
              </button>
            </h2>
            <div 
              id={`collapse${index}`} 
              className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} 
              aria-labelledby={`heading${index}`} 
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
