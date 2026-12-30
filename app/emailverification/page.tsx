"use client";

import { useState } from "react";
import OtpInput from "@/components/OtpInput";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";

export default function EmailVerification() {
  const [otp, setOtp] = useState("");
  const { checkEmailVerification } = useAuth();
  const { t } = useTranslation();
  return (
    <section className="w-screen flex justify-center items-center h-screen acc_background">
      <div className=" absolute top-0 bottom-0 right-0 left-0 z-[1] w-screen h-screen hero-partial"></div>
      <form
        onSubmit={(e) => checkEmailVerification(e, "", otp)}
        className=" relative z-[2] flex flex-col gap-4 sm:bg-[#fafafa] py-5 rounded-[20px] p-4 max-w-[400px]"
      >
        <h1 className="text-md font-bold ">{t("emailVerificationTitle")}</h1>
        <p className="text-dimgot text-sm">{t("emailVerificationSubtitle")}</p>
        <div className="flex flex-col items-center justify-center gap-3">
          <OtpInput
            numInputs={6}
            value={otp}
            onChange={setOtp}
            inputStyle={{
              border: "1px solid #747474",
              borderRadius: "7px",
              width: "30px",
              height: "40px",
              margin: "auto 3px",
              fontWeight: 500,
              fontSize: "20px",
              background: "#fff",
              color: "#333",
              outline: "none",
            }}
            shouldAutoFocus={true}
            renderInput={(props) => <input {...props} />}
          />
          <p className="leading-8 text-dimgot text-sm">
            {t("emailVerificationDescription")}
          </p>
        </div>
        <button
          type="submit"
          className="w-full flex justify-center items-center gap-1 bg-gotimate transition-all hover:bg-darkgot text-white h-[40px] rounded-md mx-auto"
        >
          {t("emailVerificationBtn")}
        </button>
      </form>
    </section>
  );
}
