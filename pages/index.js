import Layout from '../components/Layout';
import styles from '../styles/Home.module.css';

const objectives = [
  {
    title: 'Lower Operating Costs',
    description:
      'Modernize the 511 voice channel with cloud operations, automation, and analytics designed to reach one dollar or less per interaction.'
  },
  {
    title: 'Emergency-Ready Updates',
    description:
      'Publish timely traveler advisories during incidents, major events, and severe disruptions across the same assistant experience.'
  },
  {
    title: 'Customer-Focused Usability',
    description:
      'Let callers speak naturally, interrupt, correct, and complete common travel tasks in as few conversational turns as possible.'
  }
];

const capabilities = [
  {
    name: 'Conversational Digital Assistant',
    details:
      'Natural speech understanding, expressive text-to-speech, barge-in support, and concise confirmations for voice-first interactions.'
  },
  {
    name: '511 Telephony Integration',
    details:
      'Carrier-ready call routing, IVR replacement, failover paths, call recording policies, and operational controls for the 5-1-1 number.'
  },
  {
    name: 'Traveler Information Services',
    details:
      'Real-time traffic, transit, rideshare, road assistance, incident, and event information for Los Angeles, Orange, Riverside, San Bernardino, and Ventura counties.'
  },
  {
    name: 'Multichannel Access',
    details:
      'Voice and text interfaces that can extend across phones, web, mobile apps, smart devices, and compatible partner platforms.'
  }
];

const servicePillars = [
  {
    title: 'Public-Sector Governance',
    text:
      'Requirements traceability, security controls, accessibility reviews, documentation, and acceptance criteria aligned to a multi-agency traveler information service.'
  },
  {
    title: 'Humanlike, Auditable AI',
    text:
      'Conversation models are tuned with approved intents, fallback paths, transcript analytics, and quality controls so the assistant stays helpful and accountable.'
  },
  {
    title: 'Scalable Service Operations',
    text:
      'Cloud-native infrastructure, observability, incident response, capacity planning, and continuous improvement support long-term reliability and growth.'
  }
];

const steps = [
  {
    title: 'Discover & Baseline',
    text:
      'Inventory the current IVR, data feeds, phone routing, caller journeys, reporting needs, and agency operating procedures.'
  },
  {
    title: 'Design & Prototype',
    text:
      'Define intents, conversation flows, voice personality, integrations, fallback policies, and a measurable pilot for priority use cases.'
  },
  {
    title: 'Integrate & Validate',
    text:
      'Connect traveler data, telephony, monitoring, analytics, and administration workflows while testing accuracy, latency, accessibility, and resilience.'
  },
  {
    title: 'Launch & Improve',
    text:
      'Transition callers from menu-based IVR to the digital assistant, monitor service quality, tune intents, and expand channels over time.'
  }
];

const targets = [
  {
    value: '100K+',
    label: 'monthly interactions target'
  },
  {
    value: '$1',
    label: 'or less per interaction'
  },
  {
    value: '95%',
    label: 'task completion rate goal'
  },
  {
    value: '24/7',
    label: 'monitoring and support posture'
  }
];

const supportItems = [
  'Performance dashboards for task completion, containment, latency, caller satisfaction, and cost per interaction.',
  'Managed content workflows for incidents, construction impacts, special events, and emergency notices.',
  'Ongoing AI tuning, regression testing, accessibility reviews, and knowledge-base governance.',
  'Operational runbooks, service-level reporting, issue escalation, and coordination with LA SAFE and partner agencies.'
];

const coverageCounties = ['Los Angeles', 'Orange', 'Riverside', 'San Bernardino', 'Ventura'];

export default function Home() {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.overline}>Information System Voice Services</p>
          <h1>
            SoCal 511
            <br />
            <span>voice services modernization</span>
          </h1>
          <p className={styles.subtitle}>
            Cal Tech Services Inc. proposes a conversational, AI-enabled digital assistant that replaces the existing
            menu-based IVR with natural, low-latency voice and text interactions for Southern California travelers.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contact">
              Discuss the Work Plan
            </a>
            <a className={styles.secondaryButton} href="#capabilities">
              Review Capabilities
            </a>
          </div>
          <div className={styles.metrics}>
            {targets.slice(0, 3).map((target) => (
              <div key={target.label}>
                <strong>{target.value}</strong>
                <span>{target.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroCard}>
          <h3>Serving the SoCal 511 region</h3>
          <ul>
            {coverageCounties.map((county) => (
              <li key={county}>{county} County</li>
            ))}
          </ul>
          <p>Traffic, transit, rideshare, traveler assistance, incident, and event information through 511.</p>
        </div>
      </section>

      <section id="objectives" className={styles.solutions}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Project Objectives</p>
          <h2>A traveler information voice service built for adoption, speed, and trust</h2>
          <p>
            The modernization effort focuses on increasing usage, improving task completion, lowering operating costs,
            and keeping travelers informed when conditions change quickly.
          </p>
        </div>
        <div className={styles.cardGrid}>
          {objectives.map((objective) => (
            <article key={objective.title} className={styles.card}>
              <h3>{objective.title}</h3>
              <p>{objective.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="capabilities" className={styles.modules}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Voice Service Capabilities</p>
          <h2>Replacing menu prompts with natural traveler conversations</h2>
          <p>
            The solution combines conversational AI, approved traveler information sources, telephony integration, and
            managed operations into a single customer-facing service.
          </p>
        </div>
        <div className={styles.moduleList}>
          {capabilities.map((capability) => (
            <article key={capability.name}>
              <h3>{capability.name}</h3>
              <p>{capability.details}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className={styles.process}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Implementation Approach</p>
          <h2>Structured delivery with measurable acceptance at every stage</h2>
          <p>
            The work plan can be executed through agile, spiral, vee, or hybrid systems engineering methods while
            preserving requirements traceability and agency review points.
          </p>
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

      <section id="targets" className={styles.targetSection}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Operating Targets</p>
          <h2>Performance management for a high-volume public service</h2>
          <p>
            Success is tracked through service adoption, caller outcomes, system responsiveness, content freshness, and
            operational cost controls.
          </p>
        </div>
        <div className={styles.targetGrid}>
          {targets.map((target) => (
            <article key={target.label}>
              <strong>{target.value}</strong>
              <span>{target.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="support" className={styles.differentiators}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Long-Term Support</p>
          <h2>Reliable operations, continuous tuning, and partner-ready reporting</h2>
          <p>
            The modernized SoCal 511 voice service is designed as an ongoing managed capability, not a one-time IVR
            replacement.
          </p>
        </div>
        <div className={styles.cardGrid}>
          {servicePillars.map((item) => (
            <article key={item.title} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <ul className={styles.supportList}>
          {supportItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.sectionHeader}>
          <p className={styles.overline}>Next Step</p>
          <h2>Align the proposal response to LA SAFE requirements</h2>
          <p>
            Share the remaining scope details, incumbent IVR documentation, call volumes, data-source inventory, and
            service-level expectations so the final implementation plan can be refined.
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
            <input id="company" name="company" type="text" placeholder="LA SAFE" />
          </div>
          <div className={styles.fullWidth}>
            <label htmlFor="message">Proposal priorities</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Tell us about traveler information feeds, call routing, reporting, and launch requirements"
            />
          </div>
          <button type="submit">Request Work Plan Review</button>
        </form>
      </section>
    </Layout>
  );
}
