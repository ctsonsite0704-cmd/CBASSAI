import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Layout.module.css';

const navigation = [
  { name: 'Solutions', href: '#solutions' },
  { name: 'Modules', href: '#modules' },
  { name: 'Why CBASS-AI', href: '#differentiators' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' }
];

export default function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.logoContainer}>
          <Link href="/" className={styles.logoLink}>
            <Image src="/logo.svg" alt="CBASS-AI Logo" width={160} height={56} priority />
          </Link>
          <span className={styles.tagline}>Intelligent ERP for forward-thinking enterprises</span>
        </div>
        <nav className={styles.nav}>
          {navigation.map((item) => (
            <a key={item.name} href={item.href} className={styles.navLink}>
              {item.name}
            </a>
          ))}
          <Link href="#contact" className={styles.ctaButton}>
            Book a Demo
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div>
          <Image src="/logo.svg" alt="CBASS-AI Logo" width={140} height={48} />
          <p className={styles.footerTagline}>
            CBASS-AI by Cal Tech Services Inc. connects every dimension of your enterprise with AI-assisted
            insights.
          </p>
        </div>
        <div className={styles.footerLinks}>
          <div>
            <h4>Solutions</h4>
            <ul>
              <li>Unified ERP Platform</li>
              <li>AI-Augmented Workflows</li>
              <li>Predictive Analytics</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>hello@cbass.ai</li>
              <li>+1 (555) 012-4456</li>
              <li>Calgary · Toronto · Remote</li>
            </ul>
          </div>
        </div>
        <p className={styles.copyright}>© {new Date().getFullYear()} Cal Tech Services Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
