
import "./Instagram.css";

const instagramUrl = "https://www.instagram.com/hyperc_imports/";

const imagens = [
  {
    id: 1,
    imagem: "https://images.unsplash.com/photo-1516257984-b1b4d707412e",
    alt: "Moda masculina casual",
  },
  {
    id: 2,
    imagem: "https://images.unsplash.com/photo-1617137968427-85924c800a22",
    alt: "Look masculino moderno",
  },
  {
    id: 3,
    imagem: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990",
    alt: "Estilo masculino urbano",
  },
  {
    id: 4,
    imagem: "https://images.unsplash.com/photo-1618354691438-25bc04584c23",
    alt: "Moda masculina",
  },
  {
    id: 5,
    imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    alt: "Camiseta masculina",
  },
  {
    id: 6,
    imagem: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    alt: "Inspiração de estilo",
  },
];

function Instagram() {
  return (
    <section className="instagram" id="instagram">
      <div className="instagram-header">
        <div>
          <span className="instagram-label">
            SIGA A HYPERC
          </span>

          <h2>
            Inspire-se.
          </h2>
        </div>

        <div className="instagram-description">
          <p>
            Descubra tendências, looks masculinos,
            combinações e novidades da HYPERC.
          </p>

          <a
            href={instagramUrl}
            className="instagram-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            @hyperc_imports
            <span>↗</span>
          </a>
        </div>
      </div>

      <div className="instagram-grid">
        {imagens.map((item) => (
          <a
            href={instagramUrl}
            className="instagram-item"
            key={item.id}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={item.imagem}
              alt={item.alt}
              loading="lazy"
            />

            <div className="instagram-overlay">
              <span>HYPERC</span>
              <strong>↗</strong>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Instagram;
