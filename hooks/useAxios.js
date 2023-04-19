import { useState, useEffect } from 'react'
import axios from 'axios'

export const useAxios = (url) => {

    const [data, setData] = useState()
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(null)
    const [accessToken, setAccessToken] = useState(null)
    const [refreshToken, setRefreshToken] = useState(null)


    useEffect(() => {
        const fetchData = async () => {
           try{
            const res = await axios.get(url)
            setData(res.data)
           }catch(err){
            setIsError(err.message)
           }finally{
            setIsLoading(false)
           }
        }
        fetchData(url)
    },[url])

    const postData = async (url, values) => {
        try{
            const retrivedData = JSON.stringify(values)
            const config = {
                headers: {
                    'Content-Type' : 'Application/json'
                }
            }
            // console.log('values from hook: ',retrivedData )
            const res = await axios.post(url, retrivedData,config)
            setData(res.data)
        }catch(err){
            console.log(err)
            setIsError(err.message)
        }finally{
            setIsLoading(false)
        }
    }

    return {data, isLoading, isError, postData}

}