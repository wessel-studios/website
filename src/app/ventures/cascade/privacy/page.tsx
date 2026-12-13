import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata = {
  title: "Cascade! Puzzles privacy policy",
  description: "How Cascade! Puzzles handles local game progress, usage analytics, feedback and purchases.",
  alternates: { canonical: "/ventures/cascade/privacy" },
};

export default function CascadePrivacy() {
  return <main id="main" className={`section index-page ${styles.policy}`}>
    <Link className="text-link" href="/ventures/cascade">← About Cascade! Puzzles</Link>
    <p className="eyebrow">Cascade! Puzzles by Wessel Studios</p>
    <h1>Privacy policy</h1>
    <p className={styles.updated}>Effective December 11, 2026</p>
    <p className="index-intro">Cascade! Puzzles, listed on the App Store as Cascade! Daily Puzzles, is an ad-free word game. You do not need a Cascade! Puzzles account to play. We use limited usage information and feedback to understand what works and improve the game.</p>
    <section><h2>Information on your device</h2>
      <p>Your saved games, daily results, scores, progression, appearance choices and settings are stored on your device. Cascade! Puzzles does not provide its own cloud account or cloud-sync service. Device backups may be handled by Apple according to your settings.</p>
    </section>
    <section><h2>Usage analytics</h2>
      <p>The iOS app sends selected usage events to PostHog, our analytics provider, using its US service. These include opening the app, choosing a mode, tutorial steps, starting or finishing a game, and using sharing controls. Game events can include mode, daily-play status, a run identifier, score, solved and missed totals, turns and time played.</p>
      <p>Events include a persistent, pseudonymous installation identifier, app version and build, and whether the app is running in a testing or production environment. The analytics service can also receive technical device and operating-system information and network information needed to receive requests. An installation identifier lets us associate activity from the same installation; it is not a name or a Cascade! Puzzles account.</p>
      <p>We do not send typed guesses or puzzle answers as ordinary usage events. We have disabled session replay, automatic screen and interaction capture, and location enrichment. We do not use advertising identifiers or analytics to track you across other companies’ apps and websites for advertising.</p>
    </section>
    <section><h2>Feedback you choose to send</h2>
      <p>If you use the in-app feedback form, your message and selected category are sent to PostHog along with app information, game context and the installation identifier. Feedback drafts and delivery status are also kept locally so a failed submission can be retried. Please avoid including sensitive personal information in your message.</p>
      <p>If you contact us by email, we receive your address, message and any information you choose to include. We use this information to respond and provide support.</p>
    </section>
    <section><h2>Purchases</h2>
      <p>Apple processes optional in-app purchases through your Apple Account. Cascade! Puzzles uses Apple’s StoreKit services to check purchase status, restore purchases and determine access to membership features. We do not receive your payment-card details. Apple’s handling of your account, billing and purchase information is covered by Apple’s privacy policy.</p>
    </section>
    <section><h2>How information is used and shared</h2>
      <p>We use usage information to understand engagement, improve game design and diagnose problems. We use feedback to evaluate ideas and resolve issues. We share information with service providers needed for these purposes, including PostHog for analytics and feedback, and Apple for purchases. Service providers may process information outside your country, including in the United States.</p>
      <p>We do not sell your personal information or use it for targeted advertising. We may disclose information when required by law or necessary to protect users, the service or legal rights. We use reasonable safeguards and limit access to information to those who need it for these purposes.</p>
    </section>
    <section><h2>Retention and deletion</h2>
      <p>We retain information for as long as reasonably needed to improve and operate Cascade! Puzzles, handle feedback and support, and meet legal obligations. Retention can vary by the type of information and its purpose.</p>
      <p>Deleting the app removes its local data, subject to device backups managed by Apple. It does not automatically delete analytics or feedback already sent to our providers, and it does not cancel an Apple subscription.</p>
      <p>You can contact us to request access to or deletion of information, or to ask about other privacy rights available where you live. Because Cascade! Puzzles has no accounts and analytics uses an installation identifier, we may need additional information to locate your records. Please do not send payment details or identity documents unless we specifically explain why they are necessary.</p>
    </section>
    <section><h2>Your choices</h2>
      <p>Submitting feedback is optional. Saving a shared image to Photos uses Apple’s permission controls. You can manage or cancel subscriptions through your Apple Account. The current app collects the usage events described above when it runs; this policy does not imply that an in-app analytics opt-out already exists.</p>
      <p>Cascade! Puzzles is a general-audience game, not a service designed specifically for children under 13. If you believe a child has provided personal information, contact us so we can investigate and address it.</p>
    </section>
    <section><h2>Contact and policy updates</h2>
      <p>For privacy questions or requests, contact Wessel Studios at <a href="mailto:ryan@wesselstudios.com">ryan@wesselstudios.com</a>. We will update this page when our practices change and revise the effective date. Material changes will be communicated as appropriate.</p>
      <p><a href="https://posthog.com/privacy">PostHog privacy policy</a> · <a href="https://www.apple.com/legal/privacy/">Apple privacy policy</a></p>
    </section>
  </main>;
}
