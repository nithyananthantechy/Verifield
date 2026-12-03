import React, { useEffect, useState } from "react";

/* =========================================================
   DATA
   ========================================================= */

const services = [
  {
    number: "01",
    title: "Field Data Collection",
    text: "Capture structured, location-level information directly from the physical market.",
  },
  {
    number: "02",
    title: "Business Verification",
    text: "Validate businesses, operating status, contacts and merchant information.",
  },
  {
    number: "03",
    title: "Market Research",
    text: "Turn local field observations into structured, decision-ready market intelligence.",
  },
  {
    number: "04",
    title: "Retail & Restaurant Audits",
    text: "Verify physical presence, operations and platform availability.",
  },
  {
    number: "05",
    title: "Geo-Location Surveys",
    text: "Build reliable location datasets for mapping and market analysis.",
  },
  {
    number: "06",
    title: "Data Validation & QA",
    text: "Clean, cross-check and quality-assure field-collected datasets.",
  },
];

const industries = [
  "Food & Restaurant",
  "Retail",
  "Fintech",
  "Technology & SaaS",
  "Logistics",
  "Consumer Brands",
  "Local Commerce",
  "Enterprise Research",
];

const processSteps = [
  {
    number: "01",
    title: "DEFINE",
    text: "Scope geography, data points, evidence requirements and delivery format.",
  },
  {
    number: "02",
    title: "DEPLOY",
    text: "Organize field operations around locations, priorities and protocols.",
  },
  {
    number: "03",
    title: "VERIFY",
    text: "Cross-check information and capture evidence where required.",
  },
  {
    number: "04",
    title: "DELIVER",
    text: "Apply QA, structure the dataset and deliver decision-ready outputs.",
  },
];

const roadmap = [
  "Field Agent",
  "Project Management",
  "Data Collection",
  "Evidence",
  "Quality Assurance",
  "Client Dashboard",
  "Analytics & Reports",
];

const proofTags = [
  "Restaurant Location",
  "Contact Information",
  "Visiting-Card Information",
  "Billing / POS Software",
  "Zomato Availability",
  "Swiggy Availability",
  "Operating Status",
  "Application / Database Updates",
];

/* =========================================================
   FIELD VISUAL
   ========================================================= */

function FieldVisual() {
  const nodes = [
    [15, 26],
    [30, 57],
    [48, 35],
    [63, 67],
    [77, 31],
    [88, 52],
    [39, 82],
  ];

  return (
    <div className="field-visual">
      <div className="visual-glow" />
      <div className="visual-grid" />

      <div className="radar">
        <div className="radar-sweep" />
      </div>

      <div className="scan-line" />

      <div className="visual-label visual-label-top">
        <span className="live-dot" />
        LIVE FIELD INTELLIGENCE
      </div>

      <div className="visual-label visual-label-bottom">
        VERIFY / STRUCTURE / DELIVER
      </div>

      <svg
        className="connections"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path d="M15 26 L30 57 L48 35 L63 67 L77 31 L88 52" />
        <path d="M30 57 L39 82 L63 67" />
      </svg>

      {nodes.map(([x, y], index) => (
        <div
          className="field-node"
          key={index}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDelay: `${index * 0.25}s`,
          }}
        >
          <span />
          <small>{String(index + 1).padStart(2, "0")}</small>
        </div>
      ))}

      <div className="status-card">
        <div className="status-title">
          <span className="status-light" />
          FIELD STATUS
        </div>

        <strong>VERIFIED</strong>

        <small>
          Location intelligence
          <br />
          synchronized
        </small>
      </div>

      <div className="data-chip chip-one">
        <strong>45K+</strong>
        <span>records structured</span>
      </div>

      <div className="data-chip chip-two">
        <strong>07</strong>
        <span>data signals</span>
      </div>

      <div className="data-chip chip-three">
        <strong>QA</strong>
        <span>cross-checked</span>
      </div>

      <div className="orbit-dot orbit-one" />
      <div className="orbit-dot orbit-two" />
    </div>
  );
}

/* =========================================================
   APP
   ========================================================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* =======================================================
     SCROLL REVEAL
     ======================================================= */

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -70px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  /* =======================================================
     SCROLL PROGRESS
     ======================================================= */

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;

      const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        totalHeight > 0
          ? (scrollTop / totalHeight) * 100
          : 0;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  /* =======================================================
     MOBILE MENU
     ======================================================= */

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* =======================================================
     NAVIGATION
     ======================================================= */

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  /* =======================================================
     FORM
     ======================================================= */

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <main>

      {/* ===================================================
          SCROLL PROGRESS
      =================================================== */}

      <div
        className="scroll-progress"
        style={{
          width: `${scrollProgress}%`,
        }}
      />

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <header className="navbar">

        <button
          className="nav-logo"
          onClick={() => scrollToSection("top")}
          aria-label="Go to top"
        >
          <img
            src="/verefield-logo.jpg"
            alt="VereField logo"
            className="nav-logo-mark"
          />

          <span>VEREFIELD</span>
        </button>

        <nav className="nav-links">

          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("capabilities");
            }}
          >
            Capabilities
          </a>

          <a
            href="#proof"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("proof");
            }}
          >
            Proof
          </a>

          <a
            href="#process"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("process");
            }}
          >
            Process
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
          >
            About
          </a>

          <button
            className="nav-cta"
            onClick={() => scrollToSection("contact")}
          >
            Start a Project
          </button>

        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open navigation"
        >
          <span />
          <span />
          <span />
        </button>

      </header>

      {/* ===================================================
          MOBILE MENU
      =================================================== */}

      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >
        <button
          onClick={() =>
            scrollToSection("capabilities")
          }
        >
          Capabilities
        </button>

        <button
          onClick={() =>
            scrollToSection("proof")
          }
        >
          Proof
        </button>

        <button
          onClick={() =>
            scrollToSection("process")
          }
        >
          Process
        </button>

        <button
          onClick={() =>
            scrollToSection("about")
          }
        >
          About
        </button>

        <button
          className="mobile-menu-cta"
          onClick={() =>
            scrollToSection("contact")
          }
        >
          Start a Project
        </button>
      </div>

      {/* ===================================================
          HERO
      =================================================== */}

      <section
        className="hero"
        id="top"
        data-reveal="hero"
      >

        <div className="hero-content">

          <div className="hero-kicker">
            <span className="live-dot" />

            FIELD INTELLIGENCE / 01
          </div>

          <h1>
            Field Intelligence.
            <br />

            <span>
              Verified Data.
            </span>

            <br />

            Real-World Insights.
          </h1>

          <p className="hero-description">
            VereField collects, verifies and structures
            real-world business data so organizations
            can make decisions with greater confidence.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() =>
                scrollToSection("contact")
              }
            >
              Discuss Your Project ↗
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                scrollToSection("capabilities")
              }
            >
              Explore Capabilities
            </button>

          </div>

          <div className="hero-meta">

            <span>
              VERIFIED FIELD OPERATIONS
            </span>

            <span>DATA</span>

            <span>GEO</span>

            <span>RESEARCH</span>

            <span>QA</span>

          </div>

        </div>

        <FieldVisual />

        <div className="hero-scroll-indicator">
          <span />
          SCROLL TO EXPLORE
        </div>

      </section>

      {/* ===================================================
          TICKER
      =================================================== */}

      <div
        className="ticker"
        data-reveal="fade"
        aria-label="VereField capabilities"
      >
        <div className="ticker-mask">
          <div className="ticker-track">
            <div className="ticker-set">
              <span>FIELD DATA</span>
              <i>•</i>
              <span>BUSINESS VERIFICATION</span>
              <i>•</i>
              <span>MARKET RESEARCH</span>
              <i>•</i>
              <span>GEO-LOCATION</span>
              <i>•</i>
              <span>QUALITY ASSURANCE</span>
              <i>•</i>
              <span>FIELD DATA</span>
              <i>•</i>
              <span>BUSINESS VERIFICATION</span>
              <i>•</i>
              <span>MARKET RESEARCH</span>
              <i>•</i>
              <span>GEO-LOCATION</span>
              <i>•</i>
              <span>QUALITY ASSURANCE</span>
              <i>•</i>
            </div>

            <div className="ticker-set" aria-hidden="true">
              <span>FIELD DATA</span>
              <i>•</i>
              <span>BUSINESS VERIFICATION</span>
              <i>•</i>
              <span>MARKET RESEARCH</span>
              <i>•</i>
              <span>GEO-LOCATION</span>
              <i>•</i>
              <span>QUALITY ASSURANCE</span>
              <i>•</i>
              <span>FIELD DATA</span>
              <i>•</i>
              <span>BUSINESS VERIFICATION</span>
              <i>•</i>
              <span>MARKET RESEARCH</span>
              <i>•</i>
              <span>GEO-LOCATION</span>
              <i>•</i>
              <span>QUALITY ASSURANCE</span>
              <i>•</i>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================
          01 — PROBLEM
      =================================================== */}

      <section
        className="section light-section"
        data-reveal="section"
      >

        <div className="section-number">
          01
        </div>

        <div className="section-heading">

          <div>

            <div className="section-kicker">
              THE REAL-WORLD GAP
            </div>

            <h2>
              Decisions are digital.
              <br />

              <span>
                The evidence often isn't.
              </span>
            </h2>

          </div>

          <p>
            Businesses can access huge volumes of
            digital information, but physical-world
            truth is still fragmented, outdated and
            difficult to verify at scale.
          </p>

        </div>

        <div className="problem-grid">

          <article className="problem-card">

            <div className="problem-card-number">
              01
            </div>

            <h3>
              Fragmented
            </h3>

            <p>
              Information sits across platforms,
              locations and disconnected sources.
            </p>

          </article>

          <article className="problem-card">

            <div className="problem-card-number">
              02
            </div>

            <h3>
              Unverified
            </h3>

            <p>
              Digital presence does not always reflect
              what exists in the physical market.
            </p>

          </article>

          <article className="problem-card">

            <div className="problem-card-number">
              03
            </div>

            <h3>
              Fast-changing
            </h3>

            <p>
              Business status, contacts, availability
              and local conditions can change quickly.
            </p>

          </article>

        </div>

      </section>

      {/* ===================================================
          02 — PROCESS
      =================================================== */}

      <section
        className="section dark-section"
        id="process"
        data-reveal="section"
      >

        <div className="section-number">
          02
        </div>

        <div className="section-heading">

          <div>

            <div className="section-kicker">
              THE VEREFIELD METHOD
            </div>

            <h2>
              From physical signal
              <br />

              <span>
                to structured intelligence.
              </span>
            </h2>

          </div>

          <p>
            A field-first operating model that combines
            collection, verification, quality assurance
            and structured delivery.
          </p>

        </div>

        <div className="process-grid">

          {processSteps.map((step) => (

            <article
              className="process-card"
              key={step.number}
            >

              <div className="process-card-number">
                {step.number}
              </div>

              <h3>
                {step.title}
              </h3>

              <p>
                {step.text}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* ===================================================
          03 — CAPABILITIES
      =================================================== */}

      <section
        className="section dark-section capabilities-section"
        id="capabilities"
        data-reveal="section"
      >

        <div className="section-number">
          03
        </div>

        <div className="section-heading">

          <div>

            <div className="section-kicker">
              CAPABILITIES
            </div>

            <h2>
              Built for the
              <br />

              <span>
                physical market.
              </span>
            </h2>

          </div>

          <p>
            Flexible field intelligence services for
            teams that need reliable information from
            real locations.
          </p>

        </div>

        <div className="service-grid">

          {services.map((service) => (

            <article
              className="service-card"
              key={service.number}
            >

              <div className="service-number">
                {service.number}
              </div>

              <h3>
                {service.title}
              </h3>

              <p>
                {service.text}
              </p>

              <div className="service-signal">
                FIELD SIGNAL
              </div>

            </article>

          ))}

        </div>

      </section>

      {/* ===================================================
          04 — PROOF
      =================================================== */}

      <section
        className="section proof-section"
        id="proof"
        data-reveal="section"
      >

        <div className="section-number">
          04
        </div>

        <div className="proof-layout">

          <div>

            <div className="section-kicker">
              REPRESENTATIVE FIELD PROJECT
            </div>

            <div className="proof-number">
              45,000+
            </div>

            <div className="proof-title">
              business records structured.
            </div>

            <p className="proof-description">
              A representative field intelligence
              project spanning business presence,
              contact information, visiting-card
              details, POS software, platform
              availability and operating status.
            </p>

            <div className="proof-tags">

              {proofTags.map((tag) => (

                <span
                  className="proof-tag"
                  key={tag}
                >
                  {tag}
                </span>

              ))}

            </div>

            <p className="roadmap-note">
              REPRESENTATIVE PROJECT INFORMATION.
              CLIENT IDENTITY AND CONFIDENTIAL
              PROJECT DETAILS ARE NOT DISCLOSED
              WITHOUT AUTHORIZATION.
            </p>

          </div>

          <div className="dataset-card">

            <strong>
              45,000+
            </strong>

            <small>
              STRUCTURED RECORDS
            </small>

          </div>

        </div>

      </section>

      {/* ===================================================
          05 — ABOUT
      =================================================== */}

      <section
        className="section light-section"
        id="about"
        data-reveal="section"
      >

        <div className="section-number">
          05
        </div>

        <div className="about-layout">

          <div className="about-copy">

            <div className="section-kicker">
              ABOUT VEREFIELD
            </div>

            <h2>
              A field intelligence
              <br />

              <span>
                company built around evidence.
              </span>
            </h2>

            <p>
              VereField is an independent field
              intelligence and market research company
              dedicated to turning real-world physical
              presence into reliable, structured data.
            </p>

            <p>
              <strong>How we work:</strong> Our teams
              capture primary business data on the
              ground, cross-verify every record through
              geo-validation and multi-stage quality
              assurance, and deliver clean,
              decision-ready intelligence tailored to
              each project.
            </p>

          </div>

          <div>

            <div className="founders-label">
              VISION &amp; MISSION
            </div>

            <div className="founders-grid">

              <article className="founder-card">

                <div className="founder-initial">
                  01
                </div>

                <h3>
                  Our Vision
                </h3>

                <div className="founder-role">
                  LONG-TERM DIRECTION
                </div>

                <p>
                  To become the most trusted ground-truth
                  intelligence layer for organizations
                  making real-world market, expansion and
                  operational decisions.
                </p>

              </article>

              <article className="founder-card">

                <div className="founder-initial">
                  02
                </div>

                <h3>
                  Our Mission
                </h3>

                <div className="founder-role">
                  CORE COMMITMENT
                </div>

                <p>
                  To collect, verify and structure
                  accurate real-world business data
                  through disciplined field operations
                  and transparent quality standards.
                </p>

              </article>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================================
          06 — INDUSTRIES
      =================================================== */}

      <section
        className="section light-section"
        data-reveal="section"
      >

        <div className="section-number">
          06
        </div>

        <div className="section-heading">

          <div>

            <div className="section-kicker">
              INDUSTRIES
            </div>

            <h2>
              Where field
              <br />

              <span>
                intelligence matters.
              </span>
            </h2>

          </div>

          <p>
            VereField can support projects where
            physical presence, local conditions and
            verified business information influence
            decisions.
          </p>

        </div>

        <div className="industry-grid">

          {industries.map((industry) => (

            <article
              className="industry-card"
              key={industry}
            >
              <span>
                {industry}
              </span>
            </article>

          ))}

        </div>

      </section>

      {/* ===================================================
          07 — ROADMAP
      =================================================== */}

      <section
        className="section dark-section"
        data-reveal="section"
      >

        <div className="section-number">
          07
        </div>

        <div className="section-heading">

          <div>

            <div className="section-kicker">
              FUTURE PLATFORM
            </div>

            <h2>
              Field intelligence,
              <br />

              <span>
                becoming infrastructure.
              </span>
            </h2>

          </div>

          <p>
            Future platform capabilities are designed
            to make field operations, data collection,
            quality assurance and reporting easier to
            manage at scale.
          </p>

        </div>

        <div className="roadmap">

          {roadmap.map((item, index) => (

            <div
              className="roadmap-item"
              key={item}
            >

              <div className="roadmap-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>
                {item}
              </h3>

              <div className="roadmap-arrow">
                ↗
              </div>

            </div>

          ))}

          <div className="roadmap-note">
            ROADMAP CONCEPT / NOT CURRENTLY
            REPRESENTED AS A LIVE PLATFORM
          </div>

        </div>

      </section>

      {/* ===================================================
          08 — CONTACT
      =================================================== */}

      <section
        className="section contact-section"
        id="contact"
        data-reveal="section"
      >

        <div className="section-number">
          08
        </div>

        <div className="contact-layout">

          <div className="contact-copy">

            <div className="section-kicker">
              START A PROJECT
            </div>

            <h2>
              Bring us a field
              <br />

              <span>
                intelligence challenge.
              </span>
            </h2>

            <p>
              Tell us what you need to understand in
              the physical market. We can shape the
              geography, data points, verification
              requirements and delivery format around
              the project.
            </p>

          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {submitted ? (

              <div className="form-success">

                <div className="section-kicker">
                  PROJECT INTAKE
                </div>

                <h3>
                  Request received.
                </h3>

                <p>
                  Your project enquiry has been
                  captured. Connect the form to your
                  preferred backend, email service or
                  CRM before production deployment.
                </p>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setSubmitted(false)
                  }
                >
                  Send Another Enquiry
                </button>

              </div>

            ) : (

              <>

                <div className="form-row">

                  <div className="form-field">

                    <label>
                      NAME
                    </label>

                    <input
                      type="text"
                      placeholder="Your name"
                      required
                    />

                  </div>

                  <div className="form-field">

                    <label>
                      WORK EMAIL
                    </label>

                    <input
                      type="email"
                      placeholder="you@company.com"
                      required
                    />

                  </div>

                </div>

                <div className="form-field">

                  <label>
                    COMPANY
                  </label>

                  <input
                    type="text"
                    placeholder="Company name"
                    required
                  />

                </div>

                <div className="form-field">

                  <label>
                    PROJECT REQUIREMENT
                  </label>

                  <textarea
                    placeholder="What field data or market intelligence do you need?"
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="form-submit"
                >
                  Send Project Enquiry ↗
                </button>

              </>

            )}

          </form>

        </div>

      </section>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="footer">

        <div>
          © {new Date().getFullYear()} VEREFIELD
        </div>

        <div>
          Field Intelligence. Verified Data.
          Real-World Insights.
        </div>

      </footer>

    </main>
  );
}

export default App;