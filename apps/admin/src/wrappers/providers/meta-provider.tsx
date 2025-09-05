'use client';

import Head from 'next/head';

const MetaProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Head>
        <title>QuickPlansAI</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta
          httpEquiv="Content-Security-Policy"
          content="upgrade-insecure-requests"
        ></meta>
        <meta name="description" content="QuickPlansAI" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {children}
    </>
  );
};

export default MetaProvider;
