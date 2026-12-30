"use client";

import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect } from "react";
import { useGetWalletsQuery } from "@/redux/api/WalletsApi";
import { setCurrencies, setFiats, setGtm } from "@/redux/features/walletsSlice";
import { WalletsLoader } from "./Loaders";
import formatPrice from "@/lib/formatPrice";

const Wallet = () => {
  const dispatch = useAppDispatch();
  const { data: wallets, isLoading, isSuccess } = useGetWalletsQuery();
  const currencies = useAppSelector((state) => state.wallets.currencies);
  const fiats = useAppSelector((state) => state.wallets.fiats);
  const gtm = useAppSelector((state) => state.wallets.gtm);

  const currency =
    currencies.find((item) => item.symbol === "usdt") ?? currencies[0];
  const fiat = fiats[0];
  const gtmCurrency =
    gtm.find((item) => item.name === "gotimate") ?? gtm[0];

  const walletBreakpoints = {
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1280: {
      slidesPerView: 3,
    },
  };

  useEffect(() => {
    if (
      isSuccess &&
      wallets?.data?.content?.crypto_currency?.currencies &&
      wallets?.data?.content?.fiat?.currencies
    ) {
      const cryptoCurrencies = Object.values(
        wallets.data.content.crypto_currency.currencies
      );
      dispatch(
        setCurrencies(
          cryptoCurrencies.filter((item) => item.name !== "gotimate")
        )
      );
      dispatch(setFiats(Object.values(wallets.data.content.fiat.currencies)));
      dispatch(setGtm(cryptoCurrencies));
    }
  }, [isSuccess, wallets, dispatch]);

  return (
    <>
      <Swiper
        breakpoints={walletBreakpoints}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
      >
        <SwiperSlide>
          <div className="wallet-container text-darkgot bg-white h-[171px] flex flex-col justify-around p-6 rounded-[18px]">
            {!isLoading && currency ? (
              <>
                {/* top container */}
                <div className="flex justify-between">
                  <div className="left-container">
                    <span className="text-[24px]">
                      {formatPrice(currency.available)}
                    </span>
                    <span className="mx-2 text-dimgot uppercase">
                      {currency.symbol}
                    </span>
                    <p className="text-sm text-dimgot capitalize">
                      {currency.name}
                    </p>
                  </div>
                  <div className="right-container flex items-center">
                    <motion.button
                      animate={{
                        rotate: 180,
                      }}
                      transition={{ ease: "easeOut", duration: 1 }}
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 26 26"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4.5 4.667V9.87533H5.10625M5.10625 9.87533C5.79776 8.16505 7.03717 6.73253 8.63024 5.80227C10.2233 4.87201 12.08 4.4966 13.9093 4.73485C15.7387 4.97311 17.4373 5.81158 18.7389 7.11885C20.0406 8.42612 20.8717 10.1283 21.1021 11.9587M5.10625 9.87533H9.70833M21.1667 21.3337V16.1253H20.5615M20.5615 16.1253C19.869 17.8346 18.6292 19.266 17.0363 20.1954C15.4434 21.1249 13.5872 21.4998 11.7584 21.2617C9.92965 21.0235 8.23146 20.1856 6.92972 18.8792C5.62799 17.5728 4.7962 15.8716 4.56458 14.042M20.5615 16.1253H15.9583"
                          stroke="#637381"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.button>
                  </div>
                </div>
                {/* separator */}
                <div className="border-t border-top-[#CDCCCC] "></div>
                {/* bottom container */}
                <div className="flex justify-between items-center">
                  <button>Deposit</button>
                  <button className="text-dimgot">Withdrawal</button>
                  <button>Trade</button>
                </div>
              </>
            ) : (
              <WalletsLoader />
            )}
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="wallet-container text-darkgot bg-white h-[171px] flex flex-col justify-around p-6 rounded-[18px]">
            {!isLoading && fiat ? (
              <>
                <div className="wallet-partial text-gotimate">
                  <h1 className="text-2xl font-bold">Fiat</h1>
                  <p className="text-lg font-light">Coming soon</p>
                </div>
                {/* top container */}
                <div className="flex justify-between">
                  <div className="left-container">
                    <span className="text-[24px]">
                      {formatPrice(fiat.available)}
                    </span>
                    <span className="mx-2 text-dimgot uppercase">
                      {fiat.symbol}
                    </span>
                    <p className="text-sm text-dimgot capitalize">
                      {fiat.name}
                    </p>
                  </div>
                  <div className="right-container flex items-center">
                    <motion.button
                      animate={{
                        rotate: 180,
                      }}
                      transition={{ ease: "easeOut", duration: 1 }}
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 26 26"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4.5 4.667V9.87533H5.10625M5.10625 9.87533C5.79776 8.16505 7.03717 6.73253 8.63024 5.80227C10.2233 4.87201 12.08 4.4966 13.9093 4.73485C15.7387 4.97311 17.4373 5.81158 18.7389 7.11885C20.0406 8.42612 20.8717 10.1283 21.1021 11.9587M5.10625 9.87533H9.70833M21.1667 21.3337V16.1253H20.5615M20.5615 16.1253C19.869 17.8346 18.6292 19.266 17.0363 20.1954C15.4434 21.1249 13.5872 21.4998 11.7584 21.2617C9.92965 21.0235 8.23146 20.1856 6.92972 18.8792C5.62799 17.5728 4.7962 15.8716 4.56458 14.042M20.5615 16.1253H15.9583"
                          stroke="#637381"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.button>
                  </div>
                </div>
                {/* separator */}
                <div className="border-t border-top-[#CDCCCC] "></div>
                {/* bottom container */}
                <div className="flex justify-between items-center">
                  <button>Deposit</button>
                  <button className="text-dimgot">Withdrawal</button>
                  <button>Trade</button>
                </div>
              </>
            ) : (
              <WalletsLoader />
            )}
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="wallet-container text-darkgot bg-white h-[171px] flex flex-col justify-around p-6 rounded-[18px]">
            {!isLoading && gtmCurrency ? (
              <>
                {/* top container */}
                <div className="flex justify-between">
                  <div className="left-container">
                    <span className="text-[24px]">
                      {formatPrice(gtmCurrency.available)}
                    </span>
                    <span className="mx-2 text-dimgot uppercase">
                      / {gtmCurrency.un_available} {gtmCurrency.symbol}
                    </span>
                    <p className="text-sm text-dimgot capitalize">
                      {gtmCurrency.name}
                    </p>
                  </div>
                  <div className="right-container flex items-center">
                    <motion.button
                      animate={{
                        rotate: 180,
                      }}
                      transition={{ ease: "easeOut", duration: 1 }}
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 26 26"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4.5 4.667V9.87533H5.10625M5.10625 9.87533C5.79776 8.16505 7.03717 6.73253 8.63024 5.80227C10.2233 4.87201 12.08 4.4966 13.9093 4.73485C15.7387 4.97311 17.4373 5.81158 18.7389 7.11885C20.0406 8.42612 20.8717 10.1283 21.1021 11.9587M5.10625 9.87533H9.70833M21.1667 21.3337V16.1253H20.5615M20.5615 16.1253C19.869 17.8346 18.6292 19.266 17.0363 20.1954C15.4434 21.1249 13.5872 21.4998 11.7584 21.2617C9.92965 21.0235 8.23146 20.1856 6.92972 18.8792C5.62799 17.5728 4.7962 15.8716 4.56458 14.042M20.5615 16.1253H15.9583"
                          stroke="#637381"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.button>
                  </div>
                </div>
                {/* separator */}
                <div className="border-t border-top-[#CDCCCC] "></div>
                {/* bottom container */}
                <div className="flex justify-between items-center">
                  <button>Deposit</button>
                  <button className="text-dimgot">Withdrawal</button>
                  <button>Trade</button>
                </div>
              </>
            ) : (
              <WalletsLoader />
            )}
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default Wallet;
