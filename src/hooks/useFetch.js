import { useEffect, useState } from "react";

export function useFetch(initialLoadingState, initialResponseData, fetchFn){
    const [isLoading, setIsloading] = useState(initialLoadingState);
    const [error, setError] = useState();
    const [responseData, setResponseData] = useState(initialResponseData);

    useEffect(()=>{
        async function makeApiCallAndSetData() {
            setIsloading(true);
            try{
                const data = await fetchFn();
                setResponseData(data);
            } catch (error) {
                setError({message: error.message || 'Something went wrong'});
            }
            setIsloading(false);
        }

        makeApiCallAndSetData();
    }, [fetchFn])

    return {
        isLoading, 
        error, 
        responseData,
        setResponseData
    }
}