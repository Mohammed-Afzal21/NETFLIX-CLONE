import React, { useState } from 'react'

const Question = () => {
  const [open, setOpen] = useState(null)

  const questions = [
    {
      question: 'What is Netflix?',
      answer:
        'Netflix is a streaming service that offers a wide variety of movies, TV shows, anime, documentaries, and more.'
    },
    {
      question: 'How much does Netflix cost?',
      answer:
        'Netflix offers different plans with different features and pricing. Choose the plan that works best for you.'
    },
    {
      question: 'Where can I watch?',
      answer:
        'You can watch Netflix on smart TVs, smartphones, tablets, laptops, streaming players, and game consoles.'
    },
    {
      question: 'How do I cancel?',
      answer:
        'You can cancel your Netflix membership at any time. There are no cancellation fees.'
    },
    {
      question: 'What can I watch on Netflix?',
      answer:
        'Netflix has a large collection of movies, TV shows, documentaries, anime, and Netflix Originals.'
    }
  ]

  return (
    <section className='bg-black text-white px-6 md:px-16 lg:px-24 py-12'>
      <h2 className='text-2xl md:text-3xl font-bold mb-6'>
        Frequently Asked Questions
      </h2>

      <div className='flex flex-col gap-2'>
        {questions.map((item, index) => (
          <div key={index}>
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className='w-full bg-[#2d2d2d] hover:bg-[#414141] px-6 py-5 flex justify-between items-center text-left'
            >
              <span className='text-lg md:text-xl'>
                {item.question}
              </span>

              <span className='text-3xl font-light'>
                {open === index ? '×' : '+'}
              </span>
            </button>

            {open === index && (
              <div className='bg-[#2d2d2d] px-6 py-5 mt-[1px]'>
                <p className='text-lg leading-7'>
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Question