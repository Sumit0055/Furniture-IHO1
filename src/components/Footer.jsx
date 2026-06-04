import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
	return (
		<>
			<footer className="footer-section">
				<div className="container relative">
					<div className="row g-5 mb-5">
						<div className="col-lg-4">
							<div className="mb-4 footer-logo-wrap"><a href="#" className="footer-logo">{import.meta.env.VITE_APP_SITE_NAME}<span>.</span></a></div>
							<p className="mb-4">Premium furniture crafted for modern living. Discover elegant designs, comfort, and durability that transform your home into a stylish and welcoming space. Perfect for every lifestyle.</p>
							<ul className="list-unstyled custom-social">
								<li><Link to={`/`} className='noreferrer' target='_blank'><span className="fa fa-brands fa-facebook-f"></span></Link></li>
								<li><Link to={`/`} className='noreferrer' target='_blank'><span className="fa fa-brands fa-twitter"></span></Link></li>
								<li><Link to={`/`} className='noreferrer' target='_blank'><span className="fa fa-brands fa-instagram"></span></Link></li>
								<li><Link to={`/`} className='noreferrer' target='_blank'><span className="fa fa-brands fa-linkedin"></span></Link></li>
							</ul>
						</div>
						<div className="col-lg-8">
							<div className="row links-wrap">
								<div className="col-4 col-sm-3 col-md-3">
									<ul className="list-unstyled">
										<li><Link to={`/`}>Home</Link></li>
										<li><Link to={`/aboutus`}>About us</Link></li>
										<li><Link to={`/services`}>Services</Link></li>
										{/* <li><Link to={`/faq`}>FAQ</Link></li> */}
										<li><Link to={`/contactus`}>Contact us</Link></li>
									</ul>
								</div>
								<div className="col-4 col-sm-3 col-md-4">
									<ul className="list-unstyled">
										<li><Link to={`/feature`}>Feature</Link></li>
										<li><Link to={`/shop`}>shop</Link></li>
										<li><Link to={`/faq`}>FAQ</Link></li>
									</ul>
								</div>
								<div className="col-4 col-sm-3 col-md-4">
									<ul className="list-unstyled">
										<li><Link to={`/jobs`}>Jobs</Link></li>
										<li><Link to={`/team`}>Our team</Link></li>
										<li><Link to={`/leadership`}>Leadership</Link></li>
										<li><Link to={`/policy`}>Privacy Policy</Link></li>
									</ul>
								</div>
							</div>
						</div>
					</div>
					<div className="border-top copyright">
						<div className="row pt-4">
							<div className="col-lg-6">
								<p className="mb-2 text-center text-lg-start">Copyright &copy;<script>document.write(new Date().getFullYear());</script>. All Rights Reserved. &mdash; Designed with love by <a target='_blank' href="https://my-portfolio-one-vert-92.vercel.app/">IHO-Digitals</a> Distributed By <a target='_blank' hreff="https://my-portfolio-one-vert-92.vercel.app/">Inifites Horizons Opportunities PVT.LTD</a>
								</p>
							</div>
							<div className="col-lg-6 text-center text-lg-end">
								<ul className="list-unstyled d-inline-flex ms-auto">
									<li className="me-4"><a href="#">Terms &amp; Conditions</a></li>
									<li><a href="#">Privacy Policy</a></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</>
	)
}
