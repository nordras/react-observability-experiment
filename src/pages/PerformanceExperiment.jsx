import React, { useEffect } from 'react';
import * as Sentry from '@sentry/react';

export default function PerformanceExperiment() {
  useEffect(() => {
    const transaction = Sentry.startTransaction({ name: 'Performance Experiment' });
    setTimeout(() => {
      transaction.finish();
    }, 2000);
  }, []);
  return (
    <div>
      <h2>Experimento de Performance</h2>
      <p>Uma transação de performance foi enviada ao Sentry.</p>
    </div>
  );
}
