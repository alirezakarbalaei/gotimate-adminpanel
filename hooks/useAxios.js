import { useState, useEffect } from "react";
import axios from "axios";
import errorCodes from "../errorCodes";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { useLocalStorage } from "./useLocalStorage";

export const useAxios = (url) => {
  const [tempData, setTempData] = useLocalStorage("_WDfvsdvQhgSXCvdfs", null);
  const [token, setToken] = useLocalStorage(
    "_vsfhTrsgbUpAdwetgsdgvSDTRETASFasg",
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
    setTempData({ email: values.email, subject: "Verification Email" });
    try {
      const config = {
        headers: {
          "Content-Type": "Application/json",
        },
      };
      const retrivedData = JSON.stringify(values);
      const res = await axios.post(url, retrivedData, config);
      if (presentPage === "signup") {
        Toast.fire({
          icon: "success",
          title: `signed up Successfully!`,
        });
        console.log("local storage obj before call checkEmail: ", tempData);
        axios
          .post(
            "https://gotimate.com/api/users/send_email_verification",
            tempData,
            config
          )
          .then((res) => {
            console.log("res of email otp: ", res);
            router.push("/emailverification");
          });
      } else {
        Toast.fire({
          icon: "success",
          title: `Login Successfully!`,
        });
        console.log("access token is: ", res.data.data.content.access_token);
        setToken(res.data.data.content.access_token);
        router.push("/notification");
      }
      setData(res.data);
    } catch (err) {
      console.log("why error? ", err);
      setIsError(err.message);
      if (err.response.data.data.errorCode === "100007") {
        router.push("/2fa");
      } else if (err.response.data.data.errorCode === "100008") {
        axios
          .post(
            "https://gotimate.com/api/users/send_email_verification",
            tempData
          )
          .then((res) => {
            console.log("res of email otp: ", res);
            router.push("/emailverification");
          });
        setTempData(null);
        router.push("/emailverification");
      } else {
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
      console.log("values from check mail func: ", typeof value);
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
      console.log("final otp");
    }
  };

  // this function send otp (email verification) now presents in password recovery
  const sendOtp = async (values) => {
    try {
      const config = {
        headers: {
          "Content-Type": "Application/json",
        },
      };
      const retrivedData = JSON.stringify(values);
      const res = await axios.post(
        "https://gotimate.com/api/users/send_email_verification",
        retrivedData,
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
    console.log("im runnin");
  };
  // this function is in the last step of password recovery and send the complete data for change password in recovery password
  const recoveryPassword = async (e, values) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          "Content-Type": "Application/json",
        },
      };
      const retrivedData = JSON.stringify(values);
      const res = await axios.post(
        "https://gotimate.com/users/send_email_verification",
        values,
        config
      );
    } catch (err) {
      console.log("this is error from password recovery: ", err);
    } finally {
      setIsLoading(false);
    }
  };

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
  };
};
