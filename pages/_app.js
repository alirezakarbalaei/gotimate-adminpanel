import { useEffect, useState } from 'react'
import "@/styles/globals.css";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import Cookies from 'js-cookie'
import jwt_decode from 'jwt-decode';
import { useRouter } from 'next/router';
import Layout from '@/components/Layout';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const basePath = router.basePath;
  const [pages, setPages] = useState(['/dashboard', '/wallet', '/financial'])
  const accessToken = Cookies.get('access_token');

  useEffect(() => {
    console.log('uy8hi',accessToken)
    if (!pages.some(page => router.pathname.includes(page))) {
      router.push('/dashboard')
  }
    if (!accessToken) {
      router.push('/login');
      return;
    }

    const { exp } = jwt_decode(accessToken);
    console.log('this is exp time: ',exp)
    const currentTime = Date.now() / 1000; // Convert milliseconds to seconds
    if (exp < currentTime) {
      Cookies.remove('access_token');
      router.push('/login');
    }
  }, [accessToken]);
  return (
 
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
 {  accessToken === undefined ? 
        <Component {...pageProps} />

 :
  <Layout>
        <Component {...pageProps} />
      </Layout>}
      </I18nextProvider>
    </Provider>
  );
}
