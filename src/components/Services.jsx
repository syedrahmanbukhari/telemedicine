import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const services = [
  { icon: '🫀', title: 'Chronic Disease Management', color: 'from-red-50 to-red-100 border-red-200', iconBg: 'bg-red-100',
    items: ['Hypertension & Blood Pressure', 'Diabetes Care', 'High Cholesterol (Hyperlipidemia)', 'Thyroid Disorders', 'Asthma & COPD Management'] },
  { icon: '💻', title: 'Virtual Urgent Care', color: 'from-blue-50 to-blue-100 border-blue-200', iconBg: 'bg-blue-100',
    items: ['Cold & Flu Symptoms', 'Urinary Tract Infections (UTIs)', 'Skin Infections', 'Digestive Issues', 'Headaches'] },
  { icon: '🛡️', title: 'Preventive Care & Wellness', color: 'from-green-50 to-green-100 border-green-200', iconBg: 'bg-green-100',
    items: ['Annual Wellness Exams', 'Preventive Screenings', 'Lab Testing & Interpretation', 'Lifestyle Counseling'] },
  { icon: '💊', title: 'Medication Management', color: 'from-purple-50 to-purple-100 border-purple-200', iconBg: 'bg-purple-100',
    items: ['Prescription Management', 'Dosage Adjustments', 'Side Effect Monitoring', 'Medication Refills'] },
  { icon: '🧪', title: 'Lab Testing & Care Coordination', color: 'from-teal-50 to-teal-100 border-teal-200', iconBg: 'bg-teal-100',
    items: ['Lab Orders (Quest, LabCorp)', 'Results Review & Explanation', 'Specialist Referrals', 'Post-Hospital Follow-Ups'] },
  { icon: '🧠', title: 'Mental Health Telemedicine', color: 'from-indigo-50 to-indigo-100 border-indigo-200', iconBg: 'bg-indigo-100',
    items: ['Anxiety Support', 'Depression Management', 'Insomnia Treatment', 'Medication Management'] },
]

function ServiceCard({ service, index }) {
  const { ref, isInView } = useScrollAnimation()
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
      className={`bg-gradient-to-br ${service.color} border rounded-2xl p-6 cursor-default transition-colors duration-300`}>
      <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }} transition={{ duration: 0.4 }}
        className={`w-14 h-14 ${service.iconBg} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-sm`}>
        {service.icon}
      </motion.div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
      <ul className="space-y-2">
        {service.items.map(item => (
          <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
            <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Services() {
  const { ref: headRef, isInView: headInView } = useScrollAnimation()
  const { ref: bannerRef, isInView: bannerInView } = useScrollAnimation()

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div ref={headRef} initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-blue-700 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Telemedicine Services in Nevada</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive virtual healthcare for adults across rural Nevada — from chronic disease management to preventive care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <motion.div ref={bannerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={bannerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-blue-800 to-teal-700 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Serving Rural Communities Across Nevada</h3>
          <p className="text-blue-100 mb-6">We proudly provide telemedicine services to underserved regions</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Elko', 'Pahrump', 'Mesquite', 'Rural Nevada Communities'].map((city, i) => (
              <motion.span key={city}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={bannerInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ scale: 1.08 }}
                className="bg-white/20 backdrop-blur-sm border border-white/30 px-5 py-2 rounded-full font-semibold text-sm cursor-default">
                📍 {city}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
