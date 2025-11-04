import Head from 'next/head';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>CBASS-AI | Intelligent ERP Platform</title>
        <meta
          name="description"
          content="CBASS-AI is a modern ERP platform by Cal Tech Services Inc. that connects operations, analytics, and automation."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
