import React from 'react'

const Reasons = () => {
  const reasons = [
    {
      title: 'Enjoy on your TV',
      description:
        'Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
      icon: '📺'
    },
    {
      title: 'Download your shows to watch offline',
      description:
        'Save your favorites easily and always have something to watch.',
      icon: '⬇️'
    },
    {
      title: 'Watch everywhere',
      description:
        'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
      icon: '🔭'
    },
    {
      title: 'Create profiles for kids',
      description:
        'Send kids on adventures with their favorite characters in a space made just for them.',
      icon: '👧'
    }
  ]

  return (
    <div className='bg-black text-white px-6 md:px-16 lg:px-24 py-12'>
      <h2 className='text-2xl md:text-3xl font-bold mb-6'>
        More Reasons to Join
      </h2>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
        {reasons.map((reason, index) => (
          <div
            key={index}
            className='min-h-[280px] rounded-xl p-6 bg-gradient-to-br from-[#1d1a35] to-[#210d18] flex flex-col justify-between'
          >
            <div>
              <h3 className='text-xl font-semibold mb-4'>
                {reason.title}
              </h3>

              <p className='text-gray-400 text-sm leading-6'>
                {reason.description}
              </p>
            </div>

            <div className='text-5xl text-right'>
              {reason.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reasons