'use client';
// The round avatar. Press it and he makes another face.
import { useState } from 'react';
import { Pic } from './ui';

const FACES = ['smile', 'wink', 'wow'];
export function Face() {
  const [i, setI] = useState(0);
  return (
    <button type="button" className="face-btn" aria-label="Make Asan pull another face" onClick={() => setI((i + 1) % FACES.length)}>
      <span key={i}><Pic name={`face-${FACES[i]}`} alt="" sizes="60px" eager /></span>
    </button>
  );
}
