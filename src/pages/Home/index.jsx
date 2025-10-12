import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	const navigate = useNavigate()
	return (
		<div className='min-h-screen bg-white'>
			<nav className='absolute top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex justify-between items-center py-4'>
						<div className='flex items-center'>
							<div
								className='text-2xl font-bold text-[#2b5d7a]'
								style={{
									fontFamily: 'Pacifico, serif',
								}}
							>
								RoadDoggs
							</div>
						</div>
						<div className='hidden md:flex items-center space-x-8'>
							<a
								href='#features'
								className='text-[#2b5d7a] hover:text-[#4a90a4] transition-colors duration-200'
							>
								Features
							</a>
							<a
								href='#how-it-works'
								className='text-[#2b5d7a] hover:text-[#4a90a4] transition-colors duration-200'
							>
								How It Works
							</a>
							<a
								href='#pricing'
								className='text-[#2b5d7a] hover:text-[#4a90a4] transition-colors duration-200'
							>
								Pricing
							</a>
							<a
								href='/signup'
								className='bg-[#4a90a4] text-white px-6 py-2 rounded-lg hover:bg-[#2b5d7a] transition-colors duration-200 whitespace-nowrap cursor-pointer'
							>
								Sign Up
							</a>
						</div>

						<button
							className='md:hidden cursor-pointer'
							onClick={() => setIsMenuOpen(!isMenuOpen)}
						>
							<i
								className={`ri-${
									isMenuOpen ? 'close' : 'menu'
								}-line text-2xl text-[#2b5d7a]`}
							></i>
						</button>
					</div>

					{isMenuOpen && (
						<div className='md:hidden bg-white border-t border-gray-200'>
							<div className='px-2 pt-2 pb-3 space-y-1'>
								<a
									href='#features'
									className='block px-3 py-2 text-[#2B5D7A] hover:text-[#4A90A4]'
								>
									Features
								</a>
								<a
									href='#how-it-works'
									className='block px-3 py-2 text-[#2B5D7A] hover:text-[#4A90A4]'
								>
									How It Works
								</a>
								<a
									href='#pricing'
									className='block px-3 py-2 text-[#2B5D7A] hover:text-[#4A90A4]'
								>
									Pricing
								</a>
								<a
									href='/login'
									className='w-full text-left bg-[#4A90A4] text-white px-3 py-2 rounded-lg hover:bg-[#2B5D7A] transition-colors duration-200 cursor-pointer'
								>
									Sign Up
								</a>
							</div>
						</div>
					)}
				</div>
			</nav>
			<section className='relative h-screen flex items-center justify-center overflow-hidden'>
				<div
					className='absolute inset-0 bg-cover bg-center bg-no-repeat'
					style={{
						backgroundImage: `url('https://readdy.ai/api/search-image?query=stunning%20warm%20golden%20hour%20landscape%20photograph%20showing%20an%20open%20road%20winding%20through%20mountains%20and%20desert%20terrain%2C%20warm%20color%20grading%20with%20golden%20sunlight%2C%20cinematic%20composition%2C%20professional%20travel%20photography%2C%20vast%20open%20sky%2C%20dramatic%20lighting%2C%20peaceful%20and%20adventurous%20atmosphere%2C%20high%20quality%20nature%20photography&width=1920&height=1080&seq=hero-road&orientation=landscape')`,
					}}
				>
					<div className='absolute inset-0 bg-black/30'></div>
				</div>
				<div className='relative z-10 text-center px-4 max-w-4xl mx-auto'>
					<h1
						className='text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg'
						style={{
							fontFamily: 'Montserrat, sans-serif',
						}}
					>
						Your AI Road Trip Companion
					</h1>
					<p
						className='text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed'
						style={{ fontFamily: 'Open Sans, sans-serif' }}
					>
						Discover hidden gems, plan together, and create unforgettable
						memories with intelligent, personalized road trip planning.
					</p>
					<button
						className='bg-[#E8A87C] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#d4956a] transition-all duration-200 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer'
						onClick={e => {
							e.preventDefault()
							navigate('/signup')
						}}
					>
						Start Planning Your Adventure
					</button>
				</div>
			</section>

			<section className='py-20 bg-gray-50'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid md:grid-cols-3 gap-12'>
						<div className='text-center'>
							<div className='w-16 h-16 bg-[#4A90A4] rounded-full flex items-center justify-center mx-auto mb-6'>
								<i className='ri-brain-line text-2xl text-white'></i>
							</div>
							<h3
								className='text-xl font-semibold text-[#2B5D7A] mb-4'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								AI-Powered Personalization
							</h3>
							<p
								className='text-gray-600 leading-relaxed'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Our intelligent recommendation engine learns your preferences to
								suggest the perfect stops, routes, and experiences tailored just
								for you.
							</p>
						</div>

						<div className='text-center'>
							<div className='w-16 h-16 bg-[#4A90A4] rounded-full flex items-center justify-center mx-auto mb-6'>
								<i className='ri-team-line text-2xl text-white'></i>
							</div>
							<h3
								className='text-xl font-semibold text-[#2B5D7A] mb-4'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Collaborative Planning
							</h3>
							<p
								className='text-gray-600 leading-relaxed'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Plan together in real-time with friends and family. Share ideas,
								vote on destinations, and coordinate seamlessly from anywhere.
							</p>
						</div>

						<div className='text-center'>
							<div className='w-16 h-16 bg-[#4A90A4] rounded-full flex items-center justify-center mx-auto mb-6'>
								<i className='ri-compass-3-line text-2xl text-white'></i>
							</div>
							<h3
								className='text-xl font-semibold text-[#2B5D7A] mb-4'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Hidden Gem Discovery
							</h3>
							<p
								className='text-gray-600 leading-relaxed'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Uncover authentic local experiences and off-the-beaten-path
								destinations that most travelers never find.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Feature Preview Section */}
			<section id='features' className='py-20 bg-white'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='text-center mb-16'>
						<h2
							className='text-4xl font-bold text-[#2B5D7A] mb-4'
							style={{ fontFamily: 'Montserrat, sans-serif' }}
						>
							Everything You Need for the Perfect Road Trip
						</h2>
						<p
							className='text-xl text-gray-600 max-w-3xl mx-auto'
							style={{ fontFamily: 'Open Sans, sans-serif' }}
						>
							Powerful features designed to make your journey planning
							effortless and your adventures unforgettable.
						</p>
					</div>

					{/* Interactive Map Preview */}
					<div className='mb-16'>
						<div className='bg-gray-100 rounded-xl p-8 text-center'>
							<div className='relative h-96 bg-gradient-to-br from-[#4A90A4] to-[#2B5D7A] rounded-lg flex items-center justify-center'>
								<div className='text-white'>
									<i className='ri-map-2-line text-6xl mb-4'></i>
									<h3 className='text-2xl font-semibold mb-2'>
										Interactive Route Planning
									</h3>
									<p className='text-lg opacity-90'>
										Google Maps integration with custom RoadDoggs styling
									</p>
								</div>
								{/* Sample waypoints */}
								<div className='absolute top-4 left-4 w-4 h-4 bg-[#E8A87C] rounded-full'></div>
								<div className='absolute top-12 right-8 w-4 h-4 bg-[#E8A87C] rounded-full'></div>
								<div className='absolute bottom-8 left-12 w-4 h-4 bg-[#E8A87C] rounded-full'></div>
								<div className='absolute bottom-4 right-4 w-4 h-4 bg-[#E8A87C] rounded-full'></div>
							</div>
						</div>
					</div>

					{/* Feature Cards */}
					<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-route-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Route Optimization
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Smart routing with elevation profiles perfect for RV users and
								fuel efficiency optimization.
							</p>
						</div>

						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-live-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Real-time Collaboration
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								See who's online, share updates instantly, and coordinate with
								presence indicators.
							</p>
						</div>

						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-magic-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								AI Recommendations
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Personalized suggestions based on your interests, travel style,
								and group preferences.
							</p>
						</div>

						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-download-cloud-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Offline Maps
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Download maps for remote areas and never worry about losing
								signal on your adventure.
							</p>
						</div>

						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-wallet-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Budget Tracking
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Track expenses, split costs with travel companions, and optimize
								your budget automatically.
							</p>
						</div>

						<div className='bg-white border-2 border-[#E8A87C]/20 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200'>
							<div className='w-12 h-12 bg-[#4A90A4] rounded-lg flex items-center justify-center mb-4'>
								<i className='ri-share-line text-xl text-white'></i>
							</div>
							<h3
								className='text-lg font-semibold text-[#2B5D7A] mb-3'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Share & Export
							</h3>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Export itineraries to your favorite apps or share beautiful trip
								summaries with friends.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Social Proof Section */}
			<section className='py-20 bg-gray-50'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='text-center mb-16'>
						<h2
							className='text-4xl font-bold text-[#2B5D7A] mb-4'
							style={{ fontFamily: 'Montserrat, sans-serif' }}
						>
							Trusted by Road Trip Enthusiasts
						</h2>
						<p
							className='text-xl text-gray-600'
							style={{ fontFamily: 'Open Sans, sans-serif' }}
						>
							Join thousands of travelers who've discovered their perfect
							adventures with RoadDoggs
						</p>
					</div>

					{/* Statistics */}
					<div className='grid md:grid-cols-3 gap-8 mb-16'>
						<div className='text-center'>
							<div
								className='text-4xl font-bold text-[#2B5D7A] mb-2'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								196M+
							</div>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Annual Road Trippers Served
							</p>
						</div>
						<div className='text-center'>
							<div
								className='text-4xl font-bold text-[#2B5D7A] mb-2'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								AI-Powered
							</div>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Personalized Recommendations
							</p>
						</div>
						<div className='text-center'>
							<div
								className='text-4xl font-bold text-[#2B5D7A] mb-2'
								style={{ fontFamily: 'Montserrat, sans-serif' }}
							>
								Real-Time
							</div>
							<p
								className='text-gray-600'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Collaborative Planning
							</p>
						</div>
					</div>

					{/* Testimonials */}
					<div className='grid md:grid-cols-3 gap-8'>
						<div className='bg-white rounded-xl p-6 shadow-lg'>
							<div className='flex items-center mb-4'>
								<img
									src='https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20confident%20young%20woman%20with%20brown%20hair%20smiling%20warmly%2C%20solo%20traveler%2C%20adventurous%20spirit%2C%20natural%20lighting%2C%20friendly%20expression%2C%20travel%20enthusiast%20portrait%2C%20authentic%20photography&width=80&height=80&seq=rachel-testimonial&orientation=squarish'
									alt='Rachel - Solo Planner'
									className='w-12 h-12 rounded-full object-cover mr-4'
								/>
								<div>
									<h4 className='font-semibold text-[#2B5D7A]'>Rachel M.</h4>
									<p className='text-sm text-gray-600'>
										Solo Adventure Planner
									</p>
								</div>
							</div>
							<p
								className='text-gray-700 italic'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								"RoadDoggs helped me discover amazing hidden spots I never would
								have found on my own. The AI recommendations were spot-on for my
								solo adventures!"
							</p>
						</div>

						<div className='bg-white rounded-xl p-6 shadow-lg'>
							<div className='flex items-center mb-4'>
								<img
									src='https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20middle-aged%20man%20with%20glasses%20smiling%20warmly%2C%20family%20coordinator%2C%20reliable%20and%20friendly%20expression%2C%20natural%20lighting%2C%20father%20figure%2C%20authentic%20family%20portrait%20photography&width=80&height=80&seq=frank-testimonial&orientation=squarish'
									alt='Frank - Family Coordinator'
									className='w-12 h-12 rounded-full object-cover mr-4'
								/>
								<div>
									<h4 className='font-semibold text-[#2B5D7A]'>Frank T.</h4>
									<p className='text-sm text-gray-600'>
										Family Trip Coordinator
									</p>
								</div>
							</div>
							<p
								className='text-gray-700 italic'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								"Planning family road trips used to be stressful, but RoadDoggs
								made it fun! Everyone could contribute ideas and we found
								kid-friendly stops we all loved."
							</p>
						</div>

						<div className='bg-white rounded-xl p-6 shadow-lg'>
							<div className='flex items-center mb-4'>
								<img
									src='https://readdy.ai/api/search-image?query=professional%20headshot%20of%20a%20young%20man%20with%20beard%20smiling%20confidently%2C%20group%20organizer%2C%20leadership%20qualities%2C%20natural%20lighting%2C%20friendly%20and%20approachable%20expression%2C%20travel%20group%20coordinator%20portrait&width=80&height=80&seq=gabe-testimonial&orientation=squarish'
									alt='Gabe - Group Organizer'
									className='w-12 h-12 rounded-full object-cover mr-4'
								/>
								<div>
									<h4 className='font-semibold text-[#2B5D7A]'>Gabe L.</h4>
									<p className='text-sm text-gray-600'>Group Trip Organizer</p>
								</div>
							</div>
							<p
								className='text-gray-700 italic'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								"Coordinating trips for 8 friends was a nightmare before
								RoadDoggs. Now everyone stays in sync and we actually enjoy the
								planning process!"
							</p>
						</div>
					</div>
				</div>
			</section>
			{/* CTA Section */}
			<section className='py-20 bg-[#2B5D7A]'>
				<div className='max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8'>
					<h2
						className='text-4xl font-bold text-white mb-6'
						style={{ fontFamily: 'Montserrat, sans-serif' }}
					>
						Ready to Start Your Next Adventure?
					</h2>
					<p
						className='text-xl text-white/90 mb-8'
						style={{ fontFamily: 'Open Sans, sans-serif' }}
					>
						Join thousands of travelers who trust RoadDoggs to plan their
						perfect road trips.
					</p>
					<button className='bg-[#E8A87C] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#d4956a] transition-all duration-200 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer'>
						Get Started Free
					</button>
				</div>
			</section>

			{/* Footer */}
			<footer className='bg-[#F5E6D3] py-12'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid md:grid-cols-4 gap-8'>
						<div>
							<div
								className='text-2xl font-bold text-[#2B5D7A] mb-4'
								style={{ fontFamily: 'Pacifico, serif' }}
							>
								RoadDoggs
							</div>
							<p
								className='text-gray-600 text-sm'
								style={{ fontFamily: 'Open Sans, sans-serif' }}
							>
								Your intelligent travel companion for unforgettable road trip
								adventures.
							</p>
						</div>

						<div>
							<h4 className='font-semibold text-[#2B5D7A] mb-4'>Product</h4>
							<ul className='space-y-2 text-sm text-gray-600'>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Features
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Pricing
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Mobile App
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										API
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h4 className='font-semibold text-[#2B5D7A] mb-4'>Company</h4>
							<ul className='space-y-2 text-sm text-gray-600'>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										About
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Blog
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Careers
									</a>
								</li>
								<li>
									<a href='#' className='hover:text-[#4A90A4] cursor-pointer'>
										Contact
									</a>
								</li>
							</ul>
						</div>

						<div>
							<h4 className='font-semibold text-[#2B5D7A] mb-4'>Connect</h4>
							<div className='flex space-x-4'>
								<a
									href='#'
									className='w-6 h-6 flex items-center justify-center text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer'
								>
									<i className='ri-twitter-fill text-xl'></i>
								</a>
								<a
									href='#'
									className='w-6 h-6 flex items-center justify-center text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer'
								>
									<i className='ri-facebook-fill text-xl'></i>
								</a>
								<a
									href='#'
									className='w-6 h-6 flex items-center justify-center text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer'
								>
									<i className='ri-instagram-fill text-xl'></i>
								</a>
								<a
									href='#'
									className='w-6 h-6 flex items-center justify-center text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer'
								>
									<i className='ri-linkedin-fill text-xl'></i>
								</a>
							</div>
						</div>
					</div>

					<div className='border-t border-gray-300 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center'>
						<p
							className='text-sm text-gray-600'
							style={{ fontFamily: 'Open Sans, sans-serif' }}
						>
							© 2024 RoadDoggs. All rights reserved.
						</p>
						<div className='flex items-center space-x-4 mt-4 md:mt-0'>
							<a
								href='#'
								className='text-sm text-gray-600 hover:text-[#4A90A4] cursor-pointer'
							>
								Privacy Policy
							</a>
							<a
								href='#'
								className='text-sm text-gray-600 hover:text-[#4A90A4] cursor-pointer'
							>
								Terms of Service
							</a>
							<a
								href='https://readdy.ai/?origin=logo'
								className='text-sm text-gray-600 hover:text-[#4A90A4] cursor-pointer'
							>
								&copy; RoadDoggs 2025
							</a>
						</div>
					</div>
				</div>
			</footer>
		</div>
	)
}

export default Home
