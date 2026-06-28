import "./App.css";

function App() {
  return (
    <main className="site">
      <nav className="navbar">
        <div className="logo">BETE</div>
        <div className="links">
          <a>ראשי</a>
          <a>קטגוריות</a>
          <a>גלריה</a>
          <a>צור קשר</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <p className="tag">أثاث منزلي ومفروشات</p>
          <h1>BETE</h1>
          <h2>ריהוט לבית בעיצוב יוקרתי</h2>
          <p>
            סלונים, חדרי שינה, פינות אוכל וריהוט משלים באיכות גבוהה ובשירות אישי.
          </p>

          <div className="buttons">
            <a className="primary" href="https://wa.me/972500000000" target="_blank">
              קבלו הצעת מחיר
            </a>
            <a className="secondary" href="#contact">
              צור קשר
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;