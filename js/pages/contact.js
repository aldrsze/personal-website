import { site } from '../data/site.js';
import { link, section } from '../lib/ui.js';

export const render = () => `
  <h1>contact</h1>
  <p>Ready to bring your visionary projects to life? Send me a message and let's discuss.</p>
  <form action="https://api.web3forms.com/submit" method="POST">
    <input type="hidden" name="access_key" value="d2385d38-1915-4f97-99d2-bd4fcd5efa80">
    <input type="hidden" name="subject" value="New message from aldrinjariel.dev">
    <input type="hidden" name="from_name" value="aldrinjariel.dev">
    <p>
      <label>Name<br>
        <input type="text" name="name" required>
      </label>
    </p>
    <p>
      <label>Email<br>
        <input type="email" name="email" required>
      </label>
    </p>
    <p>
      <label>Message<br>
        <textarea name="message" rows="4" required></textarea>
      </label>
    </p>
    <button type="submit">Send</button>
  </form>
  ${section('links', `
    <ul class="plain">
      ${site.links.map((l) => `<li>${link(l.href, l.label)}</li>`).join('')}
    </ul>
  `)}
`;
