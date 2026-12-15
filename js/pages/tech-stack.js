import { section, link } from '../lib/ui.js';

const links = (items) =>
  `<ul class="plain">${items.map(([href, label]) => `<li>${link(href, label)}</li>`).join('')}</ul>`;

export const render = () => `
  <h1>tech stack</h1>
  ${section('frontend', links([
    ['https://developer.mozilla.org/en-US/docs/Web/HTML', 'HTML'],
    ['https://developer.mozilla.org/en-US/docs/Web/CSS', 'CSS'],
    ['https://developer.mozilla.org/en-US/docs/Web/JavaScript', 'JavaScript'],
    ['https://www.typescriptlang.org/', 'TypeScript'],
    ['https://react.dev/', 'React'],
    ['https://nextjs.org/', 'Next.js'],
    ['https://tailwindcss.com/', 'Tailwind CSS'],
    ['https://learn.microsoft.com/en-us/dotnet/desktop/winforms/', 'Windows Forms'],
  ]))}
  ${section('backend', links([
    ['https://nodejs.org/', 'Node.js'],
    ['https://expressjs.com/', 'Express'],
    ['https://www.python.org/', 'Python'],
    ['https://fastapi.tiangolo.com/', 'FastAPI'],
    ['https://flask.palletsprojects.com/', 'Flask'],
    ['https://dev.java/', 'Java'],
    ['https://learn.microsoft.com/en-us/dotnet/csharp/', 'C#'],
    ['https://www.mysql.com/', 'MySQL'],
    ['https://www.postgresql.org/', 'PostgreSQL'],
    ['https://www.sqlite.org/', 'SQLite'],
    ['https://supabase.com/', 'Supabase'],
  ]))}
  ${section('devops & cloud', links([
    ['https://www.docker.com/', 'Docker'],
    ['https://www.kernel.org/', 'Linux'],
    ['https://www.gnu.org/software/bash/', 'Bash'],
    ['https://github.com/features/actions', 'GitHub Actions'],
  ]))}
  ${section('ai & machine learning', links([
    ['https://claude.ai/', 'Claude'],
    ['https://github.com/features/copilot', 'GitHub Copilot'],
    ['https://gemini.google.com/', 'Gemini'],
    ['https://opencode.ai/', 'Open Code'],
    ['https://chatgpt.com/', 'ChatGPT'],
  ]))}
  ${section('developer tools', links([
    ['https://git-scm.com/', 'Git'],
    ['https://github.com/', 'GitHub'],
    ['https://code.visualstudio.com/', 'VS Code'],
    ['https://antigravity.google/', 'Antigravity'],
    ['https://www.vim.org/', 'Vim'],
    ['https://neovim.io/', 'Nvim'],
    ['https://eclipseide.org/', 'Eclipse'],
    ['https://www.postman.com/', 'Postman'],
    ['https://www.figma.com/', 'Figma'],
    ['https://www.framer.com/', 'Framer'],
    ['https://excalidraw.com/', 'Excalidraw'],
    ['https://render.com/', 'Render'],
    ['https://vercel.com/', 'Vercel'],
    ['https://discord.com/', 'Discord'],
  ]))}
`;
