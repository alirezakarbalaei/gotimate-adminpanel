import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Footer from "./Footer";
import MobileNav from "./MobileNav";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import {useDispatch, useSelector } from "react-redux";
import { setAuth } from "@/redux/features/authSlice";
import Link from 'next/link'

const Layout = ({ children }) => {
  const router = useRouter();
const dispatch = useDispatch()
  const [pages, setPages] = useState(["/dashboard", "/wallet", "/financial"]);
const [token, setToken] = useState()

const authenticated = useSelector(state => state.authToken.token)


  useEffect(() => {
   const accessToken = Cookies.get('access_token')
   setToken(accessToken)
    console.log(accessToken)
  if(authenticated && accessToken){
    // should be dashboard and temporary can be other pages for dev
    router.push('/dashboard')
  }else{
    dispatch(setAuth(false))
    router.push('/login')
  }
  }, [authenticated]);
  
if(authenticated){
  return (
 <main className="relative dashboard-container" >
      <Header />
      <Navbar />
      <section className="dashboard-content container px-[20px] pb-[65px] md:pb-0">
     
        {children}
      <Footer />
      </section>
      <MobileNav />
    </main>
  )
}else{
  
    return children

}
};

export default Layout;
