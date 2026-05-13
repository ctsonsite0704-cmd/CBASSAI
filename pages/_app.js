import Head from 'next/head';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>CBASS-AI | SoCal 511 Voice Services Modernization</title>
        <meta
          name="description"
          content="CBASS-AI proposes a conversational AI digital assistant to modernize SoCal 511 voice services with natural speech, 511 telephony integration, and managed support."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
