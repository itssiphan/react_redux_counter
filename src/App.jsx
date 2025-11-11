import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, multiply } from "@/redux/counter/counterSlice"

export default function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Redux Counter
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Built with React Redux Toolkit
        </p>
        
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 mb-8 shadow-lg">
          <div className="text-center">
            <span className="text-white text-sm font-semibold uppercase tracking-wider">
              Current Count
            </span>
            <div className="text-6xl font-bold text-white mt-2">
              {count}
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-wrap sm:flex-row gap-4">
          
          <button
            aria-label="Increment value"
            onClick={() => dispatch(increment())}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            Increment +
          </button>

          <button
            aria-label="Decrement value"
            onClick={() => dispatch(decrement())}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            Decrement -
          </button>

          <button
            aria-label="Multiply value"
            onClick={() => dispatch(multiply())}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            Multiply *
          </button>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
            <div className={`w-3 h-3 rounded-full ${count > 0 ? 'bg-green-500' : count < 0 ? 'bg-red-500' : 'bg-blue-500'}`}></div>
            <span className="text-sm font-medium text-gray-700">
              {count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Zero'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}