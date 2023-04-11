import { useState } from "react"
import OtpInput from 'react-otp-input';
import {TiTick} from 'react-icons/ti'

const resetpassword = () => {
  const steps = ['Verify Email', 'Reset Password']
  const [currentStep, setCurrentStep] = useState(1)
  const [complete, setComplete] = useState(false)



  const VerifyEmail = () =>  {
    return(
      <>
      <div class="relative w-[100%] mx-auto py-4">
            <div
              class="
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
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M3.83325 4.16667C3.37682 4.16667 2.99992 4.54357 2.99992 5V15C2.99992 15.4564 3.37682 15.8333 3.83325 15.8333H17.1666C17.623 15.8333 17.9999 15.4564 17.9999 15V5C17.9999 4.54357 17.623 4.16667 17.1666 4.16667H3.83325ZM1.33325 5C1.33325 3.6231 2.45635 2.5 3.83325 2.5H17.1666C18.5435 2.5 19.6666 3.6231 19.6666 5V15C19.6666 16.3769 18.5435 17.5 17.1666 17.5H3.83325C2.45635 17.5 1.33325 16.3769 1.33325 15V5Z"
                    fill="#637381"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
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
              class="
                    text-sm
                    placeholder-gray-500
                    pl-10
                    pr-4
                    rounded-md
                    border border-gray-400
                    w-full
                    h-[54px]
                    py-2
                    focus:outline-none focus:border-blue-400
                  "
              placeholder="Enter Your Email"
            />
          </div>
          <p className="text-gray-500 break-normal" >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et .</p>
  </>
    )}

    const PassOtp = () => {
  const [otp, setOtp] = useState('');

      return (
        <div className="flex flex-col items-center justify-center gap-3" >
                <OtpInput
            numInputs={5}
            value={otp}
            onChange={setOtp}
            inputStyle={{
                border:'none',
                  border:'1px solid #747474',
                  borderRadius:"7px",
                  width: "50px",
                  height: "60px",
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
             <p className="text-sm text-gray-500 text-center " >
             Verification code sent to your email morteza****@hotma.com
             </p>
        </div>
      )
    }
  


  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background" >
     <form onSubmit={(e) => {e.preventDefault()}} className="flex flex-col bg-white py-5 rounded-3xl p-4 max-w-[400px] " >
<h1 className="text-3xl py-4">Reset Password</h1>
<p className="text-gray-800" >you should complete security authentication</p>
    <section className="flex justify-between py-4 " >
      {
        steps?.map((step, i) => (
          <div key={i} className={`step-item ${currentStep === i + 1 && 'active'} ${(i + 1 < currentStep || complete) && 'complete'}`}  >
            <div className="step" >{
              (i + 1 < currentStep || complete) ?  <TiTick size={24}/> :i + 1 
            }</div>
            <p className="text-gray-500">{step}</p>
          </div>
        ))
      }
    </section>
      {currentStep === 1 && <VerifyEmail /> }
      {currentStep === 2 && <PassOtp/> }
    
     {
      !complete && <button className="w-[90%] flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-gray-300 text-white hover:text-gray-800 h-[54px] rounded-md mx-auto my-3 " onClick={() => {
        currentStep === steps.length ? setComplete(true) :
        setCurrentStep(prev => prev + 1)
      }} >
        {currentStep === steps.length ? "Finish" : "Send Code "}
        <span>
                <svg
                  width="16"
                  height="15"
                  viewBox="0 0 16 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.125 3.125L10.5 7.5L6.125 11.875"
                    stroke="#FAFAFA"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
      </button>
    }
    </form>
    </section>
  )
}

export default resetpassword