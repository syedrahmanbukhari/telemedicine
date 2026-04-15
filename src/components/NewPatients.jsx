import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const checklist = [
  { icon: '🏥', label: 'Preferred Pharmacy', sub: 'Name, Address & Phone Number' },
  { icon: '📧', label: 'Valid Email Address', sub: 'For appointment confirmations' },
  { icon: '🪪', label: "Front & Back of Driver's License", sub: 'Photo ID required' },
  { icon: '💳', label: 'Front & Back of Health Insurance Card', sub: 'Insurance details' },
]

const firstVisit = ['Full medical history review', 'Medication assessment', 'Chronic condition evaluation', 'Personalized care plan']

export default function NewPatients() {
  const { ref: headRef, isInView: headInView } = useScrollAnimation()
  const { ref: leftRef, isInView: leftInView } = useScrollAnimation()
  const { ref: rightRef, isInView: rightInView } = useScrollAnimation()

  return (
    <section id="new-patients" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <span className="text-blue-700 font-semibold text-sm uppercase tracking-widest">Getting Started</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">New Telemedicine Patients</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Everything you need to know before your first telehealth appointment with us.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Checklist */}
          <motion.div ref={leftRef}
            initial={{ opacity: 0, x: -50 }}
            animate={leftInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">New Patient Checklist</h3>
            </div>
            <p className="text-gray-600 mb-6 text-sm">Please complete before your Telehealth appointment:</p>
            <div className="space-y-4">
              {checklist.map((item, i) => (
                <motion.div key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={leftInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  whileHover={{ scale: 1.02, backgroundColor: '#f0f9ff' }}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 cursor-default">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.sub}</div>
                  </div>
                  <div className="w-6 h-6 border-2 border-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-800 font-medium">📧 Email documents to:</p>
              <a href="mailto:ctchouanang@telemedchecks.com" className="text-blue-700 font-bold hover:underline">
                ctchouanang@telemedchecks.com
              </a>
            </div>
          </motion.div>

          {/* Right side */}
          <motion.div ref={rightRef}
            initial={{ opacity: 0, x: 50 }}
            animate={rightInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6">

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Your First Visit Includes:</h3>
              <ul className="space-y-3">
                {firstVisit.map((item, i) => (
                  <motion.li key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={rightInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="flex items-center gap-3 text-gray-700">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div whileHover={{ scale: 1.01 }}
              className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8 border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">🛡️ Insurance & Payment</h3>
              <p className="text-gray-700 mb-3">We accept most major insurance plans for telehealth services in Nevada.</p>
              <div className="flex items-center gap-2 text-green-700 font-semibold mb-4">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Insurance Accepted
              </div>
              <p className="text-gray-600 text-sm">No insurance? We offer affordable self-pay options for virtual visits.</p>
            </motion.div>

            <div className="bg-blue-700 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-2">Ready to Get Started?</h3>
              <p className="text-blue-200 text-sm mb-5">Schedule your first appointment online or call us directly.</p>
              <div className="space-y-3">
                <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                  className="block bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold px-6 py-3 rounded-full text-center">
                  📅 Schedule Online
                </motion.a>
                <motion.a href="tel:7022729427"
                  whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                  className="block border-2 border-white/50 hover:border-white text-white font-semibold px-6 py-3 rounded-full text-center">
                  📞 Call 702-272-9427
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
