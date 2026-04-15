import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' }
  })
}

const fadeRight = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
}

const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.2, ease: 'easeOut' } }
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700">
      {/* Background blobs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      {/* Medical cross pattern */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="absolute text-white text-6xl font-bold"
            style={{ top: `${(i % 4) * 25 + 5}%`, left: `${Math.floor(i / 4) * 33 + 5}%` }}>+</div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* Left Content */}
          <motion.div className="text-white" initial="hidden" animate="visible">

            <motion.div variants={fadeUp} custom={0}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1.5 text-xs font-medium mb-4">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Now Accepting New Patients
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Telemedicine in{' '}
              <span className="text-teal-300">Rural Nevada</span>
              <br />
              <span className="text-2xl sm:text-3xl font-semibold text-blue-200">Virtual Primary & Chronic Care</span>
            </motion.h1>

            <motion.p variants={fadeUp} custom={2}
              className="text-base text-blue-100 mb-6 leading-relaxed max-w-xl">
              Get convenient, compassionate healthcare from a licensed Nurse Practitioner — without long travel or wait times. Serving Elko, Pahrump, Mesquite & all rural Nevada communities.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-2 mb-6">
              {['Chronic Disease Management', 'Same-Day & Flexible Appointments', 'Secure Online Visits'].map(item => (
                <div key={item} className="flex items-center gap-2 text-xs text-blue-100">
                  <svg className="w-4 h-4 text-teal-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row gap-3">
              <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
                target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
                className="bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold px-6 py-3 rounded-full text-center shadow-xl text-sm">
                📅 Book Your Virtual Appointment
              </motion.a>
              <motion.a href="tel:7022729427"
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
                className="border-2 border-white/50 hover:border-white text-white font-semibold px-6 py-3 rounded-full text-center hover:bg-white/10 text-sm">
                📞 702-272-9427
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} custom={5}
              className="flex items-center gap-5 mt-7 pt-6 border-t border-white/20">
              {[
                { val: '18+', label: 'Adults Served' },
                { val: 'NV', label: 'Licensed' },
                { val: 'Sat', label: '& Evening Avail.' },
                { val: '✓', label: 'Insurance Accepted' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-5">
                  <div className="text-center">
                    <div className="text-xl font-bold text-teal-300">{stat.val}</div>
                    <div className="text-xs text-blue-200">{stat.label}</div>
                  </div>
                  {i < 3 && <div className="w-px h-8 bg-white/20"></div>}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Doctor Image */}
          <motion.div variants={fadeLeft} initial="hidden" animate="visible"
            className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 to-blue-600/30 rounded-3xl blur-2xl scale-110"></div>
              <motion.img src="/pngegg.png"
                alt="Christelle Tchouanang FNP-BC APRN - Telemedicine Wellness LLC"
                className="relative w-full max-w-md object-contain drop-shadow-2xl"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }} />

              {/* Floating card - Secure */}
              <motion.div
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-gray-800 text-sm">Secure Online Visits</div>
                  <div className="text-xs text-gray-500">HIPAA Compliant</div>
                </div>
              </motion.div>

              {/* Floating card - Hours */}
              <motion.div
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="absolute -top-4 -right-14 bg-white rounded-2xl shadow-xl p-4">
                <div className="font-bold text-blue-700 text-sm">Evening &</div>
                <div className="font-bold text-blue-700 text-sm">Saturday Hours</div>
                <div className="text-xs text-gray-500 mt-1">Flexible Scheduling</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
