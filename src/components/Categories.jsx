
import "./Categories.css";

const categorias = [
  {
    id: 1,
    nome: "Streetwear Masculino",
    descricao: "Estilo urbano para todos os dias",
    imagem:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    nome: "Oversized Fé",
    descricao: "Vista sua fé. Expresse sua identidade.",
    imagem:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    nome: "Acessórios Masculinos",
    descricao: "Os detalhes fazem a diferença",
    imagem:
      "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1000&q=85",
  },
];

function Categories() {
  return (
    <section className="categories" id="categorias">
      <div className="categories-header">
        <span>CATEGORIAS HYPERC</span>

        <h2>Vista seu estilo.</h2>
      </div>

      <div className="categories-grid">
        {categorias.map((categoria) => (
          <a
            href="#produtos"
            className="category-card"
            key={categoria.id}
          >
            <img
              src={categoria.imagem}
              alt={categoria.nome}
              loading="lazy"
            />

            <div className="category-overlay">
              <h3>{categoria.nome}</h3>

              <span>{categoria.descricao} →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
