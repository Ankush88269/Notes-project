import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    if (!title || !details) return

    const copytask = [...task]
    copytask.push({ title, details })
    setTask(copytask)

    setDetails('')
    setTitle('')
  }

  const deletenote = (idx) => {
    const copytask = [...task]
    copytask.splice(idx, 1)
    setTask(copytask)
  }

  return (
    <div className='min-h-screen flex flex-col lg:flex-row bg-black text-white'>

      {/* Form Section */}
      <form
        onSubmit={submitHandler}
        className='w-full lg:w-1/2 p-5 sm:p-8 md:p-10 flex flex-col gap-4'
      >
        <h1 className='text-3xl font-bold'>Add Notes</h1>

        {/* Heading Input */}
        <input
          className='border-2 border-gray-500 bg-transparent w-full rounded-lg p-3 outline-none focus:border-white'
          type='text'
          placeholder='Enter notes heading'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Details Textarea */}
        <textarea
          className='border-2 border-gray-500 bg-transparent w-full rounded-lg h-40 p-3 outline-none resize-none focus:border-white'
          placeholder='Enter Details'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        {/* Button */}
        <button className='bg-white text-black font-semibold rounded-lg py-3 active:scale-95 transition'>
          Add Notes
        </button>
      </form>

      {/* Notes Section */}
      <div className='w-full lg:w-1/2 border-t-2 lg:border-t-0 lg:border-l-2 border-gray-700 p-5 sm:p-8 md:p-10'>
        <h1 className='text-3xl font-bold mb-5'>Your Notes</h1>

        {task.length === 0 ? (
          <p className='text-gray-400'>No notes added yet.</p>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 overflow-y-auto max-h-[70vh] pr-2'>
            {task.map((elem, idx) => {
              return (
                <div
                  key={idx}
                  className="flex flex-col justify-between min-h-[250px] rounded-2xl p-5 bg-cover bg-center shadow-lg bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAZiRIBKbZmja-YbH5swhNMf-WcFTpOS4zSQ&s')]"
                >
                  <div>
                    <h3 className='text-black font-bold text-2xl break-words'>
                      {elem.title}
                    </h3>

                    <p className='mt-3 text-gray-700 break-words'>
                      {elem.details}
                    </p>
                  </div>

                  <button
                    onClick={() => deletenote(idx)}
                    className='w-full mt-5 bg-red-500 hover:bg-red-600 transition rounded-xl py-2 text-white font-medium active:scale-95'
                  >
                    Delete
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
