import type { AppProps } from "next/app";

import "../styles/globals.css";
import { LocaleProvider } from "../components/LocaleProvider";

const App = ({ Component, pageProps, router }: AppProps) => {
  return (
    <LocaleProvider>
      <Component {...pageProps} key={router.locale} />
    </LocaleProvider>
  );
};

export default App;
