import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {

  const [userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  const loaderRef = useRef(null)

  const getData = async () => {
    try {
      setLoading(true)

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      )

      // append new data instead of replacing
      setUserdata(prev => [...prev, ...response.data])

    } catch (error) {
      console.log(error)
    }

    setLoading(false)
  }

  useEffect(() => {
    getData()
  }, [index])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading) {
          setIndex(prev => prev + 1)
        }
      },
      {
        threshold: 1
      }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()

  }, [loading])

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Image Gallery
        </h1>

        <p className="text-gray-300 text-sm">
          scroll for more pictures
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

        {userdata.map((elem, idx) => (
          <Card key={`${elem.id}-${idx}`} elem={elem}/>
        ))}

      </div>

      {/* Loader */}
      <div
        ref={loaderRef}
        className="flex justify-center py-10"
      >
        {loading && (
          <h3 className="text-gray-500">
            Loading...
          </h3>
        )}
      </div>

    </div>
  )
}

export default App