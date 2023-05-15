import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { useLocalStorage } from "./useLocalStorage";
import Cookies from 'js-cookie';
import { useDispatch } from "react-redux";
import { setAuth } from "@/redux/features/authSlice";

export const useAuth = (url) => {
  const dispatch = useDispatch()
  const [tempData, setTempData] = useLocalStorage("_WDfvsdv", null);
  const [token, setToken] = useLocalStorage(
    "_vsfhTrsgb",
    null
  );
  const router = useRouter();
  const { t } = useTranslation();
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(null);
  const [recoveryPassSteps, setRecocveryPassSteps] = useState({
    stepOne: true,
    stepTwo: false,
    StepThree: false,
  });

  // created style for toaseter
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener("mouseenter", Swal.stopTimer);
      toast.addEventListener("mouseleave", Swal.resumeTimer);
    },
  });

  const config = {
    headers: {
      "Content-Type": "Application/json",
    },
  };

  const otpSubjects = {
    newUser : "New User Verification",
    emailVerification: "Verification Email",
    passRecovery: "Recovery Password"
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(url);
        setData(res.data);
      } catch (err) {
        setIsError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData(url);
  }, [url]);

  const authFetch = async (url, values, presentPage) => {
    setTempData(null);
    try {
// predefined data for second async request after signup to email otp end point
      setTempData({
        email:values.email,
        subject:otpSubjects.newUser
      })
      // values parameter in below function based of inputs entry from components that this hook is implemented inside
      // can be different and is efficient that declared one time
      const retrivedData = JSON.stringify(values);
      const res = await axios.post(url, retrivedData, config);
      if (presentPage === "signup") {
        Toast.fire({
          icon: "success",
          title: `signed up Successfully!`,
        });
        axios.post("https://dashboard.gotimate.com/api/users/send_email_verification",
            tempData,
            config
          )
          .then((res) => {
            console.log(res)
            router.push("/emailverification");
          }).catch(err => {
            Toast.fire({
              icon: "error",
              title: `${t(`${err.response.data.data.errorCode}`)}`,
            });
          })
      } else {
        Toast.fire({
          icon: "success",
          title: `Login Successfully!`,
        });
        await setToken(res.data.data.content.access_token);
        Cookies.set('access_token',token)
        dispatch(setAuth(true))
        router.push("/dashboard");
      }
      setData(res.data);
    } catch (err) {
      const retrivedData = JSON.stringify(values);
      setIsError(err.message);
      if (err.response.data.data.errorCode === "100007") {
        setTempData(values)
        router.push("/2fa");
        // then we should call loginWith2fa method from 2fa component
      } else if (err.response.data.data.errorCode === "100008") {
      const retrivedData = JSON.stringify(values);
    setTempData({ email: values.email, subject: otpSubjects.emailVerification });
        axios.post(
            "https://dashboard.gotimate.com/api/users/send_email_verification",
            tempData
          )
          .then((res) => {
            router.push("/emailverification");
          });
        setTempData(null);
        router.push("/emailverification");
      }else if(err.response.data.data.errorCode === "100003"){
        router.push("/login")
      }else {
        Toast.fire({
          icon: "error",
          title: `${t(`${err.response.data.data.errorCode}`)}`,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

//   this check email verification only use when we want verify our mail after signup
  const checkEmailVerification = async (e, url, value) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          "Content-Type": "Application/json",
        },
      };
      const res = await axios.post(
        url,
        JSON.stringify({
          token: value,
        }),
        config
      );
      Toast.fire({
        icon: "success",
        title: `Email verified successfully.`,
      });
      router.push("/notification");
    } catch (err) {
      Toast.fire({
        icon: "error",
        title: `${t(`${err.response.data.data.errorCode}`)}`,
      });
    } finally {
      setIsLoading(false)
    }
  };


  const loginWith2fa = async (twofaToken) => {
    try{
   const finalData = {
        ...tempData,
        twoFA_token:twofaToken
      }
      const res = await axios.post('https://dashboard.gotimate.com/api/users/login',JSON.stringify(finalData),config)
      Toast.fire({
        icon: "success",
        title: `Login Successfully!`,
      });
      setTempData(null)
      setToken(res.data.data.content.access_token);
      router.push('/notification')
    }catch(err){
      Toast.fire({
        icon: "error",
        title: `${t(`${err.response.data.data.errorCode}`)}`,
      });
    }finally{
      setIsLoading(false)
    }
  }

  // this function send otp (email verification) now presents in password recovery
  const sendOtp = async (value) => {
    const finalData = {
      email:value.email,
      subject:otpSubjects.passRecovery
    }
    try {
    
      const res = await axios.post(
        "https://dashboard.gotimate.com/api/users/send_email_verification",
        JSON.stringify(finalData),
        config
      );
      Toast.fire({
        icon: "success",
        title: `Code Sent!.`,
      });
      setRecocveryPassSteps({
        stepOne: false,
        stepTwo: true,
        stepThree: false,
      });
    } catch (err) {
      Toast.fire({
        icon: "error",
        title: `${t(`${err.response.data.data.errorCode}`)}`,
      });
    } finally {
      setIsLoading(false);
    }
  };
  // this func resend otp(resend email verification) now present in step two of password recovery
  const resendOtp = async () => {
  };
  // this function is in the last step of password recovery and send the complete data for change password in recovery password
  const recoveryPassword = async (e, values) => {
    e.preventDefault();
    try {
      const retrivedData = JSON.stringify(values);
      const res = await axios.post(
        "https://dashboard.gotimate.com/users/send_email_verification",
        values,
        config
      );
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  }

  const logout = () => {
    Cookies.remove('access_token')
    dispatch(setAuth(false))
    router.push('/login')
  }

  return {
    data,
    isLoading,
    isError,
    authFetch,
    checkEmailVerification,
    recoveryPassword,
    sendOtp,
    resendOtp,
    recoveryPassSteps,
    loginWith2fa,
    logout
  };
};
