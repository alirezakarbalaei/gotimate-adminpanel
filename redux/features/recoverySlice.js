import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  token: "",
  new_password: "",
  confirmed_password: "",
  twoFA_token: false,
  steps: {
    stepOne: true,
    stepTwo: false,
    stepThree: false,
  },
  otpResender : {
    resendBtn:false,
    disableCounter:true,
    showSend:false
  }
};

export const recoverySlice = createSlice({
  name: "password",
  initialState,
  reducers: {
    getNewPassword: (state, action) => {
      return {
        ...state,
        new_password: action.payload
      }
    },
    getConfirmedPassword: (state, action) => {
      return {
        ...state,
        confirmed_password: action.payload
      }
    },
    getRecoveryMail: (state, action) => {
      return {
        ...state,
        email: action.payload,
      };
    },
    getRecoveryOtp: (state, action) => {
      return { ...state, token: action.payload };
    },
    stepController: (state, action) => {
      return {
        ...state,steps:action.payload
      };
    },
    resendStatus : (state, action) => {
        return {
            ...state,otpResender:action.payload
          };
    }
  },
});

export const {
  getRecoveryMail,
  getNewPassword,
  getConfirmedPassword,
  getRecoveryOtp,
  stepController,
  resendStatus
} = recoverySlice.actions;

export default recoverySlice.reducer;
