"use client"

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0); // count = 0 diawal

  return (
    <div>
      <p>Klik: {count} kali</p>
      <button onClick={() => setCount(count + 1)}>
        Tambah
      </button>
    </div>
  );
}
