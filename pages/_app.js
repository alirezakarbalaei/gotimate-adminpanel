import "@/styles/globals.css";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <Component {...pageProps} />
      </I18nextProvider>
    </Provider>
  );
}
