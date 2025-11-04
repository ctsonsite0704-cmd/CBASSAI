import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';

const solutions = [
  {
    title: 'Connected Operations',
    description:
      'Digitize core finance, supply chain, HR, and field services workflows on one secure, cloud-native platform.'
  },
  {
    title: 'AI-Augmented Decisions',
    description:
      'Layer predictive insights over every transaction with embedded analytics and conversational intelligence.'
  },
  {
    title: 'Composable Integrations',
    description:
      'Accelerate time-to-value with low-code connectors for CRM, industrial IoT, and legacy systems.'
  }
];

const modules = [
  {
    name: 'Finance Command Center',
    details: 'Adaptive planning, multi-entity consolidation, and AI-driven cashflow forecasts.'
  },
  {
    name: 'Operations Grid',
    details: 'Orchestrate inventory, production, and logistics with live telemetry from your facilities.'
  },
  {
    name: 'People & Talent Hub',
    details: 'Automate onboarding, skills management, and compliance while elevating employee experiences.'
  },
  {
    name: 'Customer Continuum',
    details: 'Unify sales, service, and field operations with proactive service recommendations.'
  }
];

const differentiators = [
  {
    title: 'Industry-Calibrated Templates',
    text: 'Jump-start ERP modernization with prebuilt workflows tailored for energy, utilities, and public sector teams.'
  },
  {
    title: 'Governed AI Workspace',
    text: 'Control how models are trained, deployed, and audited with enterprise-grade security and role-aware access.'
  },
  {
    title: 'Time-to-Value Delivery',
    text: 'Iterative sprints, co-innovation labs, and a dedicated success squad ensure measurable outcomes every 90 days.'
  }
];

const steps = [
  {
    title: 'Discover & Prioritize',
    text: 'Vision workshops align executive goals with operational realities and identify automation opportunities.'
  },
  {
    title: 'Design & Integrate',
    text: 'Solution architects configure CBASS-AI modules, unify data sources, and establish security guardrails.'
  },
  {
    title: 'Adopt & Optimize',
    text: 'Change enablement, live dashboards, and continuous AI tuning keep teams confident and outcomes transparent.'
  }
];

const testimonials = [
  {
    quote:
      'CBASS-AI gave us a single source of truth and predictive foresight across finance and field operations in under six months.',
    name: 'Jordan Lee',
    role: 'VP of Digital Transformation, Northern Grid Utilities'
  },
  {
    quote:
      'Their co-innovation sprint uncovered process automation we never thought possible—our teams now collaborate in real time.',
    name: 'Priya Desai',
    role: 'CIO, Velocity Logistics'
  }
];

export default function Home() {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.overline}>Enterprise Resource Planning, Reimagined</p>
          <h1>
            CBASS-AI<br />
            <span>ERP intelligence that adapts as fast as you do</span>
          </h1>
          <p className={styles.subtitle}>
            Cal Tech Services Inc. combines decades of ERP expertise with a modern AI core, giving IT leaders a
            platform that scales decisions, compliance, and customer experiences.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contact">
              Schedule a Strategy Call
            </a>
            <a className={styles.secondaryButton} href="#solutions">
              Explore Platform
            </a>
          </div>
          <div className={styles.metrics}>
            <div>
              <strong>45%</strong>
              <span>Faster close cycles</span>
            </div>
            <div>
              <strong>30%</strong>
              <span>Increase in workforce productivity</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>AI copilots supporting every role</span>
            </div>
          </div>
        </div>
        <div className={styles.heroCard}>
          <h3>Trusted by digital-first operations teams</h3>
          <ul>
            <li>Energy & Utilities</li>
            <li>Advanced Manufacturing</li>
            <li>Public Sector Services</li>
            <li>Transportation & Logistics</li>
          </ul>
          <p>ISO 27001 · SOC 2 Type II · Data residency in Canada & US</p>
        </div>
      </section>

      <section id="solutions" className={styles.solutions}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Solutions</p>
          <h2>Bring every operation into one adaptive ERP fabric</h2>
          <p>
            CBASS-AI weaves operational intelligence into daily workflows so teams can move from reactive reporting to
            proactive orchestration.
          </p>
        </div>
        <div className={styles.cardGrid}>
          {solutions.map((solution) => (
            <article key={solution.title} className={styles.card}>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="modules" className={styles.modules}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Platform Modules</p>
          <h2>Composable building blocks for enterprise agility</h2>
        </div>
        <div className={styles.moduleList}>
          {modules.map((module) => (
            <article key={module.name}>
              <h3>{module.name}</h3>
              <p>{module.details}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="differentiators" className={styles.differentiators}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Why CBASS-AI</p>
          <h2>Secure, scalable, and measurable transformation</h2>
        </div>
        <div className={styles.cardGrid}>
          {differentiators.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className={styles.process}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Delivery Process</p>
          <h2>Partnership designed around velocity and governance</h2>
        </div>
        <div className={styles.stepGrid}>
          {steps.map((step, index) => (
            <article key={step.title}>
              <span className={styles.stepBadge}>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.testimonials}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Customer Outcomes</p>
          <h2>Resilient enterprises run on CBASS-AI</h2>
        </div>
        <div className={styles.testimonialGrid}>
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name}>
              <p>“{testimonial.quote}”</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Get Started</p>
          <h2>Let’s map your ERP modernization journey</h2>
          <p>
            Share your priorities and we will assemble a tailored roadmap with milestones, success metrics, and the
            right experts.
          </p>
        </div>
        <form className={styles.contactForm}>
          <div>
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" placeholder="Jordan Patel" />
          </div>
          <div>
            <label htmlFor="email">Work email</label>
            <input id="email" name="email" type="email" placeholder="you@company.com" />
          </div>
          <div>
            <label htmlFor="company">Organization</label>
            <input id="company" name="company" type="text" placeholder="Cal Tech Services" />
          </div>
          <div className={styles.fullWidth}>
            <label htmlFor="message">How can we help?</label>
            <textarea id="message" name="message" rows="4" placeholder="Tell us about your ERP goals and timelines" />
          </div>
          <button type="submit">Request Consultation</button>
        </form>
      </section>
    </Layout>
  );
}
