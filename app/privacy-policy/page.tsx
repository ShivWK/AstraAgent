import { sections } from '@/utils/privacyPolicies';

export const metadata = {
  title: 'Privacy Policy | Astra Agent',
  description:
    'Learn how Astra Agent collects, uses, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen px-5 pt-20 pb-16">
      <article className="mx-auto max-w-3xl">
        <p className="text-primary mb-3 text-lg font-semibold tracking-widest uppercase">
          Astra Agent
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-black dark:text-gray-200">
          Last updated: December 27, 2026
        </p>

        <p className="mt-8 leading-8 text-black dark:text-gray-200">
          Your privacy matters to us. This Privacy Policy explains how Astra
          Agent collects, uses, stores, and shares information when you access
          or use our services.
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-lg font-semibold tracking-tight sm:text-xl">
                {section.title}
              </h2>

              <ul className="space-y-3">
                {section.content.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-7 text-black sm:text-base dark:text-gray-200"
                  >
                    <span className="bg-primary mt-3 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="border-border mt-14 border-t border-t-gray-800 pt-6 dark:border-t-gray-300">
          <p className="text-sm text-black dark:text-gray-200">
            © {new Date().getFullYear()} Astra Agent. All rights reserved.
          </p>
        </div>
      </article>
    </main>
  );
}
