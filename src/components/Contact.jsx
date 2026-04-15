import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const cards = [
  { icon: '📞', title: 'Call Us', sub: 'Speak directly with our team', color: 'from-blue-700 to-blue-900',
    link: 'tel:7022729427', label: '702-272-9427' },
  { icon: '📧', title: 'Email Us', sub: 'Send documents & inquiries', color: 'from-teal-600 to-teal-800',
    link: 'mailto:ctchouanang@telemedchecks.com', label: 'ctchouanang@telemedchecks.com' },
  { icon: '🌐', title: 'Virtual Visit', sub: 'Join your appointment online', color: 'from-green-600 to-green-800',
    link: 'https://doxy.me/telemedchecks', label: 'doxy.me/telemedchecks', external: true },
]

export default function Contact() {
  const { ref: headRef, isInView: headInView } = useScrollAnimation()
  const { ref: ctaRef, isInView: ctaInView } = useScrollAnimation()

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <span className="text-blue-700 font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Schedule a Telemedicine Appointment in Nevada</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Flexible scheduling available, including evenings and Saturdays.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={headInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`bg-gradient-to-br ${card.color} rounded-3xl p-8 text-white flex flex-col items-center text-center shadow-xl cursor-default`}>
              <motion.div whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }} transition={{ duration: 0.4 }}
                className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-4">
                {card.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-white/70 text-sm mb-4">{card.sub}</p>
              <a href={card.link}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="text-sm font-semibold hover:text-yellow-300 transition-colors break-all underline underline-offset-2">
                {card.label}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div ref={ctaRef}
          initial={{ opacity: 0, y: 40 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-100 rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-3">Ready to Book Your Tele-Visit?</h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Complete your patient enrollment online and get started with virtual primary care today.
          </p>
          <motion.a href="https://app2.rxnt.com/phr/#/patient-enrollment/3159317a-02d5-4ef7-ab84-7d408081087"
            target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold px-12 py-5 rounded-full text-xl shadow-xl">
            📅 Book Your Virtual Appointment Today
          </motion.a>
          <p className="text-gray-500 text-sm mt-4">
            Serving Elko · Pahrump · Mesquite · Rural Nevada Communities
          </p>
        </motion.div>
      </div>
    </section>
  )
}
