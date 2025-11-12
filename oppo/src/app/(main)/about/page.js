'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
<h1> about</h1>
  );
}