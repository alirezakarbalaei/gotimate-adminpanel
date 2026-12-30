"use client";

import { useTranslation } from "react-i18next"

const ComingSoon = () => {
  const { t } = useTranslation()
    return (
      <section className="h-full w-full flex flex-col items-center justify-center" >
       <svg width="396" height="314" viewBox="0 0 396 314" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fillRule="evenodd" clipRule="evenodd" d="M158.308 209.112L160.668 209.031V241.999C160.668 242.745 161.281 243.35 162.037 243.35H244.151C244.907 243.35 245.52 242.745 245.52 241.999V128.983C245.52 126.248 243.273 124.03 240.502 124.03H165.686C162.915 124.03 160.668 126.248 160.668 128.983V152.483L158.308 152.402C158.031 152.392 157.753 152.387 157.475 152.387C143.163 152.387 131.472 165.045 131.472 180.757C131.472 196.469 143.163 209.126 157.475 209.126C157.753 209.126 158.031 209.122 158.308 209.112ZM158.57 198.276C158.206 198.305 157.841 198.319 157.475 198.319C148.836 198.319 141.995 190.383 141.995 180.757C141.995 171.131 148.836 163.195 157.475 163.195C157.841 163.195 158.206 163.209 158.57 163.238L160.668 163.404V198.11L158.57 198.276Z" fill="white" stroke="#05697E" strokeWidth="2.5" strokeLinejoin="round"/>
<path d="M232.848 133.735V162.495M232.848 171.415V178.862V171.415Z" stroke="#CDCCCC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M106.331 230.79H117.216M286.907 230.79H291.456M255.024 230.79H279.461M126.72 230.79H154.367" stroke="#05697E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M202.752 54.95C198.528 61.5652 196.416 67.3219 196.416 72.22C196.416 80.9431 203.788 84.8497 203.788 94.2988C203.788 99.0947 201.33 103.857 196.416 108.584" stroke="#CDCCCC" strokeWidth="2.5" strokeLinecap="round"/>
<path d="M183.744 72.22C182.362 80.8749 188.496 82.4755 188.496 90.2351C188.496 94.1734 186.912 98.1117 183.744 102.05" stroke="#CDCCCC" strokeWidth="2.5" strokeLinecap="round"/>
<path d="M213.516 68.2544C211.423 73.6225 212.599 76.8945 213.516 78.8205C215.476 82.9371 218.592 86.4907 218.592 90.6798C218.592 95.5452 216.9 100.228 213.516 104.727" stroke="#CDCCCC" strokeWidth="2.5" strokeLinecap="round"/>
<path d="M166.32 131.31C166.32 130.758 166.768 130.31 167.32 130.31L198 130.31V238.64H167.32C166.768 238.64 166.32 238.192 166.32 237.64V131.31Z" fill="#FAFAFA"/>
</svg>

  <h1 className="text-3xl text-dimgot" >{t("comingsoonTitle")}</h1>
  <p className="text-sm text-dimgot py-3" >{t("comingsoonSubtitle")}</p>
      </section>
    )
  }
  
  export default ComingSoon