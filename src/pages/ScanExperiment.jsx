import React from 'react';
import { useScan } from 'react-scan';

export default function ScanExperiment() {
  const scan = useScan();
  return (
    <div>
      <h2>Experimento React Scan</h2>
      <pre>{JSON.stringify(scan, null, 2)}</pre>
    </div>
  );
}
