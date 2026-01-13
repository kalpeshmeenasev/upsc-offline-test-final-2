'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [time, setTime] = useState<number>(7200);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (time <= 0) {
      setSubmitted(true);
      return;
    }
    const t = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(t);
  }, [time]);

  if (submitted) {
    return (
      <main style={{ padding: 20 }}>
        <h2>Test Submitted</h2>
        <p>Result & analysis yahin dikhega</p>
      </main>
    );
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>UPSC Offline Test</h1>
      <p>
        Time Left: {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
      </p>

      <h3>Q1. Bharat ka sabse bada rajya kaunsa hai?</h3>
      <button>MP</button>
      <br />
      <button>Rajasthan</button>
      <br />
      <button>UP</button>
      <br />
      <button>Maharashtra</button>
      <br />
      <br />

      <button onClick={() => setSubmitted(true)}>Submit Test</button>
    </main>
  );
}
