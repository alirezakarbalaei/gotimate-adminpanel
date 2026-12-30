// Local sample data used while the original backend is unavailable.
// Shapes mirror the API responses the components were originally built against.

export const delay = (ms = 250) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const walletCurrencies = {
  tether: {
    name: "tether",
    symbol: "usdt",
    available: 8450.75,
    un_available: 0,
  },
  gotimate: {
    name: "gotimate",
    symbol: "gtm",
    available: 12450.5,
    un_available: 320.25,
  },
  bitcoin: {
    name: "bitcoin",
    symbol: "btc",
    available: 0.4821,
    un_available: 0,
  },
  ethereum: {
    name: "ethereum",
    symbol: "eth",
    available: 3.275,
    un_available: 0,
  },
};

const walletFiats = {
  usd: {
    name: "usd",
    symbol: "usd",
    available: 25640.8,
    un_available: 0,
  },
};

export const mockWalletCurrencies = Object.values(walletCurrencies).filter(
  (currency) => currency.name !== "gotimate"
);
export const mockWalletFiats = Object.values(walletFiats);
export const mockWalletGtm = Object.values(walletCurrencies);

export const mockWalletsResponse = {
  data: {
    errorCode: "0",
    content: {
      crypto_currency: {
        currencies: walletCurrencies,
      },
      fiat: {
        currencies: walletFiats,
      },
    },
  },
};

export const mockFilteredProjectsResponse = {
  data: {
    errorCode: "0",
    content: [
      {
        id: 1,
        name: "Customer Feedback Survey",
        description:
          "Short product feedback survey for active users of the platform.",
        total_reward: 1500,
        questionniaresCount: 12,
        userAnswerQustionniare: 68,
        planType: "Small Business",
        created_at: 1764000000,
        status: "ready",
      },
      {
        id: 2,
        name: "Mobile App Experience",
        description:
          "Understand how customers feel about the new mobile onboarding flow.",
        total_reward: 2400,
        questionniaresCount: 18,
        userAnswerQustionniare: 42,
        planType: "Medium Business",
        created_at: 1764100000,
        status: "ready",
      },
      {
        id: 3,
        name: "Brand Awareness Study",
        description:
          "Collect insights about brand recognition across different markets.",
        total_reward: 3200,
        questionniaresCount: 24,
        userAnswerQustionniare: 85,
        planType: "Enterprise",
        created_at: 1764200000,
        status: "ready",
      },
    ],
  },
};

export const mockMyProjectsResponse = {
  data: {
    errorCode: "0",
    content: [
      {
        id: 1,
        name: "Customer Feedback Survey",
        description:
          "Short product feedback survey for active users of the platform.",
        total_reward: 1500,
        questionniaresCount: 12,
        userAnswerQustionniare: 68,
        planType: "Small Business",
        created_at: 1764000000,
        status: "ready",
      },
      {
        id: 2,
        name: "Mobile App Experience",
        description:
          "Understand how customers feel about the new mobile onboarding flow.",
        total_reward: 2400,
        questionniaresCount: 18,
        userAnswerQustionniare: 42,
        planType: "Medium Business",
        created_at: 1764100000,
        status: "pending",
      },
      {
        id: 3,
        name: "Brand Awareness Study",
        description:
          "Collect insights about brand recognition across different markets.",
        total_reward: 3200,
        questionniaresCount: 24,
        userAnswerQustionniare: 85,
        planType: "Enterprise",
        created_at: 1764200000,
        status: "completed",
      },
      {
        id: 4,
        name: "Retention Research",
        description:
          "Learn why long-term customers stay with the product.",
        total_reward: 1850,
        questionniaresCount: 15,
        userAnswerQustionniare: 100,
        planType: "Small Business",
        created_at: 1764300000,
        status: "expired",
      },
    ],
  },
};

export const mockPlansResponse = {
  data: {
    errorCode: "0",
    content: [
      {
        id: 1,
        name: "Starter",
        description:
          "Perfect for a first project to validate an idea and collect quick feedback.",
        price: 499,
        usdPrice: "$49",
        validity: "30 days",
        popular: false,
        easy_presentation: true,
        realtime_report: false,
        specific_target: false,
        limits: {
          max_questionnaires: 100,
          min_rewards: 100,
          max_questions: 10,
          validation_plus: false,
        },
      },
      {
        id: 2,
        name: "Growth",
        description:
          "For growing teams that need more reach, richer targeting and smarter validation.",
        price: 1290,
        usdPrice: "$129",
        validity: "60 days",
        popular: true,
        easy_presentation: true,
        realtime_report: true,
        specific_target: true,
        limits: {
          max_questionnaires: 500,
          min_rewards: 250,
          max_questions: 25,
          validation_plus: true,
        },
      },
      {
        id: 3,
        name: "Scale",
        description:
          "Designed for large research campaigns with maximum capacity and reporting.",
        price: 2990,
        usdPrice: "$299",
        validity: "90 days",
        popular: false,
        easy_presentation: true,
        realtime_report: true,
        specific_target: true,
        limits: {
          max_questionnaires: 2000,
          min_rewards: 500,
          max_questions: 50,
          validation_plus: true,
        },
      },
    ],
  },
};

export const mockLastQuestionariesResponse = {
  data: {
    errorCode: "0",
    content: [
      {
        id: 1,
        questionnaire_name: "Product Satisfaction",
        reward: 120,
        description: "Rate your overall experience with the product.",
        created_at: 1764300000,
        project: { name: "Customer Feedback Survey" },
        user_answer_status: {
          status: "approved",
          message: "Your answer was approved and rewarded.",
        },
      },
      {
        id: 2,
        questionnaire_name: "Onboarding Feedback",
        reward: 90,
        description: "Tell us how easy it was to get started.",
        created_at: 1764250000,
        project: { name: "Mobile App Experience" },
        user_answer_status: {
          status: "pending",
          message: "Your answer is waiting for review.",
        },
      },
      {
        id: 3,
        questionnaire_name: "Brand Recall",
        reward: 150,
        description: "What comes to mind when you hear our brand name?",
        created_at: 1764200000,
        project: { name: "Brand Awareness Study" },
        user_answer_status: {
          status: "rejected",
          message: "Your answer did not meet the validation criteria.",
        },
      },
    ],
  },
};
