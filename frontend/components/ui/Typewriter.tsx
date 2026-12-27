'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TypewriterProps {
  words: string[];
  typeSpeed?: number;
  backSpeed?: number;
  backDelay?: number;
  className?: string;
}

export function Typewriter({
  words,
  typeSpeed = 60,
  backSpeed = 40,
  backDelay = 2000,
  className,
}: TypewriterProps) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const current = words[wordIndex % words.length] ?? '';
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
      } else {
        timeout = setTimeout(() => setDeleting(true), backDelay);
      }
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), backSpeed);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((index) => index + 1);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, backSpeed, backDelay]);

  return (
    <span className={className}>
      {text}
      <span className="typed-cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
}
