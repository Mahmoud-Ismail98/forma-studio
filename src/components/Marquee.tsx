const items = ['UX Design', 'Product Strategy', 'Front-End Dev', 'Design Systems', 'Motion Design', 'Prototyping', 'User Research', 'Brand Identity', 'UX Design', 'Product Strategy', 'Front-End Dev', 'Design Systems', 'Motion Design', 'Prototyping', 'User Research', 'Brand Identity'];

const Marquee = () => (
  <div className="marquee-wrap">
    <div className="marquee-track">
      {items.map((item, i) => (
        <span key={i} className="marquee-item">
          {item} <span className="m-dot">●</span>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
