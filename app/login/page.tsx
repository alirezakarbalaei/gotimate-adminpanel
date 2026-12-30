"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { useFormik } from "formik";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { MdOutlineErrorOutline } from "react-icons/md";
import * as Yup from "yup";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const { t } = useTranslation();
  const [showPass, setShowPass] = useState(false);
  const { authFetch } = useAuth();

  const handleShowPass = () => {
    setShowPass(!showPass);
  };
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      twoFA_token: true,
    },
    // validate form
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address.")
        .required("Emaill is required."),
      password: Yup.string().required("Password is required."),
    }),
    // submit form
    onSubmit: (values) => {
      authFetch("", values, "login");
    },
  });

  return (
    <>
      <section className="w-screen flex justify-center items-center h-screen acc_background">
        <div className=" absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial"></div>
        <form
          onSubmit={formik.handleSubmit}
          className=" relative z-[2] flex md:w-1/3 rounded-[20px] overflow-hidden"
        >
          <section className="w-full flex flex-col items-center gap-4 p-4 sm:bg-[#fafafa] ">
            <div className="flex flex-col items-start w-[90%]">
              <h1 className="text-md text-darkgot font-bold">
                {t("loginTitle")}
              </h1>
              <p className="text-[14px] text-dimgot">{t("loginSubtitle")}</p>
            </div>

            <div className="relative w-[90%]">
              <div className="inline-flex items-center justify-center absolute left-0 top-0 h-full w-10 text-gray-400">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 21 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.8">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.83325 4.16667C3.37682 4.16667 2.99992 4.54357 2.99992 5V15C2.99992 15.4564 3.37682 15.8333 3.83325 15.8333H17.1666C17.623 15.8333 17.9999 15.4564 17.9999 15V5C17.9999 4.54357 17.623 4.16667 17.1666 4.16667H3.83325ZM1.33325 5C1.33325 3.6231 2.45635 2.5 3.83325 2.5H17.1666C18.5435 2.5 19.6666 3.6231 19.6666 5V15C19.6666 16.3769 18.5435 17.5 17.1666 17.5H3.83325C2.45635 17.5 1.33325 16.3769 1.33325 15V5Z"
                      fill="#637381"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1.48396 4.52202C1.74789 4.14498 2.2675 4.05329 2.64454 4.31722L10.5 9.81603L18.3554 4.31722C18.7325 4.05329 19.2521 4.14498 19.516 4.52202C19.7799 4.89906 19.6883 5.41867 19.3112 5.6826L10.9779 11.5159C10.6909 11.7168 10.309 11.7168 10.0221 11.5159L1.68877 5.6826C1.31173 5.41867 1.22003 4.89906 1.48396 4.52202Z"
                      fill="#637381"
                    />
                  </g>
                </svg>
              </div>
              <input
                id="email"
                type="email"
                name="email"
                className={`text-[14px] placeholder-gray-500
                    pl-10
                    pr-4
                    rounded-[6px]
                    border border-gray-400
                    w-full
                    h-[40px]
                    py-2
                    focus:outline-none focus:border-blue-400
                    ${
                      formik.touched.email &&
                      formik.errors.email &&
                      "border-red-500"
                    }
                  `}
                placeholder={t("loginEmailPlaceholder")}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {/* right input icon */}
              <div className="inline-flex items-center justify-center absolute right-0 top-0 h-full w-10 text-lg text-gray-400">
                {formik.touched.email && formik.errors.email && (
                  <MdOutlineErrorOutline className="text-red-500" />
                )}
              </div>
              {/* text error place */}
              {formik.touched.email && formik.errors.email && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.email}
                </span>
              )}
            </div>
            <div className="relative w-[90%]">
              {/* left input icon */}
              <div className="inline-flex items-center justify-center absolute left-0 top-0 h-full w-10 text-gray-400">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 21 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g opacity="0.8">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4.66675 9.99992C4.20651 9.99992 3.83341 10.373 3.83341 10.8333V16.6666C3.83341 17.1268 4.20651 17.4999 4.66675 17.4999H16.3334C16.7936 17.4999 17.1667 17.1268 17.1667 16.6666V10.8333C17.1667 10.373 16.7936 9.99992 16.3334 9.99992H4.66675ZM2.16675 10.8333C2.16675 9.45254 3.28604 8.33325 4.66675 8.33325H16.3334C17.7141 8.33325 18.8334 9.45254 18.8334 10.8333V16.6666C18.8334 18.0473 17.7141 19.1666 16.3334 19.1666H4.66675C3.28604 19.1666 2.16675 18.0473 2.16675 16.6666V10.8333Z"
                      fill="#637381"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10.5 2.49992C9.61595 2.49992 8.7681 2.85111 8.14298 3.47623C7.51786 4.10135 7.16667 4.9492 7.16667 5.83325V9.16659C7.16667 9.62682 6.79357 9.99992 6.33333 9.99992C5.8731 9.99992 5.5 9.62682 5.5 9.16659V5.83325C5.5 4.50717 6.02678 3.2354 6.96447 2.29772C7.90215 1.36004 9.17392 0.833252 10.5 0.833252C11.8261 0.833252 13.0979 1.36004 14.0355 2.29772C14.9732 3.2354 15.5 4.50717 15.5 5.83325V9.16659C15.5 9.62682 15.1269 9.99992 14.6667 9.99992C14.2064 9.99992 13.8333 9.62682 13.8333 9.16659V5.83325C13.8333 4.9492 13.4821 4.10135 12.857 3.47623C12.2319 2.85111 11.3841 2.49992 10.5 2.49992Z"
                      fill="#637381"
                    />
                  </g>
                </svg>
              </div>
              <input
                id="password"
                type={showPass ? "text" : "password"}
                name="password"
                className={`
                    text-[14px]
                    placeholder-gray-500
                    pl-10
                    pr-4
                    rounded-[6px]
                    border border-gray-400
                    h-[40px]
                    w-full
                    py-2
                    focus:outline-none focus:border-blue-400
                    ${
                      formik.touched.password &&
                      formik.errors.password &&
                      "border-red-500"
                    }
                  `}
                placeholder={t("loginPassPlaceholder")}
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              {/* right input icon */}
              <div
                onClick={() => handleShowPass()}
                className="inline-flex items-center justify-center absolute right-0 top-0 h-full w-10 text-lg text-gray-400 cursor-pointer"
              >
                {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </div>
              {formik.touched.password && formik.errors.password && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.password}
                </span>
              )}
            </div>

            <div className="flex w-[90%]">
              <button
                type="submit"
                className="w-full flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white  h-[40px] rounded-md mx-auto"
              >
                {t("loginBtn")}
              </button>
            </div>

            <div className="flex text-[14px] gap-5 my-1 text-gotimate">
              <Link href="/signup" className="hover:text-darkgot">
                {t("loginToSignup")}
              </Link>
              |
              <Link href="/recoverypassword" className="hover:text-darkgot">
                {t("loginToRecoverypassword")}
              </Link>
            </div>
          </section>
        </form>
      </section>
    </>
  );
}
