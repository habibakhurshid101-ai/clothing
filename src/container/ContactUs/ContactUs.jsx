import React from 'react'
import Contactbg from '../../components/Contactbg'
import Contact from '../../components/Contact'
import Features from '../../components/Features'
import Explore from '../../components/Explore'
import ContactIntro from '../../components/ContactIntro'

const ContactUs = () => {
  return (
    <div>
      <Contactbg />
      <ContactIntro />
      <Contact />
      <Features />
      <Explore />
    </div>
  )
}

export default ContactUs
