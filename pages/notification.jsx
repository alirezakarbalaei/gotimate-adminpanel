import {useState} from 'react';
import OtpInput from '@/components/OtpInput';
import { MdDone } from 'react-icons/md'
import Swal from "sweetalert2";
import { useTranslation } from 'react-i18next'

const Notification = ({status,title,content}) => {
const { t } = useTranslation()
  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <section className="flex  justify-center items-start flex-col gap-3 sm:bg-[#fafafa]  rounded-[10px] p-6 max-w-[400px]">
<h1 className="text-2xl text-left text-darkgot" >{t("notificationTitle")}</h1>
  <h1 className="text-1xl text-darkgot text-left" >{t("notificationSubtitle")}</h1>
  <p className="text-sm text-dimgot" >{t("notificationDescription")}</p>
  {/* <div className="flex w-[100%] mt-1 ">
            <button
            type="submit"
            className="w-full flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white  h-[40px] rounded-md mx-auto"
            >Go home</button>
          </div> */}
 
        </section>
        </section>
  )
}

export default Notification