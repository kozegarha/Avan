import "./App.css";
import Services from "./Services";
import About from "./About";
import Portfolio from "./Portfolio";
import Contact from "./Contact";
import { useState } from "react";
function App() {
const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="website">
      <header className="header">
        <h2>AVAN</h2>
<button
  className="menu-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
>
  ☰
</button>
       <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>
  <a href="#home" onClick={() => setMenuOpen(false)}>خانه</a>
  <a href="#services" onClick={() => setMenuOpen(false)}>خدمات</a>
  <a href="#about" onClick={() => setMenuOpen(false)}>درباره ما</a>
  <a href="#portfolio" onClick={() => setMenuOpen(false)}>نمونه‌کارها</a>
  <a href="#contact" onClick={() => setMenuOpen(false)} >تماس با ما</a>
</nav>
<button onClick={() => {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}}>
  شروع همکاری
</button>
       
      </header>

      <main>
        <section className="hero" id="home">
          <span>راهکارهای هوشمند دیجیتال</span>

          <h1>
            آینده کسب‌وکار شما
            <br />
            از اینجا آغاز می‌شود
          </h1>

          <p>
            ما با فناوری و خلاقیت، مسیر رشد کسب‌وکارها را هموار می‌کنیم.
          </p>

         <button onClick={() => {
  document.getElementById("services").scrollIntoView({
    behavior: "smooth"
  });
}}>
  مشاهده خدمات
</button>
        </section>

       <Services/>
       <About/>
       <Portfolio/>
       <Contact/>
      </main>
    </div>
  );
}

export default App;