export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 px-6 text-center dark:bg-black">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
        Hello, Next.js 👋
      </h1>
      <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
        A simple starter built with Next.js, TypeScript, and Tailwind CSS.
        Edit <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-sm dark:bg-zinc-800">src/app/page.tsx</code> to get started.
      </p>
      <a
        href="https://nextjs.org/docs"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
      >
        Read the docs
      </a>
    </div>
  );
}
