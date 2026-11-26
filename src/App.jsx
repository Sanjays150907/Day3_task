import "./App.css";

// Reusable Hero Component
function HeroSection({
  title,
  tagline,
  highlight,
  description,
  platforms,
  buttons,
}) {
  return (
    <section className="hero">
      {/* Decorative Icons */}
      <div className="decoration trophy"></div>
      <div className="decoration book"></div>
      <div className="decoration hand"></div>
      <div className="decoration pencil"></div>
      <div className="decoration code"></div>
      <div className="decoration chip"></div>
      <div className="decoration branch"></div>
      <div className="decoration bulb"></div>

      <h1>{title}</h1>

      <h2>
        {tagline}
        <br />
        <span>{highlight}</span>
      </h2>

      <p className="hero-description">
        {description}{" "}
        {platforms.map((platform, index) => (
          <span key={index}>
            <a href={platform.url} target="_blank" rel="noreferrer">
              {platform.name}
            </a>
            {index !== platforms.length - 1 ? ", " : " "}
          </span>
        ))}
        and more.
      </p>

      <div className="hero-buttons">
        {buttons.map((button, index) => (
          <a
            key={index}
            href={button.url}
            className={`hero-btn ${button.type}`}
          >
            {button.text}
          </a>
        ))}
      </div>
    </section>
  );
}

// Reusable Learning Banner Component
function LearningBanner({ heading, description }) {
  return (
    <section className="learning-banner">
      <h2>{heading}</h2>
      <p>{description}</p>
    </section>
  );
}

// Reusable Courses Component
function CoursesSection({ heading, description }) {
  return (
    <section className="courses-section">
      <h2>{heading}</h2>
      <p>{description}</p>
    </section>
  );
}

// Main Component - Passing Dynamic Props
function App() {
  const platforms = [
    { name: "LeetCode", url: "https://leetcode.com" },
    { name: "GeeksForGeeks", url: "https://www.geeksforgeeks.org" },
    { name: "HackerRank", url: "https://www.hackerrank.com" },
  ];

  const buttons = [
    {
      text: "Start Your Learning",
      url: "#courses",
      type: "secondary",
    },
    {
      text: "Join a Live Demo",
      url: "#demo",
      type: "primary",
    },
  ];

  return (
    <div>
      <HeroSection
        title="Aptitude Guru Hem"
        tagline="At AGH, we shape futures and build skills that"
        highlight="ignite your career journey."
        description="Where Success Meets Opportunity! Are you ready to embark on a transformative journey towards success? At Aptitude Guru Hem, we are committed to providing you with the essential skills and knowledge to excel in your professional endeavors. Our expert training in aptitude and coding equips you to conquer every challenge, from company interview assessments to prestigious coding platforms like"
        platforms={platforms}
        buttons={buttons}
      />

      <LearningBanner
        heading="Learners Today, Leaders Tomorrow"
        description="With our continuous research and development, we provide you with an excellent Aptitude training."
      />

      <div id="courses">
        <CoursesSection
          heading="Our Courses"
          description="Explore a wide range of curated courses for every learner. Structured to enhance knowledge, skills, and career growth."
        />
      </div>
    </div>
  );
}

export default App;
