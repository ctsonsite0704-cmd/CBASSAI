import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Layout.module.css';

const navigation = [
  { name: 'Objectives', href: '#objectives' },
  { name: 'Capabilities', href: '#capabilities' },
  { name: 'Approach', href: '#approach' },
  { name: 'Targets', href: '#targets' },
  { name: 'Support', href: '#support' },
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
          <span className={styles.tagline}>Conversational AI voice services for public mobility</span>
        </div>
        <nav className={styles.nav}>
          {navigation.map((item) => (
            <a key={item.name} href={item.href} className={styles.navLink}>
              {item.name}
            </a>
          ))}
          <Link href="#contact" className={styles.ctaButton}>
            Review Plan
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div>
          <Image src="/logo.svg" alt="CBASS-AI Logo" width={140} height={48} />
          <p className={styles.footerTagline}>
            CBASS-AI by Cal Tech Services Inc. modernizes traveler information channels with governed conversational
            AI, telephony integration, and managed service operations.
          </p>
        </div>
        <div className={styles.footerLinks}>
          <div>
            <h4>Voice Services</h4>
            <ul>
              <li>Conversational assistant</li>
              <li>511 telephony integration</li>
              <li>Traveler information delivery</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>hello@cbass.ai</li>
              <li>+1 (555) 012-4456</li>
              <li>Calgary / Toronto / Remote</li>
            </ul>
          </div>
        </div>
        <p className={styles.copyright}>© {new Date().getFullYear()} Cal Tech Services Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
