'use client';

import { useEffect } from 'react';

export default function GitHubGraph() {
  useEffect(() => {
    const old = document.getElementById('gh-contrib-script');
    if (old) old.remove();
    const s = document.createElement('script');
    s.id = 'gh-contrib-script';
    s.src = '/js/github-contrib.js';
    document.body.appendChild(s);
    return () => {
      s.remove();
    };
  }, []);

  return <div id="gh-graph" />;
}
