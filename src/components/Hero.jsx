
import "./Hero.css";

function Hero() {
  function irParaNovidades(event) {
    event.preventDefault();

    document.getElementById("novidades")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-label">
          HYPERC • MODA MASCULINA
        </span>

        <h1>
          Vista sua atitude.
          <br />
          Marque seu estilo.
        </h1>

        <p>
          Mais que roupas, uma expressão da sua personalidade.
          Descubra peças que combinam com seu estilo e acompanham
          você em todos os momentos.
        </p>

        <a
          href="#novidades"
          onClick={irParaNovidades}
          className="hero-button"
        >
          Comprar agora
          <span>→</span>
        </a>

        <div className="hero-highlight">
          <span className="hero-highlight-line"></span>
          <span>SEU ESTILO. SUA IDENTIDADE.</span>
        </div>
      </div>

      <div className="hero-image">
        <div className="hero-image-placeholder">
          <div className="hero-image-overlay">
            <span className="hero-image-small">
              HYPERC COLLECTION
            </span>

            <strong>
              BE<br />YOURSELF.
            </strong>

            <span className="hero-image-bottom">
              ESTILO SEM LIMITES
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
