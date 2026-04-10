import React from 'react'
import { fetchPhotos, fetchVideos } from './api/mediaApi'

const App = () => {

  return (
    <div className="h-screen  text-white  w-full bg-gray-900">
      <button className="bg-green-400 px-4 py-2 m-5" onClick={async () => {
        const data = await fetchPhotos('dog')
        console.log(data.results)
      }}>button(Get Photos)</button>
      <button className="bg-green-400 px-4 py-2 m-5" onClick={async () => {
        const data = await fetchVideos('dog')
        console.log(data.videos)
      }}>button(Get Videos)</button>
      <button className="bg-green-400 px-4 py-2 m-5" onClick={async () => {
        const data = await fetchGIF('dog')
        console.log(data.results)
      }}>button(Get GIF)</button>
    </div>
  )
}

export default App