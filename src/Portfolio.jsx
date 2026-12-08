function PortfolioCard(props) {
  return (
    <div className="portfolio-card">
      <div className="portfolio-image">
        {props.icon}
      </div>

      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}

function Portfolio() {
  const projects = [
    {
      id: 1,
      icon: "💻",
      title: "طراحی وب‌سایت",
      description: "طراحی سایت‌های مدرن و حرفه‌ای"
    },
    {
      id: 2,
      icon: "🛒",
      title: "فروشگاه اینترنتی",
      description: "ساخت فروشگاه آنلاین و پیشرفته"
    },
    {
      id: 3,
      icon: "📱",
      title: "اپلیکیشن موبایل",
      description: "طراحی تجربه دیجیتال برای کاربران"
    }
  ];

  return (
    <section className="portfolio" id="portfolio">
      <h2>نمونه‌کارهای ما</h2>
      <p>نگاهی به پروژه‌های انجام‌شده توسط آوان</p>

      <div className="portfolio-list">
        {projects.map((project) => (
          <PortfolioCard
            key={project.id}
            icon={project.icon}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Portfolio;