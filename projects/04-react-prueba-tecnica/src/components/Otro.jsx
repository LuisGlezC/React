import { useCatImage } from "../hooks/useCatImage"

export function Otro () {
  const { imageId } = useCatImage({ fact: 'Hola' })

  return (
    <>
      {imageId && <img src={imageId} alt={`Image from ${imageId}`}/>}
    </>
  )
}