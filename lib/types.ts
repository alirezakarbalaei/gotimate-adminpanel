export interface WalletCurrency {
  name: string;
  symbol: string;
  available: number;
  un_available: number;
}

export interface WalletsContent {
  crypto_currency: {
    currencies: Record<string, WalletCurrency>;
  };
  fiat: {
    currencies: Record<string, WalletCurrency>;
  };
}

export interface Project {
  id: number;
  name: string;
  description: string;
  total_reward: number;
  questionniaresCount: number;
  userAnswerQustionniare: number;
  planType: string;
  created_at: number;
  status: string;
}

export interface PlanLimits {
  max_questionnaires: number;
  min_rewards: number;
  max_questions: number;
  validation_plus: boolean;
}

export interface Plan {
  id: number;
  name: string;
  description: string;
  price: number;
  usdPrice: string;
  validity: string;
  popular: boolean;
  easy_presentation: boolean;
  realtime_report: boolean;
  specific_target: boolean;
  limits: PlanLimits;
}

export interface QuestionaryStatus {
  status: string;
  message: string;
}

export interface Questionary {
  id: number;
  questionnaire_name: string;
  reward: number;
  description: string;
  created_at: number;
  project: {
    name: string;
  };
  user_answer_status: QuestionaryStatus;
}

export interface ApiResponse<T> {
  data: {
    errorCode: string;
    content: T;
  };
}

export interface MockUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  verified: boolean;
  twoFA: boolean;
}

export interface PublicUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  verified: boolean;
  twoFA: boolean;
}

export interface LoginValues {
  email: string;
  password: string;
  twoFA_token?: boolean | string;
}

export interface RegisterValues {
  first_name?: string;
  last_name?: string;
  email: string;
  password: string;
}

export interface AuthResult {
  access_token: string;
  user: PublicUser;
}
