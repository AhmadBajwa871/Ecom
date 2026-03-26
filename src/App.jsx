import AOS from 'aos';
import "aos/dist/aos.css";
import { useEffect, useState } from 'react';
import Banner from './components/Banner/Banner';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Products from './components/Products/Products';
import TopProducts from './components/TopProducts/TopProducts';
import Subscrib from './components/Subscribe/Subscrib';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';

function App() {

  const [orderPopup , setOrderPopup] = useState
  (false)

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    })
    AOS.refresh();
  })
  return (
    <>
      <div className='bg-white dark:bg-gray-900 dark:text-white duration-200'> 
        <Navbar handleOrderPopup={handleOrderPopup}></Navbar>
        <Hero handleOrderPopup={handleOrderPopup}/>
        <Products></Products>
        <TopProducts handleOrderPopup={handleOrderPopup}></TopProducts>
        <Banner></Banner>
        <Subscrib></Subscrib>
        <Testimonials></Testimonials>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
