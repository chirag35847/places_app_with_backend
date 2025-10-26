import Places from './Places.jsx';
import { useEffect } from 'react';
import { useState } from 'react';
import Error from './Error.jsx';
import {fetchPlacesFromServer} from '../http.js'

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlcaes, setAvailablePlaced] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();

  useEffect(() => {
    setIsFetching(true);
    async function fetchPlaces() {
      try {
        const places = await fetchPlacesFromServer()
        console.log("API CALLED")
        setAvailablePlaced(places)
      } catch (error) {
        setError({
          message: error.message || 'Something went wrong, try again !!!'
        })
      }

      setIsFetching(false);
    }
    fetchPlaces()
  }, [])

  if (error) {
    return <Error title={'An error occured'} message={error.message} />
  }

  return (
    <Places
      title="Available Places"
      places={availablePlcaes}
      isFetching={isFetching}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
