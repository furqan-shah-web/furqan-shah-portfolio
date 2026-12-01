'use client';
import { useEffect, useState } from 'react';

// Lines bari bari type hoti hain aur mit jati hain
export default function Typing({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t;
    if (reduce) {
      setText(word);
      t = setTimeout(() => setI((n) => n + 1), 2500);
    } else if (!erasing && text === word) {
      t = setTimeout(() => setErasing(true), 1600);
    } else if (erasing && text === '') {
      t = setTimeout(() => {
        setErasing(false);
        setI((n) => n + 1);
      }, 250);
    } else {
      t = setTimeout(
        () => setText(erasing ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        erasing ? 40 : 80
      );
    }
    return () => clearTimeout(t);
  }, [text, erasing, i, words]);

  return (
    <span className="inline-block min-h-[1.4em] rounded-lg bg-hi px-2.5 text-onhi" aria-label={words[i % words.length]}>
      <span aria-hidden="true">{text}</span>
      <span className="caret ml-0.5 inline-block w-0.5 translate-y-0.5 bg-onhi">&nbsp;</span>
    </span>
  );
}
