import Attribution from './Attribution';
import Image from 'next/image';
import Link from 'next/link';

const SubFooter = () => {
  return (
    <div className="max-w-302.8 mx-auto my-1.5 flex w-full flex-col justify-between gap-3 p-2 font-bold text-white md:my-3 md:max-w-6xl md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col justify-center gap-2 md:basis-[40%]">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-solid.jpeg"
            alt="Astra agent logo"
            width={300}
            height={300}
            quality={100}
            className={`h-13 w-13.5 rounded md:h-14 md:w-14.5`}
          />
          <p className="text-3xl font-semibold tracking-wide">Astra Agent</p>
        </div>
        <p className="text-white">
          <span className="font-normal tracking-wide whitespace-normal">
            © 2026 Astra Agent. All rights reserved.
          </span>
        </p>

        <Attribution />
      </div>

      <div className="mt-2 font-normal md:basis-[60%]">
        <p className="hidden text-lg md:block">
          <strong>Astra Agent</strong> is an AI SaaS platform for creating
          custom AI assistants, chatting in real time, and boosting productivity
          through voice and smart workflows. Built with modern technologies
          including Next.js, React, WebSocket, MongoDB, Tailwind CSS, and AI
          APIs.
        </p>

        <p className="md:hidden">
          Astra Agent is an AI platform for custom assistants, real-time chat,
          voice features, and smart productivity workflows.
        </p>

        <div className="mt-5 flex flex-row flex-wrap items-center justify-start gap-5 text-sm md:flex-col md:items-start md:gap-2">
          <Link
            href="/privacy-policy"
            className="hover:text-foreground transition-colors"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms-of-service"
            className="hover:text-foreground transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SubFooter;
