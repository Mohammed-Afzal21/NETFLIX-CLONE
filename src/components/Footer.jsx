import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-black text-gray-400 px-6 md:px-16 lg:px-24 py-12'>

      <p className='mb-8'>
        Questions? Call <span className='underline'>000-800-919-1694</span>
      </p>

      <div className='grid grid-cols-2 md:grid-cols-4 gap-5 mb-10'>

        <div className='flex flex-col gap-4'>
          <a href='#' className='underline'>FAQ</a>
          <a href='#' className='underline'>Investor Relations</a>
          <a href='#' className='underline'>Privacy</a>
          <a href='#' className='underline'>Speed Test</a>
        </div>

        <div className='flex flex-col gap-4'>
          <a href='#' className='underline'>Help Centre</a>
          <a href='#' className='underline'>Jobs</a>
          <a href='#' className='underline'>Cookie Preferences</a>
          <a href='#' className='underline'>Legal Notices</a>
        </div>

        <div className='flex flex-col gap-4'>
          <a href='#' className='underline'>Account</a>
          <a href='#' className='underline'>Ways to Watch</a>
          <a href='#' className='underline'>Corporate Information</a>
          <a href='#' className='underline'>Only on Netflix</a>
        </div>

        <div className='flex flex-col gap-4'>
          <a href='#' className='underline'>Media Centre</a>
          <a href='#' className='underline'>Terms of Use</a>
          <a href='#' className='underline'>Contact Us</a>
        </div>

      </div>

      <button className='border border-gray-500 px-4 py-2 rounded text-white mb-6'>
        🌐 English
      </button>

      <p className='text-sm mb-2'>
        Netflix India
      </p>

      <p className='text-xs text-gray-500 max-w-xl'>
        This page is a demo Netflix clone created for learning purposes.
      </p>

    </footer>
  )
}

export default Footer