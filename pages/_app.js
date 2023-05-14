import "@/styles/globals.css";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import Layout from "@/components/Layout";



export default function App({ Component, pageProps }) {


    return (
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
         <Layout>
            <Component {...pageProps} />
            </Layout>
        </I18nextProvider>
      </Provider>
    )
 
}
