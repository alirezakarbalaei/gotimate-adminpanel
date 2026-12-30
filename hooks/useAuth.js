import { useState } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { useLocalStorage } from "./useLocalStorage";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setAuth } from "@/redux/features/authSlice";
import * as mockAuth from "@/lib/mockAuth";

const TEMP_LOGIN_KEY = "_WDfvsdv";

export const useAuth = () => {
  const dispatch = useDispatch();
  const [tempData, setTempData] = useLocalStorage(TEMP_LOGIN_KEY, null);
  const router = useRouter();
  const { t } = useTranslation();
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(null);
  const [recoveryPassSteps, setRecoveryPassSteps] = useState({
    stepOne: true,
    stepTwo: false,
    StepThree: false,
  });

  // created style for toaster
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

  const otpSubjects = {
    newUser: "New User Verification",
    emailVerification: "Verification Email",
    passRecovery: "Recovery Password",
  };

  const getErrorMessage = (err) => {
    const code = err?.code ?? err?.response?.data?.data?.errorCode;
    if (code) {
      const translated = t(String(code));
      if (translated && translated !== String(code)) return translated;
    }
    return err?.message || "Something went wrong. Please try again.";
  };

  const showError = (err) => {
    Toast.fire({
      icon: "error",
      title: getErrorMessage(err),
    });
  };

  const finishLogin = (result) => {
    const token = result.access_token;
    const tokenValue =
      typeof token === "string" ? token : JSON.stringify(token);
    Cookies.set("access_token", tokenValue, { expires: 1 });
    setData(result);
    setTempData(null);
    dispatch(setAuth(true));
    router.push("/dashboard");
  };

  const authFetch = async (_url, values, presentPage) => {
    setIsLoading(true);
    setIsError(null);
    try {
      if (presentPage === "signup") {
        mockAuth.register(values);
        setTempData({
          email: values.email,
          subject: otpSubjects.newUser,
        });
        Toast.fire({
          icon: "success",
          title: `signed up Successfully!`,
        });
        setData({ email: values.email });
        router.push("/emailverification");
      } else {
        const result = mockAuth.login(values);
        Toast.fire({
          icon: "success",
          title: `Login Successfully!`,
        });
        finishLogin(result);
      }
    } catch (err) {
      setIsError(err.message);
      if (err.code === "100007") {
        setTempData(values);
        router.push("/2fa");
      } else if (err.code === "100008") {
        mockAuth.requestOtp(values.email, otpSubjects.emailVerification);
        setTempData({
          email: values.email,
          subject: otpSubjects.emailVerification,
        });
        router.push("/emailverification");
      } else {
        showError(err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // this check email verification only use when we want verify our mail after signup
  const checkEmailVerification = async (e, _url, value) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      mockAuth.verifyEmail(value);
      Toast.fire({
        icon: "success",
        title: `Email verified successfully.`,
      });
      setTempData(null);
      router.push("/login");
    } catch (err) {
      showError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWith2fa = async (twofaToken) => {
    setIsLoading(true);
    try {
      if (!tempData || !tempData.email) {
        Toast.fire({
          icon: "error",
          title: "Please login again.",
        });
        router.push("/login");
        return;
      }
      const finalData = {
        ...tempData,
        twoFA_token: twofaToken,
      };
      const result = mockAuth.login(finalData);
      Toast.fire({
        icon: "success",
        title: `Login Successfully!`,
      });
      finishLogin(result);
    } catch (err) {
      showError(err);
    } finally {
      setIsLoading(false);
    }
  };

  // this function send otp (email verification) now presents in password recovery
  const sendOtp = async (value) => {
    setIsLoading(true);
    try {
      mockAuth.requestOtp(value.email, otpSubjects.passRecovery);
      Toast.fire({
        icon: "success",
        title: `Code Sent!.`,
      });
      setRecoveryPassSteps({
        stepOne: false,
        stepTwo: true,
        StepThree: false,
      });
    } catch (err) {
      showError(err);
    } finally {
      setIsLoading(false);
    }
  };

  // this func resend otp(resend email verification) now present in step two of password recovery
  const resendOtp = async () => {
    try {
      mockAuth.requestOtp(
        mockAuth.getRecoveryEmail(),
        otpSubjects.passRecovery
      );
      Toast.fire({
        icon: "success",
        title: `Code Sent!.`,
      });
    } catch (err) {
      showError(err);
    }
  };

  const verifyRecoveryOtp = (code) => {
    try {
      mockAuth.verifyRecoveryOtp(code);
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  };

  // this function is in the last step of password recovery and send the complete data for change password in recovery password
  const recoveryPassword = async (e, values) => {
    if (e?.preventDefault) e.preventDefault();
    setIsLoading(true);
    try {
      mockAuth.resetPassword(values);
      Toast.fire({
        icon: "success",
        title: `Password changed successfully.`,
      });
      router.push("/login");
      return true;
    } catch (err) {
      showError(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove("access_token");
    setTempData(null);
    dispatch(setAuth(false));
    router.push("/login");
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
    verifyRecoveryOtp,
    recoveryPassSteps,
    loginWith2fa,
    logout,
  };
};
