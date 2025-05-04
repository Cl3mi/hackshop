import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import 'github-markdown-css';
import './style.scss';

export function Praxis() {
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    fetch('/praxis.md') // File should be in the `public/` folder of your React app
      .then((res) => res.text())
      .then(setMarkdown);
  }, []);

  return (
    <div className="markdown-body" style={{ padding: '2rem' }}>
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
