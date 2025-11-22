import React from 'react'
import Image1 from '../assets/1.jpeg'
import Image2 from '../assets/2.jpeg'
import Image3 from '../assets/3.jpeg'
const Card = () => {
  return (
    <>
      <div className="conatiner grid grid-cols-3 px-3  mx-5 gap-4">
        <div className='shadow-sm rounded shadow-black p-4'>
            <img src={Image1} alt="IMAGE" className="w-full h-48 object-cover rounded" />
            <h2 className='py-5 font-bold'>Activity 01</h2>
            <h1>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis ipsum distinctio exercitationem nam cupiditate corporis, ea officiis, quisquam unde sint rerum rem beatae explicabo ab amet eos odio ad nemo.</h1>
        </div>
        <div  className='shadow-sm rounded shadow-black p-4'>
            <img src={Image2} alt="Image" className="w-full h-48 object-cover rounded" />
            <h2 className='py-5 font-bold'>Activity 02</h2>
            <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus accusamus culpa recusandae ab doloremque illo saepe possimus architecto, et, deleniti aliquid voluptates aperiam repellat dicta accusantium. Error vero beatae similique?</h1>
        </div>
        <div  className='shadow-sm rounded shadow-black p-4'>
            <img src={Image3} alt="image" className="w-full h-48 object-cover rounded" />
            <h2 className='py-5 font-bold'>Activity 03</h2>
            <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed harum autem atque, aperiam placeat beatae soluta tenetur ullam corporis, at incidunt aliquam magnam quo. Blanditiis alias beatae in quae quis!</h1>
        </div>
      </div>
    </>
  )
}

export default Card
