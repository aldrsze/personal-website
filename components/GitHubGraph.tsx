"use client";

import { useEffect } from "react";

// Loads the plain-JS graph script once the div is in the DOM.
export default function GitHubGraph() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/js/github-contrib.js";
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return <div id="gh-graph" />;
}
