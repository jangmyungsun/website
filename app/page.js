const links = [
  {
    type: 'Album',
    desc: 'Music generated from bodily observation.',
    href: '#',
  },
  {
    type: 'Essays',
    desc: 'Texts surrounding the project and its method.',
    href: '#',
  },
  {
    type: 'Video / Sound Log',
    desc: 'Monthly process recordings and audiovisual notes.',
    href: '#',
  },
  {
    type: 'FIELD',
    desc: 'A living observation system and creative practice archive.',
    href: '#',
  },
];

export default function HomePage() {
  return (
    <main>
      <nav className="nav">
        <a href="#">MYUNG SUN JANG</a>
        <div className="nav-links">
          <a href="#method">Method</a>
          <a href="#project">Project</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero">
        <p className="kicker">Artist</p>
        <h1>MYUNG<br />SUN<br />JANG</h1>
        <p className="statement">
          I build observation systems for artistic practice.
        </p>
        <p className="substatement">
          My work begins with the body as an object of observation and develops into archives, music, books, moving images, and performance.
        </p>
      </section>

      <section className="section" id="method">
        <h2 className="section-title">Working Structure</h2>

        <div className="diagram">
          <div className="node">
            <div className="node-title">BODY</div>
            <div className="node-caption">Observation Object</div>
          </div>

          <div className="arrow">↓</div>

          <div className="node">
            <div className="node-title">FIELD</div>
            <div className="node-caption">Observation System</div>
          </div>

          <div className="arrow">↓</div>

          <div className="node">
            <div className="node-title">ARCHIVE</div>
            <div className="node-caption">Observation Records</div>
          </div>

          <div className="arrow">↓</div>

          <div className="node">
            <div className="node-title">ARTISTIC OUTPUTS</div>
            <div className="node-caption">Music · Books · Moving Image · Performance</div>
          </div>
        </div>
      </section>

      <section className="section" id="project">
        <h2 className="section-title">Current Project</h2>

        <div className="project-grid">
          <div>
            <h3 className="project-title">ON</h3>
          </div>

          <div>
            <p className="project-copy">
              ON is an ongoing artistic project built from bodily observation, daily practice, and accumulated records.
            </p>

            <div className="links">
              {links.map((item) => (
                <a className="link-card" href={item.href} key={item.type}>
                  <div className="link-type">{item.type}</div>
                  <div className="link-desc">{item.desc}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <h2 className="section-title">About</h2>
        <p className="about">
          Rather than treating the body as a subject, I approach it as an object of long-term observation. FIELD is the system through which this observation accumulates. The archive then becomes the ground for artistic outputs: music, books, moving images, and performance.
        </p>
      </section>

      <footer className="footer">
        <div>© MYUNG SUN JANG</div>
        <div className="nav-links">
          <a href="#">Instagram</a>
          <a href="mailto:hello@example.com">Email</a>
          <a href="#">FIELD</a>
        </div>
      </footer>
    </main>
  );
}
