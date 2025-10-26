import { BACKEND_URL, PLACES_GET_ROUTE, PLACES_PUT_ROUTE, USER_PLACES_GET } from './configs.js'

export async function fetchPlacesFromServer() {
    const url = `${BACKEND_URL}${PLACES_GET_ROUTE}`
    const response = await fetch(url)
    const responseData = await response.json();
    if (!response.ok) {
        throw new Error("Failed to get the places")
    }

    return responseData.places
}

export async function updateUserPlaces(places) {
    console.log(places)
    const url = `${BACKEND_URL}${PLACES_PUT_ROUTE}`
    const response = await fetch(url, {
        method: 'PUT',
        body: JSON.stringify({places}),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (response.status != 200 || !response.ok){
        throw new Error('Failed to update the places to the backend')
    }

    const resData = await response.json();
    return resData.message;
}

export async function fetchUserPlaces(){
    const url = `${BACKEND_URL}${USER_PLACES_GET}`
    const response = await fetch(url);

    if (response.status != 200 || !response.ok){
        throw new Error('Failed to update the places to the backend')
    }

    const resData = await response.json();
    return resData.places;
}