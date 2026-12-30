import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface RecoverySteps {
  stepOne: boolean;
  stepTwo: boolean;
  stepThree: boolean;
}

interface OtpResender {
  resendBtn: boolean;
  disableCounter: boolean;
  showSend: boolean;
}

interface RecoveryState {
  email: string;
  token: string;
  new_password: string;
  confirmed_password: string;
  twoFA_token: boolean | string;
  steps: RecoverySteps;
  otpResender: OtpResender;
}

const initialState: RecoveryState = {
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
  otpResender: {
    resendBtn: false,
    disableCounter: true,
    showSend: false,
  },
};

export const recoverySlice = createSlice({
  name: "password",
  initialState,
  reducers: {
    getNewPassword: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        new_password: action.payload,
      };
    },
    getConfirmedPassword: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        confirmed_password: action.payload,
      };
    },
    getRecoveryMail: (state, action: PayloadAction<string>) => {
      return {
        ...state,
        email: action.payload,
      };
    },
    getRecoveryOtp: (state, action: PayloadAction<string>) => {
      return { ...state, token: action.payload };
    },
    stepController: (state, action: PayloadAction<RecoverySteps>) => {
      return {
        ...state,
        steps: action.payload,
      };
    },
    resendStatus: (state, action: PayloadAction<OtpResender>) => {
      return {
        ...state,
        otpResender: action.payload,
      };
    },
  },
});

export const {
  getRecoveryMail,
  getNewPassword,
  getConfirmedPassword,
  getRecoveryOtp,
  stepController,
  resendStatus,
} = recoverySlice.actions;

export default recoverySlice.reducer;
