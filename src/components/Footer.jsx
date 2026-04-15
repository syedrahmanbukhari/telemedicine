import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Footer() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <footer className="bg-gray-900 text-white">
      <motion.div ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <img src="/logo.png" alt="Telemedicine Wellness LLC" className="h-16 w-auto object-contain mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Virtual Primary & Chronic Care for Rural Nevada. Licensed Nurse Practitioner providing accessible, compassionate telehealth services.
            </p>
            <motion.a href="tel:7022729427" whileHover={{ x: 4 }}
              className="flex items-center gap-2 text-teal-400 hover:text-teal-300 text-sm font-medium mt-5 w-fit">
              📞 702-272-9427
            </motion.a>
            <motion.a href="mailto:ctchouanang@telemedchecks.com" whileHover={{ x: 4 }}
              className="flex items-center gap-2 text-teal-400 hover:text-teal-300 text-sm font-medium mt-2 w-fit">
              📧 ctchouanang@telemedchecks.com
            </motion.a>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Chronic Disease Management', 'Virtual Urgent Care', 'Preventive Care', 'Medication Management', 'Lab Testing', 'Mental Health Support'].map(s => (
                <li key={s}>
                  <motion.a href="#services" whileHover={{ x: 4, color: '#2dd4bf' }}
                    className="hover:text-teal-400 transition-colors inline-block">{s}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: 'Book Appointment', href: 'https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087' },
                { label: 'Join Virtual Visit', href: 'https://doxy.me/telemedchecks' },
                { label: 'About Us', href: '#about' },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'New Patients', href: '#new-patients' },
                { label: 'Contact', href: '#contact' },
              ].map(link => (
                <li key={link.label}>
                  <motion.a href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 4, color: '#2dd4bf' }}
                    className="hover:text-teal-400 transition-colors inline-block">{link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="font-bold text-white mb-3">Service Areas</h4>
              <div className="flex flex-wrap gap-2">
                {['Elko', 'Pahrump', 'Mesquite', 'Rural NV'].map(city => (
                  <motion.span key={city} whileHover={{ scale: 1.08 }}
                    className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full cursor-default">
                    📍 {city}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Telemedicine Wellness LLC. All rights reserved.</p>
          <p>Serving Rural Nevada | Secure Online Visits | Evening & Saturday Availability</p>
        </div>
      </motion.div>
    </footer>
  )
}
