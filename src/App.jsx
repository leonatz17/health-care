
import { useState } from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Footer from "./components/Footer"
import Services from "./pages/Services"

export default function App() {

  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: 'Dr. Arthur V. Ramos, MD',
      title: 'Primary Care & Family Medicine Specialist',
      bio: 'Providing comprehensive medical care, early diagnosis, and personalized wellness plans for your whole family.',
      img: 'https://media.istockphoto.com/id/1453443363/photo/asian-male-doctor-portrait-on-blue-background.jpg?s=612x612&w=0&k=20&c=LxpbOOAfqsJi6CnIJnLCE_C_naol2SFQYt4-_VOBWpk='
    },
    {
      id: 2,
      name: 'Dr. Elena M. Santos, MD, DPPS',
      title: 'Pediatric & Child Health Expert',
      bio: 'Dedicated to nurturing the growth, development, and long-term health of infants, children, and teens.',
      img: 'https://img.magnific.com/premium-photo/portrait-young-woman-doctor-student-intern-white-coat-blue-background_116407-31061.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
      id: 3,
      name: 'Sarah Jane C. Cruz, RPsy, PhD',
      title: 'Mental Health & Wellness Professional',
      bio: 'Offering a safe space and evidence-based therapy to support your emotional and psychological well-being..',
      img: 'https://st3.depositphotos.com/1049680/35826/i/450/depositphotos_358264144-stock-photo-middle-age-curly-hair-doctor.jpg'
    },
    {
      id: 4,
      name: 'Mark Lester T. Diaz, RND',
      title: 'Nutrition & Lifestyle Consultant',
      bio: 'Guiding you toward healthier habits through customized meal plans and sustainable lifestyle counseling',
      img: 'https://img.magnific.com/free-photo/doctors-day-handsome-brunette-cute-guy-medical-gown-with-hands-pocket_140725-162944.jpg?semt=ais_hybrid&w=740&q=80'
    },
  ])

  const [activePages, setActivepagaes] = useState("home")


  return (
    <>
      <Navbar setActivepagaes={setActivepagaes} />
      
      <main>
        {activePages === "home" && <Home doctors={doctors} />}
        {activePages === "about" && <About />}
        {activePages === "contact" && <Contact />}
        {activePages === "services" && <Services />}
      </main>

      <Footer />
    </>
  )
}