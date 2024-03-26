import { useEffect, useState } from "react"
import './App.css'
import { useCatImage } from "./hooks/useCatImage.js"
import { useCatFact } from "./hooks/useCatFact.js"
import { Otro } from "./components/Otro.jsx"

export function App () {
  const { fact, refreshFact } = useCatFact()
  const { imageId } = useCatImage({ fact })

  const handleClick = async () => {
    refreshFact()
  }

  return (
    <main>
      <h1>App</h1>

        <button onClick={handleClick}>Get new fact</button>
        {/* renderizado condicional */}
        {fact && <p>{fact}</p>}
        {imageId && <img src={imageId} alt={`Image from ${imageId}`} />}
        
    </main>
  )
}
