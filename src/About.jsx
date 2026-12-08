function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <span>درباره آوان</span>

        <h2>
          ما به رشد کسب‌وکارها
          <br />
          با فناوری کمک می‌کنیم
        </h2>

        <p>
          آوان یک مجموعه فعال در حوزه فناوری و خدمات دیجیتال است.
          ما با ترکیب خلاقیت و تخصص، راهکارهایی مدرن برای توسعه
          کسب‌وکارها ارائه می‌دهیم.
        </p>
<button
  onClick={() => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    });
  }}
>
  بیشتر درباره ما
</button>
 
      </div>
    </section>
  );
}

export default About;