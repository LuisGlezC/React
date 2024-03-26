import { useState, useEffect } from "react";

const CAT_PREFIX_IMAGE_URL = 'https://cataas.com/cat/'

export function useCatImage ({ fact }) {
	const [imageId, setImageId] = useState()

	useEffect(() => {
		if (!fact ) return

		const word = fact.split(' ')[0]
		
		fetch(`https://cataas.com/cat/says/${word}?fontSize=50&fontColor=red&json=true`)
			.then(res => res.json())
			.then(response => {
				const { _id } = response
				console.log(response)
				setImageId(_id)
			})
	}, [fact])

	return { imageId: `${CAT_PREFIX_IMAGE_URL}${imageId}` }
}