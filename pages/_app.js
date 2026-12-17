import App from 'next/app';

function MyApp({ Component, pageProps, greeting }) {
  return (
    <>
      <p id="greeting">{greeting}</p>
      <Component {...pageProps} />
    </>
  );
}

MyApp.getInitialProps = async (appContext) => {
  const appProps = await App.getInitialProps(appContext);
  // A plain dynamic import that runs on the server and is owned by pages/_app.
  const { getGreeting } = await import('../lib/greeting');
  return { ...appProps, greeting: getGreeting() };
};

export default MyApp;
