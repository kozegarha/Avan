function ServiceCard({ title, description }) {
  return (
    <div className="service-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
function Services() {
  const services = [
    {
      id: 1,
      title: "طراحی سایت",
      description: "طراحی وب‌سایت‌های مدرن و حرفه‌ای"
    },
    {
      id: 2,
      title: "برنامه‌نویسی",
      description: "توسعه نرم‌افزار و راهکارهای دیجیتال"
    },
    {
      id: 3,
      title: "مشاوره دیجیتال",
      description: "کمک به رشد کسب‌وکارها"
    }
  ];

  return (
    <section className="services" id="services">
      <h2>خدمات ما</h2>

      <div className="service-list">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}
export default Services;