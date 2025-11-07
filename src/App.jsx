import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Service from './components/Service/Service'
import Success from './components/Success/Success'
import Work from './components/Work/Work'
import WhyChoos from './components/WhyChoos/WhyChoos'
import Reviews from './components/Reviews/Reviews'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Success></Success>
      <Service></Service>
      <Work></Work>
      <WhyChoos></WhyChoos>
      <Reviews></Reviews>
      <Contact></Contact>
      <Footer></Footer>
    </>
  )
}

export default App
