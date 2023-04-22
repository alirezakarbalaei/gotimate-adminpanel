import {useState} from 'react';
import OtpInput from 'react-otp-input';
import { useAxios } from '@/hooks/useAxios';
import { useTranslation } from 'react-i18next'

const index = () => {
  const [otp, setOtp] = useState('');
const { t } = useTranslation()
  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <div className=' absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial' ></div>
     
      <form className="relative z-[2] flex flex-col gap-4 bg-white py-5 rounded-[20px] p-4 max-w-[400px]">
      <h1 className='text-sm font-bold ' >{t("2faTitle")}</h1>
        <p className='text-dimgot text-sm' >{t("2faSubtitle")}</p>
        <div className="flex flex-col items-center justify-center gap-3" >
                <OtpInput
            numInputs={6}
            value={otp}
            onChange={setOtp}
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
             <p className='leading-8 text-dimgot text-sm' >{t("2faDescription")}</p>
        </div>
         <button
              type="submit"
              className="w-full flex justify-center items-center gap-1 bg-gotimate transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto"
            >{t("2faBtn")}</button>
        </form>
        </section>
  )
}

export default index