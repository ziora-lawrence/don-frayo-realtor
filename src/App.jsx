import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

// Property data with more details
const properties = [
  {
    id: 1,
    title: 'Luxury 5-Bedroom Villa',
    location: 'Bodija, Ibadan',
    price: '₦450,000,000',
    image: '/property1.jpg',
    beds: 5,
    baths: 6,
    sqft: '6,500',
    description: 'Experience unparalleled luxury in this stunning 5-bedroom villa featuring a private swimming pool, smart home automation, and breathtaking views of Ibadan. Perfect for families seeking elegance and comfort.',
    features: ['Swimming Pool', 'Smart Home', 'Garden', 'Garage (3 cars)', 'Security System', 'Guest House'],
    agent: 'John Adeyemi',
    agentImage: '/agent.jpg'
  },
  {
    id: 2,
    title: 'Modern 4-Bedroom Duplex',
    location: 'Jericho, Ibadan',
    price: '₦280,000,000',
    image: '/property2.jpg',
    beds: 4,
    baths: 5,
    sqft: '4,200',
    description: 'A beautifully designed modern duplex in the prestigious Jericho area. Features contemporary architecture, spacious living areas, and premium finishes throughout.',
    features: ['Modern Kitchen', 'Study Room', 'Balcony', 'Parking Space', '24/7 Power', 'Water Treatment'],
    agent: 'Sarah Okafor',
    agentImage: '/agent.jpg'
  },
  {
    id: 3,
    title: 'Premium Penthouse Suite',
    location: 'Ring Road, Ibadan',
    price: '₦180,000,000',
    image: '/property3.jpg',
    beds: 3,
    baths: 4,
    sqft: '3,800',
    description: 'Live above it all in this exclusive penthouse suite. Floor-to-ceiling windows offer panoramic city views, while the rooftop terrace is perfect for entertaining.',
    features: ['Rooftop Terrace', 'City Views', 'Elevator Access', 'Concierge', 'Gym Access', 'Underground Parking'],
    agent: 'Michael Ibrahim',
    agentImage: '/agent.jpg'
  },
  {
    id: 4,
    title: 'Elegant Family Estate',
    location: 'Moniya, Ibadan',
    price: '₦320,000,000',
    image: '/property4.jpg',
    beds: 6,
    baths: 7,
    sqft: '7,200',
    description: 'This magnificent family estate combines traditional Nigerian architecture with modern amenities. Set on expansive grounds with mature gardens and multiple outdoor spaces.',
    features: ['Large Garden', 'Outdoor Kitchen', 'Boys Quarters', 'Solar Power', 'Borehole', 'CCTV Security'],
    agent: 'Fatima Bello',
    agentImage: '/agent.jpg'
  },
  {
    id: 5,
    title: 'Contemporary 3-Bedroom Apartment',
    location: 'Challenge, Ibadan',
    price: '₦95,000,000',
    image: '/property1.jpg',
    beds: 3,
    baths: 3,
    sqft: '2,400',
    description: 'Stylish urban living in the heart of Challenge. This contemporary apartment offers modern finishes, excellent security, and easy access to shopping and business districts.',
    features: ['Open Plan Living', 'Fitted Wardrobes', 'Intercom', 'Generator', 'Play Area', 'Shopping Nearby'],
    agent: 'David Nwosu',
    agentImage: '/agent.jpg'
  },
  {
    id: 6,
    title: 'Executive 4-Bedroom Bungalow',
    location: 'Moniya, Ibadan',
    price: '₦150,000,000',
    image: '/property2.jpg',
    beds: 4,
    baths: 4,
    sqft: '3,500',
    description: 'Single-story elegance in a serene Moniya neighborhood. This executive bungalow offers spacious rooms, a beautiful garden, and a peaceful environment for family living.',
    features: ['Single Story', 'Corner Plot', 'Fenced Compound', 'Paved Driveway', 'Storage Room', 'Pet Friendly'],
    agent: 'Grace Adeleke',
    agentImage: '/agent.jpg'
  }
]

// Services data
const services = [
  {
    icon: '🏠',
    title: 'Property Sales',
    description: 'We help you buy and sell premium properties across Ibadan with ease and transparency.'
  },
  {
    icon: '🔑',
    title: 'Property Rentals',
    description: 'Find your perfect rental home or let us help you manage your rental properties professionally.'
  },
  {
    icon: '📋',
    title: 'Property Management',
    description: 'Full-service property management including maintenance, tenant screening, and rent collection.'
  },
  {
    icon: '💼',
    title: 'Real Estate Consulting',
    description: 'Expert advice on property investments, market trends, and portfolio optimization.'
  }
]

// Testimonials data
const testimonials = [
  {
    id: 1,
    name: 'Mr. & Mrs. Adebayo',
    role: 'Homeowners',
    image: '/agent.jpg',
    text: 'Don Frayo made our dream of owning a home in Bodija a reality. Their professionalism and dedication were exceptional throughout the entire process.',
    rating: 5
  },
  {
    id: 2,
    name: 'Dr. Chinedu Okonkwo',
    role: 'Property Investor',
    image: '/agent.jpg',
    text: 'I have worked with many real estate companies, but Don Frayo stands out for their integrity and market knowledge. Highly recommended!',
    rating: 5
  },
  {
    id: 3,
    name: 'Mrs. Amina Yusuf',
    role: 'First-time Buyer',
    image: '/agent.jpg',
    text: 'As a first-time buyer, I was nervous about the process. The team at Don Frayo guided me every step of the way. Thank you!',
    rating: 5
  }
]

// FAQ data
const faqs = [
  {
    question: 'What areas in Ibadan do you cover?',
    answer: 'We cover all major areas in Ibadan including Bodija, Jericho, Ring Road, Challenge, Moniya, and surrounding neighborhoods. Our extensive network ensures we have properties available across the entire city.'
  },
  {
    question: 'How do I schedule a property viewing?',
    answer: 'You can schedule a viewing by calling us at +234 701 501 7571, filling out the contact form on our website, or visiting our office. We offer flexible viewing times including weekends and evenings.'
  },
  {
    question: 'What documents do I need to buy a property?',
    answer: 'Typically, you will need a valid ID, proof of income, bank statements, and in some cases, a letter of employment. Our team will guide you through all requirements specific to your purchase.'
  },
  {
    question: 'Do you offer property management services?',
    answer: 'Yes, we offer comprehensive property management services including tenant screening, rent collection, maintenance coordination, and regular property inspections.'
  },
  {
    question: 'Can I get a mortgage through Don Frayo?',
    answer: 'We work with several partner banks and financial institutions to help our clients secure mortgage financing. Our team can guide you through the mortgage application process.'
  }
]

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
}

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
}

const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [showAllProperties, setShowAllProperties] = useState(false)
  const [activeFaq, setActiveFaq] = useState(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  // Handle form submission
  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setShowContactModal(false)
    }, 3000)
  }

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSelectedProperty(null)
        setShowAllProperties(false)
        setShowContactModal(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProperty || showAllProperties || showContactModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [selectedProperty, showAllProperties, showContactModal])

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0"
            >
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
                className={`text-xl md:text-2xl font-bold transition-colors ${
                  isScrolled ? 'text-slate-800' : 'text-white'
                }`}
              >
                Don Frayo
                <span className="block text-xs md:text-sm font-normal opacity-80">Real Estate</span>
              </a>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Properties', 'Services', 'Testimonials', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase()); }}
                  whileHover={{ y: -2 }}
                  className={`text-sm font-medium transition-colors hover:opacity-80 ${
                    isScrolled ? 'text-slate-700 hover:text-slate-900' : 'text-white'
                  }`}
                >
                  {item}
                </motion.a>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowContactModal(true)}
                className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Get Started
              </motion.button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
                }`}
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white shadow-lg overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                {['Home', 'About', 'Properties', 'Services', 'Testimonials', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase()); }}
                    className="block py-2 px-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <button
                  onClick={() => { setShowContactModal(true); setIsMenuOpen(false); }}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white px-5 py-3 rounded-lg text-sm font-medium transition-colors mt-2"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
            src="/hero-bg.jpg"
            alt="Ibadan cityscape"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight"
            >
              Find Your Perfect Property
              <motion.span
                variants={fadeInUp}
                className="block text-amber-400"
              >
                in Ibadan
              </motion.span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg md:text-xl text-slate-200 mb-8 md:mb-10 max-w-2xl mx-auto px-4"
            >
              Don Frayo Real Estate connects you with premium properties across Ibadan.
              From luxury villas to modern apartments, your dream home awaits.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center px-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('properties')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg shadow-amber-500/30"
              >
                View Properties
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowContactModal(true)}
                className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg"
              >
                Contact Us
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
            >
              {[
                { value: '500+', label: 'Properties Sold' },
                { value: '10+', label: 'Years Experience' },
                { value: '98%', label: 'Happy Clients' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs sm:text-sm text-slate-300 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content - Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={slideInLeft}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/about-office.jpg"
                  alt="Don Frayo Office"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              </div>
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-amber-500 text-white p-6 rounded-xl shadow-xl"
              >
                <div className="text-3xl font-bold">10+</div>
                <div className="text-sm">Years of Excellence</div>
              </motion.div>
            </motion.div>

            {/* Right Content - Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={slideInRight}
            >
              <motion.span
                variants={fadeInUp}
                className="text-amber-600 font-semibold text-sm uppercase tracking-wider"
              >
                About Us
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
              >
                Your Trusted Partner in Ibadan Real Estate
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-slate-600 mb-6 text-sm sm:text-base"
              >
                Founded in 2014, Don Frayo Real Estate has grown to become one of Ibadan's most trusted 
                real estate companies. Our commitment to excellence, transparency, and client satisfaction 
                has earned us a reputation as the go-to agency for property buyers, sellers, and investors.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-slate-600 mb-8 text-sm sm:text-base"
              >
                Our team of experienced professionals understands the local market intimately and is 
                dedicated to helping you achieve your real estate goals, whether you're looking for 
                your dream home or seeking profitable investment opportunities.
              </motion.p>

              {/* Mission & Vision */}
              <motion.div
                variants={staggerContainer}
                className="grid sm:grid-cols-2 gap-6"
              >
                <motion.div
                  variants={fadeInUp}
                  className="bg-slate-50 p-5 rounded-xl"
                >
                  <div className="text-amber-500 text-2xl mb-2">🎯</div>
                  <h4 className="font-bold text-slate-900 mb-2">Our Mission</h4>
                  <p className="text-sm text-slate-600">To provide exceptional real estate services that exceed client expectations through integrity and expertise.</p>
                </motion.div>
                <motion.div
                  variants={fadeInUp}
                  className="bg-slate-50 p-5 rounded-xl"
                >
                  <div className="text-amber-500 text-2xl mb-2">👁️</div>
                  <h4 className="font-bold text-slate-900 mb-2">Our Vision</h4>
                  <p className="text-sm text-slate-600">To be the leading real estate company in Nigeria, known for innovation and customer satisfaction.</p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="py-16 md:py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12 md:mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="text-amber-600 font-semibold text-sm uppercase tracking-wider"
            >
              Featured Listings
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
            >
              Premium Properties in Ibadan
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base"
            >
              Explore our handpicked selection of the finest properties available in Ibadan's most sought-after neighborhoods.
            </motion.p>
          </motion.div>

          {/* Properties Grid - Show first 4 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {properties.slice(0, 4).map((property, index) => (
              <motion.div
                key={property.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedProperty(property)}
              >
                {/* Property Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    For Sale
                  </div>
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors" />
                </div>

                {/* Property Details */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">{property.title}</h3>
                  <p className="text-slate-500 text-sm mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.location}
                  </p>

                  {/* Property Features */}
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      {property.beds} Beds
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      {property.baths} Baths
                    </span>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-lg font-bold text-amber-600">{property.price}</span>
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors flex items-center"
                    >
                      View Details
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10 md:mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAllProperties(true)}
              className="inline-flex items-center bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-lg"
            >
              View All Properties
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Services / Why Choose Us Section */}
      <section id="services" className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeInUp}
                className="text-amber-600 font-semibold text-sm uppercase tracking-wider"
              >
                Why Choose Us
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
              >
                Your Trusted Real Estate Partner in Ibadan
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-slate-600 mb-8 text-sm sm:text-base"
              >
                At Don Frayo Real Estate, we pride ourselves on delivering exceptional service
                and results. Our team of experienced professionals is dedicated to helping you
                find the perfect property, 24 hours a day, 7 days a week.
              </motion.p>

              {/* Features List */}
              <motion.div
                variants={staggerContainer}
                className="space-y-4"
              >
                {[
                  { icon: '⏰', title: '24/7 Availability', desc: 'Round-the-clock support for all your real estate needs' },
                  { icon: '🤝', title: 'Trusted Service', desc: 'Years of experience serving the Ibadan community' },
                  { icon: '💰', title: 'Best Deals', desc: 'Competitive prices and transparent transactions' },
                  { icon: '📍', title: 'Local Expertise', desc: 'Deep knowledge of Ibadan\'s neighborhoods and markets' }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ x: 10 }}
                    className="flex items-start cursor-default"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-xl mr-4">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{feature.title}</h4>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Services Cards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 gap-4 md:gap-6"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-slate-50 rounded-xl p-5 md:p-6 hover:bg-amber-50 transition-colors group cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className="text-3xl md:text-4xl mb-3 md:mb-4"
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '500+', label: 'Properties Sold', icon: '🏠' },
              { value: '10+', label: 'Years Experience', icon: '⭐' },
              { value: '98%', label: 'Client Satisfaction', icon: '😊' },
              { value: '50+', label: 'Expert Agents', icon: '👥' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-4xl mb-3"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  className="text-3xl md:text-4xl font-bold text-amber-400 mb-1"
                >
                  {stat.value}
                </motion.div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12 md:mb-16"
          >
            <motion.span
              variants={fadeInUp}
              className="text-amber-600 font-semibold text-sm uppercase tracking-wider"
            >
              Testimonials
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
            >
              What Our Clients Say
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base"
            >
              Don't just take our word for it. Here's what our satisfied clients have to say about working with Don Frayo Real Estate.
            </motion.p>
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6 md:gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all"
              >
                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-600 mb-6 text-sm sm:text-base italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-xl mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span
              variants={fadeInUp}
              className="text-amber-600 font-semibold text-sm uppercase tracking-wider"
            >
              FAQ
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-slate-600 text-sm sm:text-base"
            >
              Find answers to common questions about our services and the property buying process.
            </motion.p>
          </motion.div>

          {/* FAQ Items */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                  <motion.svg
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    className="w-5 h-5 text-amber-500 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-slate-600 text-sm">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeInUp}
                className="text-amber-400 font-semibold text-sm uppercase tracking-wider"
              >
                Get In Touch
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-2 mb-4"
              >
                Ready to Find Your Dream Home?
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-slate-300 mb-8 text-sm sm:text-base"
              >
                Contact us today and let our experienced team help you navigate the Ibadan
                real estate market. We're available 24/7 to assist you.
              </motion.p>

              {/* Contact Details */}
              <motion.div
                variants={staggerContainer}
                className="space-y-6"
              >
                {[
                  {
                    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
                    title: 'Visit Our Office',
                    content: 'First Floor, Favos Building\nOluyole Way, Bodija, Ibadan'
                  },
                  {
                    icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
                    title: 'Call Us',
                    content: '+234 701 501 7571'
                  },
                  {
                    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
                    title: 'Working Hours',
                    content: 'Open 24/7 - Always Available'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ x: 10 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                      <p className="text-slate-300 text-sm whitespace-pre-line">{item.content}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-6 md:p-8"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">Send Us a Message</h3>
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+234 801 234 5678"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your property needs..."
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-lg transition-colors"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-4"
          >
            {/* Logo */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white">Don Frayo</h3>
              <p className="text-sm text-slate-400">Real Estate Company</p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {['Home', 'About', 'Properties', 'Services', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase()); }}
                  whileHover={{ y: -2 }}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-white transition-all"
                  aria-label={social}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    {social === 'facebook' && (
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    )}
                    {social === 'twitter' && (
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    )}
                    {social === 'instagram' && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    )}
                    {social === 'linkedin' && (
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    )}
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-slate-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} Don Frayo Real Estate. All rights reserved.
              </p>
              <p className="text-sm text-slate-500">
                Demo beautifully crafted by <span className="text-amber-500 font-medium">AtlasSync</span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Property Detail Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setSelectedProperty(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header Image */}
              <div className="relative h-64 md:h-80">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-4 py-2 rounded-full font-semibold">
                  {selectedProperty.price}
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{selectedProperty.title}</h2>
                <p className="text-slate-500 flex items-center mb-4">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {selectedProperty.location}
                </p>

                {/* Property Stats */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center bg-slate-100 px-4 py-2 rounded-lg">
                    <svg className="w-5 h-5 text-amber-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="font-semibold">{selectedProperty.beds} Bedrooms</span>
                  </div>
                  <div className="flex items-center bg-slate-100 px-4 py-2 rounded-lg">
                    <svg className="w-5 h-5 text-amber-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span className="font-semibold">{selectedProperty.baths} Bathrooms</span>
                  </div>
                  <div className="flex items-center bg-slate-100 px-4 py-2 rounded-lg">
                    <svg className="w-5 h-5 text-amber-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    <span className="font-semibold">{selectedProperty.sqft} sqft</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-600 mb-6">{selectedProperty.description}</p>

                {/* Features */}
                <h3 className="text-lg font-bold text-slate-900 mb-3">Property Features</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProperty.features.map((feature, index) => (
                    <span key={index} className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Agent Info */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-lg font-bold text-amber-600 mr-4">
                      {selectedProperty.agent.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Listed by</p>
                      <p className="font-semibold text-slate-900">{selectedProperty.agent}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { setSelectedProperty(null); setShowContactModal(true); }}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    Contact Agent
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All Properties Modal */}
      <AnimatePresence>
        {showAllProperties && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setShowAllProperties(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">All Properties</h2>
                  <p className="text-slate-500 text-sm">Browse our complete listing of premium properties</p>
                </div>
                <button
                  onClick={() => setShowAllProperties(false)}
                  className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Properties Grid */}
              <div className="p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <motion.div
                      key={property.id}
                      whileHover={{ y: -5 }}
                      className="bg-slate-50 rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                      onClick={() => { setShowAllProperties(false); setSelectedProperty(property); }}
                    >
                      <div className="relative h-48">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          For Sale
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-slate-900 mb-1">{property.title}</h3>
                        <p className="text-slate-500 text-sm mb-2">{property.location}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-amber-600 font-bold">{property.price}</span>
                          <span className="text-slate-400 text-sm">{property.beds} bed • {property.baths} bath</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-2xl max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Get In Touch</h2>
                  <p className="text-slate-500 text-sm">We'll get back to you within 24 hours</p>
                </div>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Form */}
              <div className="p-6">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-600">Thank you for reaching out. We'll contact you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                      <textarea
                        rows={3}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-lg transition-colors"
                    >
                      Send Message
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
