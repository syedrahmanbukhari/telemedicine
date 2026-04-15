import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const qualities = [
  { icon: '💬', label: 'Clear Communication' },
  { icon: '📋', label: 'Personalized Care Plans' },
  { icon: '🔬', label: 'Evidence-Based Treatment' },
  { icon: '❤️', label: 'Compassionate Approach' },
]

export default function About() {
  const { ref: imgRef, isInView: imgInView } = useScrollAnimation()
  const { ref: textRef, isInView: textInView } = useScrollAnimation()

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left - Image */}
          <motion.div ref={imgRef}
            initial={{ opacity: 0, x: -60 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-100 to-teal-100 rounded-3xl -z-10"></div>
            <motion.img src="/doctor-banner.jpg" alt="Christelle Tchouanang FNP-BC APRN"
              className="rounded-2xl shadow-2xl w-full object-cover"
              whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }} />

          </motion.div>

          {/* Right - Content */}
          <motion.div ref={textRef}
            initial={{ opacity: 0, x: 60 }}
            animate={textInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}>
            <span className="text-blue-700 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
              Affordable Telemedicine Care Across Rural Nevada
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Telemedicine Wellness LLC is a Nevada-licensed, nurse-practitioner-led telehealth practice focused on delivering accessible primary care, chronic disease management, and preventive healthcare services to adults across rural communities.
            </p>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-6">
              <h4 className="font-bold text-gray-800 mb-3">We specialize in helping patients who face:</h4>
              <ul className="space-y-2">
                {['Long travel distances for care', 'Limited access to providers', 'Delayed or missed follow-ups'].map((item, i) => (
                  <motion.li key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={textInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-3 text-gray-700">
                    <span className="w-6 h-6 bg-blue-700 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Meet Your Provider</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Christelle Tchouanang, FNP-BC, APRN is a licensed Nurse Practitioner dedicated to providing high-quality telemedicine services in Nevada, with a focus on chronic care and preventive health.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {qualities.map((item, i) => (
                <motion.div key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={textInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.04, backgroundColor: '#eff6ff' }}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 cursor-default">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-full shadow-lg">
              Book an Appointment Today →
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
