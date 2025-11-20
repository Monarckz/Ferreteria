const categories = [
  { name: "Electricidad", img: "/img/electricidad.jpg" },
  { name: "Construcción", img: "/img/construccion.jpg" },
  { name: "Pintura", img: "/img/pintura.jpg" },
  { name: "Herramientas", img: "/img/herramientas.jpg" },
];

export default function CategoryCards() {
  return (
    <section className="categories">
      <h2>Categorías</h2>
      <div className="grid">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card">
            <img src={cat.img} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
