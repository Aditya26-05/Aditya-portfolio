import { useState, useEffect, useCallback } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface TypeWriterProps {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export function TypeWriter({
  words,
  className = '',
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 2000,
}: TypeWriterProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReduced = useReducedMotion();

  const tick = useCallback(() => {
    const fullWord = words[currentWordIndex];

    if (isDeleting) {
      setCurrentText(fullWord.substring(0, currentText.length - 1));
    } else {
      setCurrentText(fullWord.substring(0, currentText.length + 1));
    }
  }, [currentText, currentWordIndex, isDeleting, words]);

  useEffect(() => {
    if (prefersReduced) {
      setCurrentText(words[0]);
      return;
    }

    const fullWord = words[currentWordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && currentText === fullWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, tick, typingSpeed, deletingSpeed, pauseTime, prefersReduced]);

  return (
    <span className={className}>
      {currentText}
      <span className="inline-block w-[2px] h-[1em] bg-white/50 ml-0.5 align-middle animate-pulse" />
    </span>
  );
}
