import React from 'react'

const Client = () => {
  return (
    <section className='flex flex-col items-center justify-center gap-4 mt-10 w-full'>
        <div className='flex flex-col items-center gap-2'>

        <h2 className='text-4xl font-semibold text-heading'>Our Clients</h2>
        <p className='text-base text-para text-center sm:text-left '>We have been working with some Fortune 500+ clients</p>

        </div>
        <img className='w-full px-6  md:px-36' src="./Clients Logos.png" alt="" />


    </section>
  )
}

export default Client