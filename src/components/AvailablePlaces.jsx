import Places from './Places.jsx';
import Error from './Error.jsx';
import {fetchPlacesFromServer} from '../http.js'
import { useFetch } from '../hooks/useFetch.js';

export default function AvailablePlaces({ onSelectPlace }) {
  const {isLoading, error, responseData} = useFetch(false, [], fetchPlacesFromServer)
  if (error) {
    return <Error title={'An error occured'} message={error.message} />
  }
  return (
    <Places
      title="Available Places"
      places={responseData}
      isFetching={isLoading}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
