import React from 'react'
import trend1 from '../assets/trend1.webp'
import trend2 from '../assets/trend2.webp'
import trend3 from '../assets/trend3.webp'
import trend4 from '../assets/trend4.webp'

const Trends = () => {

  const movies = [
    {
      id: 1,
      url: trend1,
    },
    {
      id: 2,
      url: trend2,
    },
    {
      id: 3,
      url: trend3,
    },
    {
      id: 4,
      url: trend4,
    },
    {
      id: 5,
      url: trend1,
    },
    {
      id: 6,
      url: trend2,
    },
    {
      id: 7,
      url: trend3,
    },
    {
      id: 8,
      url: trend4,
    },
  ]

  return (
    <div className='pt-10'>

      <div className='font-bold text-2xl'>
        Trending Now
      </div>

      <div className='flex gap-10 overflow-scroll hide-scrollbar py-5 px-5 '>

        {movies.map((movie) => (

          <div
            key={movie.id}
            className='relative min-w-[200px]'
          >

            <img
              src={movie.url}
              alt=''
              className='w-[200px] h-[280px] object-cover rounded-2xl'
            />

            <div
              className='absolute bottom-[-10px] left-[-25px] text-[120px] font-bold leading-none'
              style={{
                WebkitTextStroke: '3px white',
                color: 'black'
              }}
            >
              {movie.id}
            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Trends