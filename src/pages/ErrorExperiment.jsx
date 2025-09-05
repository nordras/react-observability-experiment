import React from 'react';
import * as Sentry from '@sentry/react';

export default function ErrorExperiment() {
  const throwError = () => {
    try {
      throw new Error('Erro de teste para Sentry!');
    } catch (e) {
      Sentry.captureException(e);
      alert('Erro capturado e enviado ao Sentry!');
    }
  };
  return (
    <div>
      <h2>Experimento de Captura de Erro</h2>
      <button onClick={throwError}>Gerar e Capturar Erro</button>
    </div>
  );
}
