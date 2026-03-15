import React, { useState } from 'react'
import { useEffect } from 'react';

const App = () => {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setTime(prev => prev + 10)
      }, 10);
    }
    return () => {
      clearInterval(timer);
    }


  }, [isRunning])

  const formatTime = (time) => {
    const hours = String(Math.floor(time / 3600000)).padStart(2, '0');
    const minutes = String(Math.floor(time / 60000) % 60).padStart(2, '0');
    const seconds = String(Math.floor(time / 1000) % 60).padStart(2, '0');
    const centiseconds = String(Math.floor((time % 1000) / 10)).padStart(2, '0')
    return `${hours}:${minutes}:${seconds}:${centiseconds}`;
  }

  return (
    <div className='min-h-screen w-full flex flex-col gap-6 justify-center items-center bg-zinc-900 px-4'>

      <h1 className='text-2xl sm:text-3xl font-bold text-white tracking-wide'>
        Stopwatch
      </h1>

      <div className='bg-zinc-800 shadow-xl border border-zinc-700 
  w-full max-w-md 
  rounded-2xl 
  flex flex-col text-white justify-center items-center gap-6 
  p-6'>

        <div className='text-3xl sm:text-4xl font-mono tracking-widest bg-black px-6 py-3 rounded-lg w-full text-center'>
          {formatTime(time)}
        </div>

        <div className='flex flex-col sm:flex-row gap-3 w-full justify-center'>

          <button
            className='bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md cursor-pointer w-full sm:w-auto'
            onClick={() => !isRunning && setIsRunning(true)}
          >
            Start
          </button>

          <button
            className='bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-md w-full cursor-pointer sm:w-auto'
            onClick={() => setIsRunning(false)}
          >
            Pause
          </button>

          <button
            className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md w-full sm:w-auto cursor-pointer'
            onClick={() => {
              setIsRunning(false)
              setTime(0)
            }}
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  )
}

export default App
