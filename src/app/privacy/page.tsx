import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

const SUPPORT_EMAIL = "support@amakaflow.com";
const TITLE = "Privacy Policy | AmakaFlow";
const DESCRIPTION =
  "How AmakaFlow collects, uses, shares and deletes your account, workout, Apple Health, camera, voice and subscription data.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://amakaflow.com/privacy" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://amakaflow.com/privacy",
    siteName: "AmakaFlow",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const linkClass =
  "text-[#A29BFE] underline underline-offset-4 hover:text-[#F5F5F7] transition-colors";

function SupportLink() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
      {SUPPORT_EMAIL}
    </a>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-xl sm:text-2xl font-semibold tracking-tight mb-4">
        {title}
      </h2>
      <div className="flex flex-col gap-4 text-[#F5F5F7]/75 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-[#F5F5F7] [&_strong]:font-semibold">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-[#6C5CE7]">Amaka</span>Flow
          </Link>
          <Link
            href="/"
            className="text-sm text-[#F5F5F7]/70 hover:text-[#F5F5F7] transition-colors"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#F5F5F7]/60">
          Effective date: <time dateTime="2026-12-30">December 30, 2026</time>
        </p>
        <p className="mt-6 text-[#F5F5F7]/75 leading-relaxed">
          This policy explains what data AmakaFlow collects, why we use it, who
          processes it for us, and how you can export or delete it. It covers the
          AmakaFlow apps for iPhone and Apple Watch and this website. We do not sell
          your personal data, and we do not use it to track you across other
          companies&apos; apps or websites.
        </p>

        <Section id="account" title="Account and sign-in">
          <p>
            Clerk provides our sign-in service. When you create an account, we and Clerk
            process your email address, your name and profile picture if you provide them,
            your account ID, and the information needed to keep you signed in. We use this
            to create and secure your account and to connect your data to you.
          </p>
        </Section>

        <Section id="workouts" title="Workouts, training history and gym spaces">
          <p>
            We store the workouts you create or import, your programs and schedule, your
            completed sessions (such as sets, reps, weights, durations and notes), and the
            gym spaces and equipment you add. We use this data to run the app, show your
            history, tailor workouts to your equipment, and sync between your iPhone, your
            Apple Watch and your account.
          </p>
          <p>
            If you connect another service, such as Strava or Garmin, we exchange the
            activity data needed for that connection. You can disconnect it at any time.
          </p>
        </Section>

        <Section id="apple-health" title="Apple Health and HealthKit">
          <p>
            AmakaFlow reads from or writes to Apple Health <strong>only with your
            permission</strong>. You can choose which types of data to allow.
          </p>
          <ul>
            <li>
              <strong>Data we may read:</strong> workouts and routes, heart rate, heart rate
              variability, active energy, and nutrition data.
            </li>
            <li>
              <strong>Data we may write:</strong> completed workouts and related workout
              data, and protein or water entries you log.
            </li>
            <li>
              <strong>How we use it:</strong> to record workouts, show your training and
              recovery, and personalize coaching. Some of it, such as workout heart rate and
              heart rate variability, is stored with your AmakaFlow account to provide these
              features.
            </li>
            <li>
              <strong>AI features:</strong> we ask for your agreement in the app before
              using health data to personalize AI-generated workouts.
            </li>
          </ul>
          <p>
            <strong>
              We never sell HealthKit data, and we never use it for advertising or marketing.
            </strong>{" "}
            We do not share it with advertisers or data brokers. You can change access at any
            time in the Health app or in iPhone Settings.
          </p>
        </Section>

        <Section id="camera" title="Camera, form and rep tracking">
          <p>
            Camera coaching uses QuickPose technology to estimate your body position, count
            reps and give form feedback. Video frames are processed{" "}
            <strong>on your device</strong>. We do not store the video or upload it for
            coaching. Results such as your rep count may be saved with your workout.
          </p>
          <p>
            Importing a workout from a photo works differently. If you choose to photograph or
            select an image of a workout, that image is uploaded so we can read the workout
            from it. You can turn off camera access at any time in iPhone Settings.
          </p>
        </Section>

        <Section id="ai" title="AI features, voice and Coach Voice">
          <ul>
            <li>
              <strong>Workout parsing:</strong> when you import a link, text or image, we
              process that content to turn it into a structured workout.
            </li>
            <li>
              <strong>AI generation and coaching:</strong> we process your requests and
              messages, along with relevant training data such as your goals, history and
              equipment, to create workouts and responses.
            </li>
            <li>
              <strong>Voice input:</strong> if you describe a workout aloud, your speech is
              transcribed on your device or, depending on your transcription setting, by a
              cloud transcription provider.
            </li>
            <li>
              <strong>Coach Voice:</strong> the text of coaching cues may be sent to
              ElevenLabs, a text-to-speech provider, to create spoken audio. We may keep the
              generated audio so it can be reused.
            </li>
          </ul>
          <p>
            Our AI and transcription providers include Anthropic, OpenAI, Deepgram and
            AssemblyAI. AI results can be wrong and are not medical advice.
          </p>
        </Section>

        <Section id="billing" title="Subscriptions and payments">
          <p>
            Apple processes subscriptions bought through the App Store, and RevenueCat helps
            us confirm your subscription status. We receive details such as your plan,
            purchase and renewal status, and an app user ID.{" "}
            <strong>AmakaFlow does not receive or store your payment card number.</strong> You
            can manage or cancel your subscription in your Apple Account settings.
          </p>
        </Section>

        <Section id="website-diagnostics" title="Website sign-ups and diagnostics">
          <p>
            If you join our beta list, we collect your email address, any goal event you
            enter, and the referral code in the link you used, if there is one. We use Sentry
            to receive crash and error reports, and we configure the app to remove details
            such as email addresses, access tokens and health values from those reports.
          </p>
        </Section>

        <Section id="sharing" title="How we share data">
          <p>We share data only in these situations:</p>
          <ul>
            <li>
              With the providers named in this policy, and with our hosting and database
              providers, so they can deliver the features described here.
            </li>
            <li>With services you choose to connect.</li>
            <li>
              When the law requires it, or when needed to protect people, our users or our
              service.
            </li>
          </ul>
        </Section>

        <Section id="your-rights" title="Your rights and choices">
          <p>
            You can edit your profile, disconnect services and change permissions at any time.
            To get a copy of your data, open your profile in the app, choose{" "}
            <strong>Account &amp; data</strong>, then <strong>Export my data</strong>.
            Depending on where you live, you may also have the right to access, correct,
            delete or restrict the use of your data, to object to its use, or to complain to
            your local data protection authority. Email <SupportLink /> to make a request.
          </p>
        </Section>

        <Section id="deletion" title="Deleting your account and data">
          <p>To delete your account in the app:</p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Open your profile and choose <strong>Account &amp; data</strong>.
            </li>
            <li>
              Tap <strong>Delete account</strong>.
            </li>
            <li>
              Tap <strong>Delete permanently</strong> to confirm.
            </li>
          </ol>
          <p>
            If you cannot use the app, email <SupportLink /> from the address on your account
            and ask us to delete it.
          </p>
          <p>
            We keep your data while your account is open. Deleting your account permanently
            removes your profile, workouts, training history and connected-service access from
            our active systems. Backups, diagnostic logs and records held by our providers may
            be kept after that under their own retention schedules, or where the law requires
            it. Deleting your account does not remove data already saved in Apple Health, and
            it does not cancel an App Store subscription. Manage those in the Health app and
            your Apple Account settings.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            If we change this policy, we will post the new version on this page and update the
            effective date.
          </p>
        </Section>

        <Section id="contact" title="Contact us">
          <p>
            For privacy questions or requests, email <SupportLink />.
          </p>
        </Section>
      </main>

      <Footer />
    </>
  );
}
