
import * as Sentry from '@sentry/react';
import { BrowserTracing } from '@sentry/tracing';
import ReactScan from 'react-scan';

Sentry.init({
  dsn: 'https://examplePublicKey@o0.ingest.sentry.io/0', // Substitua pelo seu DSN
  integrations: [new BrowserTracing()],
  tracesSampleRate: 1.0,
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactScan>
      <App />
    </ReactScan>
  </StrictMode>,
)
