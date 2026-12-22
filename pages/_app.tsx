import "styles/_variables.css";

import Layout from "components/common/Layout";
import { motion } from "framer-motion";
import type { AppProps } from "next/app";
import GlobalStyle from "styles/GlobalStyle";

function MyApp({ Component, pageProps, router }: AppProps) {
  const AnyComponent = Component as any;

  if (typeof AnyComponent.getLayout === "function") {
    return AnyComponent.getLayout(<AnyComponent {...pageProps} />);
  }

  return (
    <Layout>
      <GlobalStyle />
      <motion.main key={router.route} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
        <AnyComponent {...pageProps} />
      </motion.main>
    </Layout>
  );
}

export default MyApp;
