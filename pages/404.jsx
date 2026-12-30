import { useTranslation } from 'react-i18next'

const NotFound = ({status,title,content}) => {
const { t } = useTranslation()
  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <div className=' absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial' ></div>
      
      <section className=" relative z-[2] flex justify-center items-start flex-col gap-3 sm:bg-[#fafafa]  rounded-[10px] p-6 max-w-[400px]">
<h1 className="text-2xl text-left text-darkgot" >{t("notfoundTitle")}</h1>
  <h1 className="text-1xl text-darkgot text-left" >{t("notfoundSubtitle")}</h1>
  <p className="text-sm text-dimgot" >{t("notfoundDescription")}</p>
  {/* <div className="flex w-[100%] mt-1 ">
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-1 bg-[#05697E] transition-all hover:bg-darkgot text-white  h-[40px] rounded-md mx-auto"
            >Go to dashboard</button>
          </div> */}
 
        </section>
        </section>
  )
}

export default NotFound