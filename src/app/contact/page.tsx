import React from 'react'
import ContactOption from '@/components/sections/contact/contactOption'
import ContactForm from '@/components/sections/contact/contactForm'

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact-area innerpage-single-area">
      <div className="container">
        <div className="container-inner">
          <div className="row">
            <div className="col-xl-12 col-lg-12">
              <div className="section-title text-center">
                <span className="sub-title">Connect With Us</span>
                <h2>Let's Architect Your Project</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <ContactOption />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact