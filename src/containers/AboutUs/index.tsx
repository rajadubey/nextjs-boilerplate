export default function AboutUs() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">About Us</h1>
      <p className="mt-4 text-lg text-foreground/60">
        We&rsquo;re building tools that help developers ship faster and with
        more confidence.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {[
          {
            title: "Our Mission",
            description:
              "To provide developers with a clean, scalable starting point so they can focus on what matters — building great products.",
          },
          {
            title: "Our Stack",
            description:
              "Next.js, React, TypeScript, and Tailwind CSS — a modern stack chosen for performance, developer experience, and scalability.",
          },
          {
            title: "Open Source",
            description:
              "This boilerplate is open source. Fork it, customize it, and make it yours. Contributions are always welcome.",
          },
          {
            title: "Community",
            description:
              "Join a growing community of developers who use this boilerplate to launch projects, learn, and share ideas.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-foreground/10 p-6"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-foreground/60">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

