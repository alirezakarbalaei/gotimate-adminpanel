import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { useLocalStorage } from "./useLocalStorage";
import Cookies from "js-cookie";
import { useAppDispatch } from "@/redux/hooks";
import { setAuth } from "@/redux/features/authSlice";
import * as mockAuth from "@/lib/mockAuth";
import type { AuthResult, LoginValues, RegisterValues } from "@/lib/types";

const TEMP_LOGIN_KEY = "_WDfvsdv";

interface TempLoginData {
  email?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  subject?: string;
  [key: string]: unknown;
}

type AuthFormValues = {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  twoFA_token?: boolean | string;
};

const getErrorCode = (err: unknown): string | undefined => {
  if (!err || typeof err !== "object") return undefined;
  const candidate = err as {
    code?: unknown;
    response?: { data?: { data?: { errorCode?: unknown } } };
  };
  const code = candidate.code ?? candidate.response?.data?.data?.errorCode;
  return code === undefined || code === null ? undefined : String(code);
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const [tempData, setTempData] = useLocalStorage<TempLoginData | null>(
    TEMP_LOGIN_KEY,
    null
  );
  const router = useRouter();
  const { t } = useTranslation();
  const [data, setData] = useState<AuthResult | RegisterValues>();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<string | null>(null);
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

  const getErrorMessage = (err: unknown) => {
    const code = getErrorCode(err);
    if (code) {
      const translated = t(code);
      if (translated && translated !== code) return translated;
    }
    if (err instanceof Error && err.message) return err.message;
    return "Something went wrong. Please try again.";
  };

  const showError = (err: unknown) => {
    Toast.fire({
      icon: "error",
      title: getErrorMessage(err),
    });
  };

  const finishLogin = (result: AuthResult) => {
    const token = result.access_token;
    const tokenValue =
      typeof token === "string" ? token : JSON.stringify(token);
    Cookies.set("access_token", tokenValue, { expires: 1 });
    setData(result);
    setTempData(null);
    dispatch(setAuth(true));
    router.push("/dashboard");
  };

  const authFetch = async (
    _url: string,
    values: AuthFormValues,
    presentPage?: "login" | "signup"
  ) => {
    setIsLoading(true);
    setIsError(null);
    try {
      if (presentPage === "signup") {
        mockAuth.register({
          email: values.email,
          password: values.password,
          first_name: values.first_name,
          last_name: values.last_name,
        });
        setTempData({
          email: values.email,
          subject: otpSubjects.newUser,
        });
        Toast.fire({
          icon: "success",
          title: `signed up Successfully!`,
        });
        setData({ email: values.email, password: values.password });
        router.push("/emailverification");
      } else {
        const loginValues: LoginValues = {
          email: values.email,
          password: values.password,
          twoFA_token: values.twoFA_token,
        };
        const result = mockAuth.login(loginValues);
        Toast.fire({
          icon: "success",
          title: `Login Successfully!`,
        });
        finishLogin(result);
      }
    } catch (err) {
      setIsError(err instanceof Error ? err.message : "Unknown error");
      const code = getErrorCode(err);
      if (code === "100007") {
        setTempData(values);
        router.push("/2fa");
      } else if (code === "100008") {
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
  const checkEmailVerification = async (
    e: FormEvent<HTMLFormElement>,
    _url: string,
    value: string
  ) => {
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

  const loginWith2fa = async (twofaToken: string) => {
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
        email: tempData.email,
        password: tempData.password,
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
  const sendOtp = async (value: { email: string }) => {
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

  const verifyRecoveryOtp = (code: string) => {
    try {
      mockAuth.verifyRecoveryOtp(code);
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  };

  // this function is in the last step of password recovery and send the complete data for change password in recovery password
  const recoveryPassword = async (
    e: { preventDefault?: () => void } | null,
    values: { password: string }
  ) => {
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
