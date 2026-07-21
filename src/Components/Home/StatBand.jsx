const stats = [
  { num: "50K+", label: "People already talking" },
  { num: "2M+", label: "Messages sent daily" },
  { num: "120+", label: "Countries connected" },
  { num: "99.9%", label: "Uptime, always on" },
];

const StatsBand = () => {
  return (
    <section className="sf-stats">
      <div className="container">
        <div className="row text-center g-4">
          {stats.map((stat) => (
            <div className="col-6 col-md-3" key={stat.label}>
              <div className="sf-stat-num">{stat.num}</div>
              <div className="sf-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBand;