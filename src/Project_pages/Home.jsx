import React from 'react';
import './App.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Қазақ тілін үйреніңіз</h1>
        <p>Жаңа сөздер, грамматикалық ережелер, жаттығулар мен видеосабақтар</p>
        <button className="cta-button">Қазір бастау</button>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Күнделікті сөздер</h3>
          <p>Күнделікті өмірде қолданылатын пайдалы сөздер мен сөйлемдер</p>
        </div>
        <div className="feature-card">
          <h3>Грамматика</h3>
          <p>Қазақ тілінің грамматикалық ережелері мысалдармен</p>
        </div>
        <div className="feature-card">
          <h3>Интерактивті жаттығулар</h3>
          <p>Біліміңізді тексеруге арналған жаттығулар</p>
        </div>
      </section>
    </div>
  );
}

export default Home;