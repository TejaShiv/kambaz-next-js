import Link from "next/link";

const SERVER = "https://webdev-server-ch6-gwnk.onrender.com";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Tejas Shivaprasad</h2>
      <ul>
        <li><Link href="/labs/lab1" id="wd-lab1-index-link">Lab 1: HTML Examples</Link></li>
        <li><Link href="/labs/lab2" id="wd-lab2-index-link">Lab 2: CSS Basics</Link></li>
        <li><Link href="/labs/lab3" id="wd-lab3-index-link">Lab 3: JavaScript Fundamentals</Link></li>
        <li><Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Client State</Link></li>
        <li><Link href="/labs/lab5" id="wd-lab5-link">Lab 5: RESTful Web APIs</Link></li>
        <li><Link href="/labs/lab6" id="wd-lab6-link">Lab 6: MongoDB</Link></li>
        <li><Link href="/" id="wd-kambaz-index-link">Kambaz</Link></li>
      </ul>

      <h3>Source code</h3>
      <ul>
        <li>
          <a href="https://github.com/TejaShiv/kambaz-next-js" id="wd-github">
            My GitHub repository (client)
          </a>
        </li>
        <li>
          <a href="https://github.com/TejaShiv/webdev-server" id="wd-github-server">
            My GitHub repository (server)
          </a>
        </li>
      </ul>

      <h3>Deployed applications</h3>
      <ul>
        <li>
          <a href="https://kambaz-next-js-eight-sigma.vercel.app" id="wd-vercel-client">
            Client on Vercel
          </a>
        </li>
        <li>
          <a href={SERVER} id="wd-render-server">
            Server on Render
          </a>
        </li>
        <li>
          <a href={`${SERVER}/lab5/welcome`} id="wd-server-welcome">
            Server welcome route
          </a>
        </li>
      </ul>
    </div>
  );
}
