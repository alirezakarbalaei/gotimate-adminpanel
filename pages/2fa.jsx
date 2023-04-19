import {useState} from 'react';
import OtpInput from 'react-otp-input';

const index = () => {
  const [otp, setOtp] = useState('');

  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <form className="flex flex-col gap-4 bg-white py-5 rounded-3xl p-4 max-w-[400px]">
        <h1 className='text-3xl font-bold ' >2FA Verification</h1>
        <p>Lorem ipsum dolor sit amet, consectetur or sit .</p>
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
             <p className='leading-8' >
             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et .
             </p>
        </div>
         <button
              type="submit"
              className="w-[90%] flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-gray-300 text-white hover:text-gray-800 h-[54px] rounded-md mx-auto my-3 "
            >
             Submit
          
            </button>
        </form>
        </section>
  )
}

export default index