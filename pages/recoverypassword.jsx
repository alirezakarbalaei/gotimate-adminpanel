import { useState, useEffect } from "react";
import OtpInput from "react-otp-input";
import { TiTick } from "react-icons/ti";
import { useAxios } from "@/hooks/useAxios";
import { useFormik } from "formik";
import * as Yup from "yup";



const VerifyEmail = ({currentStep, setCurrentStep, ...props}) => {
  const {sendOtp,resendOtp,recoveryPassSteps} = useAxios()
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const { initialMinute = 0, initialSeconds = 60 } = props;
  const [minutes, setMinutes] = useState(initialMinute);
  const [seconds, setSeconds] = useState(initialSeconds);
  const [showSend, setShowSend] = useState(false)
  const emailFormik = useFormik({
    initialValues: {
      email: "",
      subject: "Recovery Password"
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email adress!")
        .required("Email is required!"),
    }),
    onSubmit: (values) => {
      console.log(values);
    },
  });

  function handleOtpChange(value) {
    setOtp(value);
    if(value.length === 6){
      console.log('dada: ',value)
      setShowSend(true)
    }
  }

  useEffect(() => {
    let myInterval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(myInterval);
        } else {
          setMinutes(minutes - 1);
          setSeconds(59);
        }
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  });
  return (
    <>
   
      
      { recoveryPassSteps.stepOne && (
        <form
          onSubmit={emailFormik.handleSubmit}
        >
          <div className="relative w-[100%] mx-auto py-4">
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
                width="21"
                height="20"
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
              value={emailFormik.values.email}
              className="
      text-sm
      placeholder-gray-500
      pl-10
      pr-4
      rounded-md
      border border-gray-400
      w-full
      h-[40px]
      py-2
      focus:outline-none focus:border-blue-400
    "
              onChange={emailFormik.handleChange}
              onBlur={emailFormik.handleBlur}
              placeholder="Enter Your Email"
            />
          </div>
          <p className="text-gray-500 text-[14px]  break-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et .
          </p>
          <button
            className="w-full stroke-white flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto my-3 "
            onClick={() => {
              sendOtp(emailFormik.values)
            }}
          >
            Next
            <svg
              width="16"
              height="15"
              viewBox="0 0 16 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.125 3.125L10.5 7.5L6.125 11.875"
                stroke="inherit"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </form>
      )}
         {recoveryPassSteps.stepTwo && (
        <div className="flex flex-col items-center justify-center gap-3">
           <OtpInput
          numInputs={6}
          value={otp}
          onChange={handleOtpChange}
          inputStyle={{
              border:'none',
                border:'1px solid #747474',
                borderRadius:"7px",
                width: "30px",
                height: "40px",
                margin: "auto 3px",
                fontWeight:500,
                fontSize:'20px',
                background:'#fff',
                color:'#333',
                placeholderTextColor:'#666 !important',
                outline:'none'
            }}
            shouldAutoFocus={true}
          renderInput={(props) => <input {...props} />}
           />
          <p className="text-sm text-gray-500 text-center ">
            Verification code sent to your email morteza****@hotma.com
          </p>
          {
            showSend ?
            <button
            onClick={() => setCurrentStep(currentStep + 1)}
            className="w-full stroke-white flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto my-3 "
          >
            Send
          </button>

            :
          
          (seconds === 0 ? 
          
            <button
              onClick={resendOtp}
              className="w-full stroke-white flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto my-3 "
            >
              Resend code
            </button>
          
          :
          
            <button
              className="w-full stroke-white flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto my-3"
            >
              {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
            </button>)
            }
           
          
        </div>
      ) }
    </>
  );
};

const recoverypassword = () => {
  const steps = ["Verify Email", "Recovery Password"];
  const [currentStep, setCurrentStep] = useState(1);
  const [complete, setComplete] = useState(false);




  const newpassFormik = useFormik({
    initialValues: {
      password: "",
      confirmpassword: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .required("Please Enter your password")
        .min(8, "Password should be more than 8 chars")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{}|\\;:'",.<>/?~`])[A-Za-z\d!@#$%^&*()_+=[\]{}|\\;:'",.<>/?~`]+$/,
          "At least one letter (uppercase or lowercase) and one special char"
        ),
      confirmpassword: Yup.string()
        .required()
        .oneOf([Yup.ref("password"), null], "Passwords must match"),
    }),
  });

  


 

  const PassOtp = () => {
    return (
      <>
        <div className="relative w-[100%] mx-auto py-4">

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
              width="21"
              height="20"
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
            className="
        text-sm
        placeholder-gray-500
        pl-10
        pr-4
        rounded-md
        border border-gray-400
        w-full
        h-[40px]
        py-2
        focus:outline-none focus:border-blue-400
      "
            placeholder="Enter Your Email"
          />
        </div>
        <div className="relative w-[100%] mx-auto py-4">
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
              width="21"
              height="20"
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
            className="
        text-sm
        placeholder-gray-500
        pl-10
        pr-4
        rounded-md
        border border-gray-400
        w-full
        h-[40px]
        py-2
        focus:outline-none focus:border-blue-400
      "
            placeholder="Enter Your Email"
          />
        </div>
      </>
    );
  };



  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <div className=' absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial' ></div>

      <div className="relative z-[2] flex flex-col gap-4 bg-white py-5 rounded-[20px] p-4 max-w-[400px]">
        <h1 className="text-md text-darkgot font-bold ">Recovery Password</h1>
        <p className="text-dimgot text-sm">
          you should complete security authentication fdghi f hgfd ghfd g
          rfgiodfg df hgio fdhsg oif oug
        </p>
        <section className="flex justify-between py-3 ">
          {steps?.map((step, i) => (
            <div
              key={i}
              className={`step-item ${currentStep === i + 1 && "active"} ${
                (i + 1 < currentStep || complete) && "complete"
              }`}
            >
              <div className="step">
                {i + 1 < currentStep || complete ? <TiTick size={24} /> : i + 1}
              </div>
              <p className="text-dimgot text-sm">{step}</p>
            </div>
          ))}
        </section>
        {currentStep === 1 && <VerifyEmail currentStep={currentStep} setCurrentStep={setCurrentStep} />}
        {currentStep === 2 && <PassOtp />}
      </div>
    </section>
  );
};

export default recoverypassword;
