import React from 'react'

const Subscription = () => {
  return (
    <section className='bg-black text-white px-6 md:px-16 lg:px-24 py-12 text-center'>

      <p className='text-base md:text-lg mb-5'>
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className='flex flex-col sm:flex-row gap-3 justify-center max-w-3xl mx-auto'>

        <input
          type='email'
          placeholder='Email address'
          className='flex-1 px-5 py-4 rounded-md bg-white text-black outline-none'
        />

        <button className='bg-red-600 hover:bg-red-700 px-6 py-4 rounded-md font-semibold text-lg whitespace-nowrap'>
          Get Started
          <span className='ml-2'>›</span>
        </button>

      </div>

    </section>
  )
}

export default Subscription