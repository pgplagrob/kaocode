"use client";

import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    const reveal = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    reveal.forEach(element => observer.observe(element));

    const words = document.querySelectorAll<HTMLElement>(".word-reveal span");
    const wordBlock = document.querySelector(".word-reveal");
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wordObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        words.forEach((word, index) => timers.push(setTimeout(() => word.classList.add("on"), index * 70)));
        wordObserver.disconnect();
      }
    }, { threshold: 0.25 });
    if (wordBlock) wordObserver.observe(wordBlock);

    const progress = document.querySelector<HTMLElement>(".progress span");
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = `${height > 0 ? (scrollY / height) * 100 : 0}%`;
    };
    addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      observer.disconnect();
      wordObserver.disconnect();
      timers.forEach(clearTimeout);
      removeEventListener("scroll", updateProgress);
    };
  }, []);
  return null;
}
