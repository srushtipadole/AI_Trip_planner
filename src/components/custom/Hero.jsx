import React from 'react'
import { Button } from '../ui/Button'
import {Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="flex flex-col items-center mx-56 gap-9 my-10">
      <h1 className="text-[25px] font-sans text-center">
        <span className=" text-center font-bold">Discover Your Next Adventure with AI:</span> <br />
        Personalized Trip Planning at Your Fingertips
      </h1>
      <p className='text-xl text-gray-500 text-center'>Your personalized trip planner and travel curator, creating custom itineraries tailored toyour interests and budget. </p>
    
    <Link to={'/create-trip'}>
    <Button> Get Started</Button>
    </Link>
    
    </div>
  )
}

export default Hero
