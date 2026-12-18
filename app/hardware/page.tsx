export default function HardwarePage() {
  return (
    <>
      <h1>hardware</h1>
      <dl className="rows">
        <div>
          <dt>operating systems</dt>
          <dd>Arch Linux, Windows</dd>
        </div>
        <div>
          <dt>dotfiles</dt>
          <dd>
            <a href="https://github.com/aldrsze/linux-dotfiles" target="_blank" rel="noopener noreferrer">
              aldrsze/linux-dotfiles
            </a>
            ,{' '}
            <a href="https://github.com/aldrsze/windows-dotfiles" target="_blank" rel="noopener noreferrer">
              aldrsze/windows-dotfiles
            </a>
          </dd>
        </div>
        <div>
          <dt>editing workflow</dt>
          <dd>Vim motions (proficient)</dd>
        </div>
        <div>
          <dt>vim configs</dt>
          <dd>
            <a href="https://github.com/aldrsze/vim-config" target="_blank" rel="noopener noreferrer">
              aldrsze/vim-config
            </a>
            ,{' '}
            <a href="https://github.com/aldrsze/nvim-config" target="_blank" rel="noopener noreferrer">
              aldrsze/nvim-config
            </a>
          </dd>
        </div>
        <div>
          <dt>laptop</dt>
          <dd>Dell Latitude 3400 (Intel Core i3 8th Gen, 8GB RAM)</dd>
        </div>
        <div>
          <dt>desktop pc</dt>
          <dd>AMD A8-7680, 12GB RAM</dd>
        </div>
        <div>
          <dt>monitor</dt>
          <dd>Nvision N2410</dd>
        </div>
        <div>
          <dt>keyboard</dt>
          <dd>AULA F3261</dd>
        </div>
      </dl>
    </>
  );
}
