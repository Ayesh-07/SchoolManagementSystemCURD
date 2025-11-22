import React from 'react'
import Image from '../assets/image.jpg'
import Card from '../components/Card'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <>
 
    <img src={Image} alt="image" className='w-full' />
    <br />
    <br />
    <h1 className='flex justify-center align-middle text-2xl capitalize'>Our activities</h1>
    <br />
    <Card/>
    <br /><br />
    <br />
    <Footer/>
    </>
  )
}

export default Home
