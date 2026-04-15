import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'New Patients', href: '#new-patients' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/logo.png" alt="Telemedicine Wellness LLC" className="w-56 h-auto object-contain" />
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map(link => (
              <motion.a key={link.href} href={link.href}
                whileHover={{ y: -2 }}
                className="text-gray-700 hover:text-blue-700 font-medium text-sm transition-colors duration-200">
                {link.label}
              </motion.a>
            ))}
            <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
              className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md">
              Book Appointment
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-md text-gray-700">
            <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-gray-700 my-1.5 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-700 font-medium py-2 border-b border-gray-50">
                {link.label}
              </a>
            ))}
            <a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
              target="_blank" rel="noopener noreferrer"
              className="bg-blue-700 text-white px-5 py-3 rounded-full text-center font-semibold mt-2">
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
