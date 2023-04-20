import Link from "next/link";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { MdOutlineErrorOutline } from "react-icons/md";
import { useAxios } from '@/hooks/useAxios'

const signup = () => {
  const { authFetch } = useAxios()
  const [showPass, setShowPass] = useState(false);
  const handleShowPass = () => {
    setShowPass(!showPass);
  };
  const formik = useFormik({
    initialValues: {
      email: "",
      firstname: "",
      lastname: "",
      password: "",
      confirmpassword: "",
      terms: "",
    },
    //form validation
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address.")
        .required("Emaill is required."),
      firstname: Yup.string()
        .max(20, "less than 20 character")
        .required("firstname is required."),
      lastname: Yup.string()
        .max(20, "less than 20 character")
        .required("lastname is required."),
      password: Yup.string()
        .required("Please Enter your password")
        .min(8, 'Password should be more than 8 chars')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{}|\\;:'",.<>/?~`])[A-Za-z\d!@#$%^&*()_+=[\]{}|\\;:'",.<>/?~`]+$/
        ,'At least one letter (uppercase or lowercase) and one special char'),
      confirmpassword: Yup.string()
        .required()
        .oneOf([Yup.ref("password"), null], "Passwords must match"),
      terms: Yup.array().required("Terms of service must be checked! "),
    }),
    // submit form
    onSubmit: (values) => {
      const data = {
        first_name: values.firstname,
        last_name: values.lastname,
        email: values.email,
        password:values.password
      }
      authFetch('https://gotimate.com/api/users/register', data, 'signup' )
    },
  });

  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <form
        onSubmit={formik.handleSubmit}
        className=" flex w-[80%] md:w-1/3 rounded-[20px] overflow-hidden"
      >
        {/* <section className="w-full hidden md:flex flex-col items-center justify-center bg-[#05697E] p-7">
          <svg
            width="197"
            height="41"
            viewBox="0 0 197 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.2972 7.03359C20.2972 7.90829 19.585 8.60651 18.7181 8.72279C16.9288 8.96279 15.2105 9.60857 13.698 10.6192C11.7446 11.9244 10.2221 13.7796 9.32307 15.95C8.42403 18.1205 8.1888 20.5089 8.64712 22.813C9.10545 25.1172 10.2368 27.2337 11.898 28.8949C13.5592 30.5561 15.6757 31.6874 17.9799 32.1458C20.284 32.6041 22.6724 32.3689 24.8428 31.4698C27.0133 30.5708 28.8685 29.0483 30.1737 27.0949C31.1843 25.5824 31.8301 23.864 32.0701 22.0748C32.1864 21.2079 32.8846 20.4957 33.7593 20.4957H38.5106C39.3853 20.4957 40.101 21.2059 40.0311 22.0778C39.7619 25.4357 38.6392 28.679 36.758 31.4944C34.5826 34.75 31.4907 37.2875 27.8733 38.7859C24.2558 40.2843 20.2752 40.6764 16.435 39.9125C12.5947 39.1486 9.06716 37.2631 6.29847 34.4944C3.52978 31.7257 1.64429 28.1982 0.880406 24.3579C0.116528 20.5176 0.508578 16.5371 2.00698 12.9196C3.50538 9.30216 6.04284 6.21026 9.29847 4.03492C12.1139 2.15369 15.3571 1.031 18.7151 0.761801C19.5869 0.691904 20.2972 1.40757 20.2972 2.28227V7.03359Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M32.1794 8.61382H27.1193C26.246 8.61382 25.5381 7.90587 25.5381 7.03256V2.28878C25.5381 1.41547 26.246 0.70752 27.1193 0.70752H38.5044C39.3777 0.70752 40.0857 1.41547 40.0857 2.28878V13.6739C40.0857 14.5472 39.3777 15.2551 38.5044 15.2551H33.7606C32.8873 15.2551 32.1794 14.5472 32.1794 13.6739V8.61382Z"
              fill="url(#paint0_linear_93_3958)"
            />
            <path
              d="M56.2252 30.6742H53.4087C53.3374 33.0273 54.1574 34.8455 55.8331 36.2003C57.5087 37.555 59.7191 38.1968 62.4286 38.1968C64.9243 38.1968 67.099 37.5907 68.9173 36.3785C70.6998 35.1664 71.6268 33.4907 71.6268 31.316C71.6268 28.4638 69.9868 26.5386 66.7782 25.576C68.3825 25.0769 69.5946 24.15 70.4503 22.8309C71.3059 21.5117 71.7337 20.05 71.7337 18.41C71.7337 16.3422 70.9494 14.417 69.452 12.7057L71.4485 10.3527L69.3807 8.71275L67.4912 10.9945C66.2077 10.1388 64.5677 9.67535 62.4999 9.67535C60.0043 9.67535 57.8296 10.4597 55.9757 11.9927C54.1218 13.5614 53.1948 15.7005 53.1948 18.41C53.1948 21.1196 54.0148 23.2587 55.7261 24.7917C57.4374 26.3604 59.6834 27.1091 62.4999 27.1091C64.2469 27.1091 65.7086 27.5012 66.8851 28.2143C68.0616 28.963 68.6677 29.9969 68.6677 31.3516C68.6677 32.7777 68.0616 33.8473 66.8495 34.5246C65.6373 35.202 64.1756 35.5229 62.4643 35.5229C60.6817 35.5229 59.22 35.0951 58.0078 34.2751C56.7957 33.4907 56.2252 32.2786 56.2252 30.6742ZM56.0826 18.41C56.0826 16.4848 56.7243 15.0231 58.0078 13.9536C59.2913 12.884 60.7887 12.3492 62.4999 12.3492C64.2469 12.3492 65.7442 12.884 66.9921 13.9536C68.2399 15.0231 68.8816 16.5205 68.8816 18.4457C68.8816 20.157 68.2755 21.6187 67.099 22.7952C65.8869 23.9717 64.3895 24.5421 62.5356 24.5421C60.6817 24.5421 59.1487 24.0074 57.9365 22.9378C56.7243 21.8683 56.0826 20.3709 56.0826 18.41Z"
              fill="#FAFAFA"
            />
            <path
              d="M73.4924 18.9448C73.4924 21.6187 74.348 23.7935 76.0593 25.5047C77.7706 27.216 79.981 28.036 82.6192 28.036C85.2575 28.036 87.4679 27.216 89.1792 25.5047C90.8904 23.7935 91.7817 21.6187 91.7817 18.9448C91.7817 16.2353 90.9261 13.9892 89.2148 12.2779C87.5035 10.5666 85.2931 9.711 82.6192 9.711C79.981 9.711 77.7706 10.6023 76.0593 12.3136C74.348 14.0249 73.4924 16.2353 73.4924 18.9448ZM88.8939 18.9448C88.8583 20.7987 88.2522 22.3317 87.0757 23.5082C85.8992 24.7204 84.4018 25.2908 82.6192 25.2908C80.801 25.2908 79.3036 24.7204 78.1628 23.5082C76.9863 22.3317 76.4158 20.7987 76.4158 18.9448C76.4158 17.0196 76.9863 15.4153 78.1628 14.2031C79.3393 12.991 80.8366 12.3849 82.6549 12.3849C84.4375 12.3849 85.8992 13.0266 87.1114 14.2388C88.2879 15.4509 88.8939 17.0196 88.8939 18.9448Z"
              fill="#FAFAFA"
            />
            <path
              d="M99.1221 4.96931L96.1987 5.29018V10.1388H92.6691V12.6344H96.1987V21.9396C96.1987 26.0395 98.0526 28.036 101.76 27.9647C102.83 27.9647 103.971 27.6795 105.183 27.1091L104.327 24.6847C103.472 25.1126 102.652 25.3265 101.867 25.3265C100.013 25.3265 99.0865 24.2213 99.0865 21.9396V12.6344H104.577V10.1388H99.1221V4.96931Z"
              fill="#FAFAFA"
            />
            <path
              d="M106.483 4.71975C106.483 5.53974 106.804 6.11017 107.445 6.43104C108.087 6.78755 108.729 6.78755 109.371 6.46669C110.012 6.14582 110.333 5.57539 110.333 4.7554C110.333 3.97106 110.012 3.40063 109.371 3.04412C108.729 2.72325 108.087 2.72325 107.445 3.04412C106.804 3.36498 106.483 3.93541 106.483 4.71975ZM106.911 10.0319H109.834V27.7151H106.911V10.0319Z"
              fill="#FAFAFA"
            />
            <path
              d="M113.771 10.1032V27.7151H116.694V17.7326C116.694 16.2709 117.122 15.0588 118.013 14.0605C118.869 13.0623 120.046 12.5631 121.472 12.5631C122.898 12.5631 124.039 13.0623 124.894 14.0605C125.75 15.0588 126.213 16.2709 126.213 17.7326V27.7151H129.137V17.7326C129.137 16.2709 129.565 15.0588 130.456 14.0605C131.347 13.0623 132.524 12.5631 133.95 12.5631C135.34 12.5631 136.445 13.0623 137.265 14.0249C138.085 14.9875 138.513 16.1996 138.513 17.6613V27.7151H141.437V17.6613C141.437 15.237 140.759 13.3475 139.44 11.9214C138.121 10.531 136.303 9.81795 134.021 9.81795C132.666 9.81795 131.454 10.1388 130.385 10.7806C129.279 11.4223 128.424 12.3849 127.818 13.6683C127.318 12.3492 126.57 11.3866 125.5 10.7449C124.431 10.1388 123.219 9.81795 121.899 9.81795C120.794 9.81795 119.76 10.0675 118.833 10.531C117.906 11.0301 117.193 11.7432 116.694 12.7057L116.516 10.1388H113.806L113.771 10.1032Z"
              fill="#FAFAFA"
            />
            <path
              d="M159.688 27.7151H162.504V10.1032H159.652L159.616 13.3118C158.974 12.2066 158.083 11.351 156.907 10.7449C155.695 10.1388 154.447 9.81795 153.092 9.81795C150.489 9.81795 148.315 10.6379 146.603 12.2779C144.892 13.9179 144.036 16.1283 144.036 18.9092C144.036 21.7256 144.892 23.9717 146.603 25.6473C148.315 27.323 150.454 28.143 153.056 28.143C154.34 28.143 155.552 27.8578 156.764 27.2517C157.941 26.6456 158.868 25.7543 159.545 24.5778L159.616 27.7865L159.688 27.7151ZM153.235 12.5631C154.375 12.5631 155.409 12.8127 156.336 13.2762C157.228 13.7753 157.905 14.3814 158.404 15.1301C158.868 15.9144 159.224 16.7344 159.438 17.6613C159.652 18.5883 159.652 19.4796 159.438 20.4065C159.224 21.3335 158.868 22.1535 158.404 22.9022C157.905 23.6865 157.228 24.2926 156.301 24.756C155.374 25.2552 154.34 25.4691 153.199 25.4691C151.416 25.4691 149.919 24.8987 148.707 23.6865C147.495 22.51 146.889 20.9413 146.889 19.0161C146.889 17.0909 147.495 15.5579 148.707 14.3814C149.919 13.2049 151.416 12.5988 153.199 12.5988L153.235 12.5631Z"
              fill="#FAFAFA"
            />
            <path
              d="M171.371 4.96931L168.448 5.29018V10.1388H164.918V12.6344H168.448V21.9396C168.448 26.0395 170.302 28.036 174.009 27.9647C175.079 27.9647 176.22 27.6795 177.432 27.1091L176.576 24.6847C175.721 25.1126 174.901 25.3265 174.116 25.3265C172.263 25.3265 171.336 24.2213 171.336 21.9396V12.6344H176.826V10.1388H171.371V4.96931Z"
              fill="#FAFAFA"
            />
            <path
              d="M194.954 24.8987L192.993 23.1161C192.422 23.8291 191.602 24.3639 190.533 24.756C189.463 25.1482 188.429 25.3265 187.395 25.3265C185.684 25.3265 184.222 24.863 183.046 23.9004C181.834 22.9378 181.156 21.6543 181.014 20.05H195.987C196.308 16.6987 195.631 14.1675 193.955 12.3849C192.28 10.6023 190.034 9.711 187.181 9.711C184.508 9.711 182.333 10.5666 180.622 12.2779C178.91 13.9892 178.055 16.1996 178.055 18.8379C178.055 21.6187 178.91 23.8648 180.622 25.5404C182.333 27.216 184.543 28.036 187.324 28.036C188.75 28.036 190.176 27.7865 191.567 27.2517C192.921 26.7169 194.062 25.9326 194.918 24.8987H194.954ZM193.207 17.59H181.014C181.228 15.9501 181.941 14.6666 183.117 13.7396C184.258 12.8127 185.648 12.3492 187.253 12.3492C189 12.3492 190.426 12.8127 191.495 13.7396C192.565 14.6666 193.135 15.9501 193.207 17.6257V17.59Z"
              fill="#FAFAFA"
            />
            <defs>
              <linearGradient
                id="paint0_linear_93_3958"
                x1="30.6157"
                y1="15.2551"
                x2="32.1142"
                y2="5.19529"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#0A5F6B" />
                <stop offset="1" stop-color="#00BFE9" />
              </linearGradient>
            </defs>
          </svg>
          <h1 className="text-3xl font-bold text-white py-2">Welcome Again</h1>
          <p className="text-white opacity-80 leading-8">
            Lorem ipsum dolor sit amet, consectetur or sit Lorem ipsum dolor or
            sit Lorem amet, consectetur sit Lorem ipsum dolor sit amet,
            consectetur or sit .
          </p>
          <button
            type="button"
            className="w-[162px] h-[57px] text-white flex items-center gap-3  hover:text-gray-800 transition-all  font-medium rounded-lg text-md px-4 py-2 text-center mr-3 md:mr-0 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
          >
            Back to home
            <svg
              width="16"
              height="15"
              viewBox="0 0 16 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.125 3.125L10.5 7.5L6.125 11.875"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </section> */}

        <section className="w-full flex flex-col items-center gap-4 p-4 bg-white ">
          <div className="flex flex-col items-start w-[90%]">
            <h1 className="text-md text-darkgot font-bold ">Create An Account</h1>
            <p className="text-dimgot text-sm ">
              Lorem ipsum dolor sit amet, consectetur or sitdfsgvs fuigh  rg erg eghe hgerg h .
            </p>
          </div>


          <div className="flex gap-3 w-[90%]">
            <div className="relative w-auto">
              <div
                className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
              >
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
                id="firstname"
                type="text"
                name="firstname"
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
                  formik.touched.firstname &&
                  formik.errors.firstname &&
                  "border-red-500"
                }
              `}
                placeholder="First name"
                value={formik.values.firstname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {/* right input icon */}
              <div
                className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    right-0
                    top-0
                    h-full
                    w-10
                    text-lg
                    text-gray-400
                    cursor-pointer
                  "
              >
                {formik.touched.firstname && formik.errors.firstname && (
                  <MdOutlineErrorOutline className="text-red-500" />
                )}
              </div>
              {/* text error place */}
              {formik.touched.firstname && formik.errors.firstname && (
                <span className="absolute left-0 bottom-[-17px] text-sm text-red-500">
                  {formik.errors.firstname}
                </span>
              )}
            </div>

            <div className="relative w-auto">
              <div
                className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
              >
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
                id="lastname"
                type="text"
                name="lastname"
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
                  formik.touched.lastname &&
                  formik.errors.lastname &&
                  "border-red-500"
                }
              `}
                placeholder="Last name"
                value={formik.values.lastname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {/* right input icon */}
              <div
                className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    right-0
                    top-0
                    h-full
                    w-10
                    text-lg
                    text-gray-400
                    cursor-pointer
                  "
              >
                {formik.touched.lastname && formik.errors.lastname && (
                  <MdOutlineErrorOutline className="text-red-500" />
                )}
              </div>
              {/* text error place */}
              {formik.touched.lastname && formik.errors.lastname && (
                <span className="absolute left-0 bottom-[-17px] text-sm text-red-500">
                  {formik.errors.lastname}
                </span>
              )}
            </div>
          </div>

          <div className="relative w-[90%]">
            <div
              className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
            >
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
              ${formik.touched.email && formik.errors.email && "border-red-500"}
            `}
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {/* right input icon */}
            <div
              className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    right-0
                    top-0
                    h-full
                    w-10
                    text-lg
                    text-gray-400
                    cursor-pointer
                  "
            >
              {formik.touched.email && formik.errors.email && (
                <MdOutlineErrorOutline className="text-red-500" />
              )}
            </div>
            {/* text error place */}
            {formik.touched.email && formik.errors.email && (
              <span className="absolute left-0 bottom-[-17px] text-sm text-red-500">
                {formik.errors.email}
              </span>
            )}
          </div>
      


          <div className="relative w-[90%]">
            {/* left input icon */}
            <div
              className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
            >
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
                formik.touched.password &&
                formik.errors.password &&
                "border-red-500"
              }
            `}
              placeholder="Enter your password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {/* right input icon */}
            <div
              onClick={() => handleShowPass()}
              className={`
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    right-0
                    top-0
                    h-full
                    w-10
                    text-[14px]
                    text-gray-400
                    cursor-pointer
                    ${formik.touched.password && formik.errors.password && 'text-red-500'}
                  `}
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </div>
               {/* text error place */}
               {formik.touched.password && formik.errors.password && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.password}
                </span>
              )}
          </div>

          
          <div className="relative w-[90%]">
            {/* left input icon */}
            <div
              className="
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    left-0
                    top-0
                    h-full
                    w-10
                    text-gray-400
                  "
            >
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
              id="confirmpassword"
              type={showPass ? "text" : "password"}
              name="confirmpassword"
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
                formik.touched.confirmpassword &&
                formik.errors.confirmpassword &&
                "border-red-500"
              }
            `}
              placeholder="Retype your password"
              value={formik.values.confirmpassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {/* right input icon */}
            <div
              onClick={() => handleShowPass()}
              className={`
                    inline-flex
                    items-center
                    justify-center
                    absolute
                    right-0
                    top-0
                    h-full
                    w-10
                    text-[14px]
                    text-gray-400
                    cursor-pointer
                    ${formik.touched.confirmpassword && formik.errors.confirmpassword && 'text-red-500'}
                  `}
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </div>
               {/* text error place */}
               {formik.touched.confirmpassword && formik.errors.confirmpassword && (
                <span className="absolute z-[10] transition-all bg-white p-1 rounded-md border border-red-500 left-0 top-[40px] text-sm text-red-500">
                  {formik.errors.confirmpassword}
                </span>
              )}
          </div>


          <div className="relative w-[90%]">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="terms"
                value="checked"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`h-[40px] w-5 text-teal-500 border-2 ${formik.touched.terms && formik.errors.terms && 'text-red-500'}  background-gray-500 focus:border-teal-500 focus:ring-teal-500`}
              />
              <p className={`text-sm font-latoBold text-gray-500 ${formik.touched.terms && formik.errors.terms && 'border-red-500'}`}>
                I have read and agree to the all of{" "}
                <Link href='/comingsoon' className="text-gotimate">Terms and Conditions</Link>
              </p>
            </div>
          </div>

          <div className="flex w-[90%]">
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-1 bg-gotimate transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto"
            >
              Sign up
           
            </button>
          </div>

          <div className="flex text-[14px] text-darkgot gap-2">
            Already signed up?
            <Link className=" text-gotimate hover:text-darkgot " href="/">
              Login now
            </Link>
          </div>
        </section>
      </form>
    </section>
  );
};

export default signup;
