import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import AuthContext from '../context/AuthContext';
import Cookies from 'universal-cookie';
import Swal from 'sweetalert2'




const useAuth = () => {
    const {userAuth, setUserAuth} = useContext(AuthContext)
    const router = useRouter()
    const [openPopper, setOpenPopper] = useState(false)
    const [error, setErrpr] = useState(null)
    const [loading, setLoading] = useState(false)
    const cookies = new Cookies()
   const logOut = async() => {
    axios.post('https://violapay.com/api/auth/logout')
    setUserAuth({...userAuth,authenticated:null,authLvl:null,nationalCodeVerify:0})
    setOpenPopper(false)
    router.push('/')
   }

   const authRefetch = async () => {
        try{
            const res = await axios.get('https://violapay.com/api/panel/profile',{
                withCredentials: true,    // IMPORTANT!!!
              })
            // console.log('tru userAuth res: ',userAuth)
             await setUserAuth({
                ...userAuth,
                nationalCodeVerify: res.data.userInformations.nationalcode_verify,
                authenticated: res.data.success,
                authLvl: res.data.userInformations.customers,
                userAddress: res.data.userAddress,
                userBanks: res.data.userBanks,
                userInformation: res.data.userInformations
             })
        }
        catch(err){
         //no error
        }finally{
            setLoading(false)
        }
    
   }


    useEffect(() => {
        (
            async function(){
                try{
                    const res = await axios.get('https://violapay.com/api/panel/profile',{
                        withCredentials: true,    // IMPORTANT!!!
                      })
                    // console.log('tru userAuth res: ',userAuth)
                     setUserAuth({
                        ...userAuth,
                        nationalCodeVerify: res.data.userInformations.nationalcode_verify,
                        authenticated: res.data.success,
                        authLvl: res.data.userInformations.customers,
                        userAddress: res.data.userAddress,
                        userBanks: res.data.userBanks,
                        userInformation: res.data.userInformations
                     })
                }
                catch(err){
            //    console.log("error inside useAuth: ", err)
                }finally{
                    setLoading(false)
                }
            }
        )()

    },[])

    return {openPopper,
         setOpenPopper,
         logOut,
         authRefetch,
             error,
              loading,
            }
}

export default useAuth;