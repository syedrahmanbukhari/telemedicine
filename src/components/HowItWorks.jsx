import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const steps = [
  { step: '01', icon: '📅', title: 'Book Your Appointment Online', color: 'bg-blue-700',
    desc: 'Schedule your virtual visit through our secure online portal at any time — evenings and Saturdays available.' },
  { step: '02', icon: '💻', title: 'Join Your Virtual Visit', color: 'bg-teal-600',
    desc: 'Connect via phone or video from the comfort of your home. No travel, no waiting rooms.' },
  { step: '03', icon: '📋', title: 'Receive Diagnosis & Treatment Plan', color: 'bg-green-600',
    desc: 'Get a personalized care plan, prescriptions, and lab orders sent directly to your preferred pharmacy.' },
  { step: '04', icon: '🔄', title: 'Follow-Up Care & Monitoring', color: 'bg-indigo-600',
    desc: 'Stay on track with ongoing monitoring, medication adjustments, and continuous support.' },
]

function StepCard({ step, index }) {
  const { ref, isInView } = useScrollAnimation()
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
      whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.25)' }}
      className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white cursor-default">
      <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.5 }}
        className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>
        {step.icon}
      </motion.div>
      <div className="text-teal-300 font-bold text-xs mb-2">STEP {step.step}</div>
      <h3 className="font-bold text-lg mb-3">{step.title}</h3>
      <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
    </motion.div>
  )
}

export default function HowItWorks() {
  const { ref: headRef, isInView: headInView } = useScrollAnimation()
  const { ref: ctaRef, isInView: ctaInView } = useScrollAnimation()

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <span className="text-teal-300 font-semibold text-sm uppercase tracking-widest">Simple Process</span>
          <h2 className="text-4xl font-bold text-white mt-2 mb-4">How Telemedicine Works</h2>
          <p className="text-blue-200 max-w-2xl mx-auto text-lg">
            Getting quality healthcare has never been easier. Four simple steps to your virtual visit.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <StepCard key={step.step} step={step} index={index} />
          ))}
        </div>

        <motion.div ref={ctaRef}
          initial={{ opacity: 0, y: 30 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mt-14">
          <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}
            className="inline-block bg-teal-400 hover:bg-teal-300 text-blue-900 font-bold px-10 py-4 rounded-full text-lg shadow-xl">
            Start Your Virtual Visit Today →
          </motion.a>
          <p className="text-blue-300 text-sm mt-4">
            Or join directly at{' '}
            <a href="https://doxy.me/telemedchecks" target="_blank" rel="noopener noreferrer"
              className="text-teal-300 underline hover:text-white transition-colors">doxy.me/telemedchecks</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
