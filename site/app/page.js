import Link from 'next/link';
import { description, pageMetadata, site, title } from './site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Computer from '@/components/Computer';
import Guide from '@/components/Guide';
import { Arrow, Device, Eye } from '@/components/Marks';

export const metadata = pageMetadata('/', title, description);

const notice = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': site + '/#website', name: 'ShadowLog', url: site + '/' },
    {
      '@type': 'WebPage', url: site + '/', name: title, description,
      isPartOf: { '@id': site + '/#website' },
      mainContentOfPage: { '@type': 'WebPageElement', name: 'Removal guide', url: site + '/#guide' },
    },
  ],
};

const questions = [
  [
    'Is ShadowLog still maintained?',
    'No. Development and support have ended. There are no plans for new features, bug fixes or security updates.',
  ],
  [
    'Why is the repository still public?',
    'I’ve kept the code public as a record of the project. Development has ended, and the GitHub repository is still unarchived.',
  ],
  [
    'Who is responsible for how ShadowLog is used?',
    'Anyone using or sharing a copy is responsible for their own actions, including obtaining permission and protecting personal data. The developer does not authorise surveillance. If someone monitored you without consent, you are not responsible for their actions.',
  ],
  [
    'Did existing copies stop running?',
    'Ending development doesn’t switch off installed copies. This site can’t inspect your device or tell whether the software is running.',
  ],
  [
    'What happens to previously recorded data?',
    'Removing an app does not recall copies already sent elsewhere. If someone else may be monitoring your device, consider getting help from a separate, trusted device before making changes.',
  ],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(notice).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="main">
        <section className="hero wrap" aria-labelledby="title">
          <div className="hero-copy">
            <div className="platforms">
              <Device name="Windows" /> Windows <span />
              <Device name="Android" /> Android
            </div>
            <h1 id="title">
              ShadowLog <em>is discontinued.</em>
            </h1>
            <p>
              I’ve stopped working on this project. The source remains public. I won’t be releasing
              updates or providing support.
            </p>
            <div className="hero-actions">
              <a className="pill" href="#guide">
                Removal guide <Arrow direction="down" />
              </a>
              <a className="under" href="#notes">
                Project notes <Arrow direction="down" />
              </a>
            </div>
          </div>
          <Computer />
        </section>

        <section className="notes wrap" id="notes" aria-labelledby="notes-title">
          <div className="label">
            <Eye /> Project notes
          </div>
          <h2 id="notes-title">
            What did ShadowLog <em>record?</em>
          </h2>
          <div className="notes-body">
            <p>
              I built ShadowLog to study activity logging on Windows and Android. It could record
              keystrokes, clipboard contents and screenshots.
            </p>
            <p>
              Even a few seconds of activity can reveal a password or a private conversation. If you
              found this software on your device, start by considering whether it’s safe to change
              anything.
            </p>
          </div>
          <Link className="under" href="/privacy#software">
            Read the privacy policy <Arrow />
          </Link>
        </section>

        <section className="guide wrap" id="guide" aria-labelledby="guide-title">
          <div>
            <h2 id="guide-title">
              Removal <em>guide.</em>
            </h2>
            <h3>Before you start</h3>
            <p>
              If someone is monitoring you, removing software could alert them. Use a different
              device to get help and consider preserving evidence first.
            </p>
            <p>
              This guide offers general information. The developer can’t guarantee complete removal
              or recovery of recorded data.
            </p>
            <a className="under" href="https://consumer.ftc.gov/articles/stalkerware-what-know">
              Safety advice from the FTC <Arrow />
            </a>
          </div>
          <Guide />
        </section>

        <section className="faq wrap" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">
            A few <em>questions.</em>
          </h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
