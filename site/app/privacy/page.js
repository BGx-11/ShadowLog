import { pageMetadata } from '../site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  ...pageMetadata('/privacy', 'Privacy Policy · ShadowLog',
    'Privacy policy for the discontinued ShadowLog project and its website.'),
  robots: 'noindex, nofollow',
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />

      <main id="main" className="legalPage">
        <div className="legalContainer">
          <Link href="/" className="backLink">← Back to Home</Link>
          <h1>Privacy Policy</h1>
          <p className="legalDate">Updated 18 December 2026</p>

          <h2>1. Overview</h2>
          <p>
            This Privacy Policy describes how information is handled in relation to the ShadowLog information website
            (&ldquo;the Site&rdquo;) and the ShadowLog software (&ldquo;the Software&rdquo;). The Developer, Devansh Agarwal
            (&ldquo;BGx&rdquo;, &ldquo;We&rdquo;, &ldquo;Us&rdquo;), is committed to full transparency about data practices.
            This policy should be read in conjunction with the <Link href="/terms">Terms of Service</Link>.
          </p>

          <h2>2. Information Collected by the Website</h2>
          <p>
            <strong>This website does not collect, store, process, or transmit any personal data.</strong> Specifically:
          </p>
          <ul>
            <li>No cookies are set by this website</li>
            <li>No analytics or tracking scripts are deployed</li>
            <li>No sign-up forms, user accounts, or login systems exist</li>
            <li>No advertising networks or marketing pixels are present</li>
            <li>No fingerprinting or device identification technologies are used</li>
          </ul>
          <p>
            The Site is a project information page hosted on Vercel. Vercel, as the hosting provider, may collect standard
            server logs (IP address, browser user agent, request timestamps) as part of its infrastructure operations.
            This data is subject to{' '}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel&apos;s Privacy Policy</a>{' '}
            and is not accessed, controlled, or retained by the Developer.
          </p>

          <h2 id="software">3. Information Collected by the Software</h2>
          <p>
            Existing copies can record private information, including typed text, clipboard contents,
            screenshots and, on Android, notifications, messages, call history and location. Recorded
            information can include passwords and conversations belonging to other people.
          </p>
          <p>
            The developer does not operate a central account or dashboard for these recordings.
            This website cannot identify who has a copy of your information or delete it for you.
          </p>

          <h2>4. Information sent to others</h2>
          <p>
            Recordings may leave the device. People who receive them and third-party services
            may keep copies. The developer cannot guarantee that those copies are secure or deleted.
          </p>
          <p>
            Data transmitted through third-party channels is subject to the respective privacy policies of those platforms:
          </p>
          <ul>
            <li><a href="https://discord.com/privacy" target="_blank" rel="noopener noreferrer">Discord Privacy Policy</a></li>
            <li><a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">Telegram Privacy Policy</a></li>
          </ul>

          <h2>5. Data Security</h2>
          <p>
            Local log backups created by the Software are encrypted using AES-256-GCM authenticated encryption with a
            user-defined master key. The security of captured data depends entirely on:
          </p>
          <ul>
            <li>The strength of the encryption password chosen by the deploying user</li>
            <li>The security of the system on which the data is stored</li>
            <li>The security of any third-party channels the user configures for data transmission</li>
          </ul>
          <p>
            You are responsible for protecting any data you handle. To the fullest extent permitted
            by law, the developer disclaims liability for data loss, breaches, unauthorised access or
            disclosure resulting from use, misuse or removal of the software. See the{' '}
            <Link href="/terms#liability">limits on liability</Link>.
          </p>

          <h2>6. GitHub &amp; Download</h2>
          <p>
            The Software is distributed via GitHub Releases. Downloading the Software subjects you to{' '}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
              GitHub&apos;s Privacy Statement
            </a>. The Developer does not track downloads or maintain download logs.
          </p>

          <h2>7. Third-Party Links</h2>
          <p>
            This Site contains links to external websites (GitHub, portfolio, third-party privacy policies).
            The Developer is not responsible for the content, privacy practices, or security of external sites.
            Users should review the privacy policies of any linked websites independently before interacting with them.
          </p>

          <h2>8. Children&apos;s Privacy</h2>
          <p>
            This Software is <strong>not intended for use by individuals under the age of 18</strong>. The Developer
            does not knowingly distribute software to minors. If you are under 18, you must not download, install,
            or use the Software.
          </p>

          <h2>9. Responsibility for personal data</h2>
          <p>
            Anyone who collects, stores or shares information is responsible for their own actions,
            including obtaining lawful authority and informed consent, keeping data safe and handling
            requests from affected people. This notice cannot waive anyone’s legal duties or privacy rights.
          </p>

          <h2>10. Existing copies and recordings</h2>
          <p>
            The developer does not operate a service for storing or retrieving your recordings.
            Removing a copy cannot recall information already sent elsewhere. If you suspect someone
            is monitoring you, consider using a trusted device to get help before making changes.
            See the <Link href="/#guide">removal guide</Link>.
          </p>

          <h2>11. Law Enforcement Cooperation</h2>
          <p>
            The Developer will cooperate fully with law enforcement authorities investigating suspected illegal use
            of the Software, to the extent legally required and practically possible. Note that because the Developer
            collects no user data and has no telemetry, the ability to assist in such investigations is inherently limited
            to publicly available information.
          </p>

          <h2>12. Changes to This Policy</h2>
          <p>
            The Developer may update this Privacy Policy at any time without prior notice. Changes will be reflected
            by an updated &ldquo;Last updated&rdquo; date at the top of this page. Continued use of the Site or Software
            after changes constitutes acceptance of the updated policy.
          </p>

          <h2>13. Contact</h2>
          <p>
            For privacy-related inquiries, please reach out via the Developer&apos;s portfolio at{' '}
            <a href="https://iambgx.in" target="_blank" rel="noopener noreferrer">iambgx.in</a>.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
