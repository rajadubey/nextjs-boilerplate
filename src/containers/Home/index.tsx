import Link from "next/link";
import Button from "@/components/Button";
import { PATH } from "@/commons/constants/routes";

export default function Home() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Build faster with
        <br />
        <span className="text-foreground/70">Next.js Boilerplate</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-foreground/60">
        A production-ready starter template with routing, layouts, and
        components &mdash; everything you need to ship your next project.
      </p>
      <div className="mt-10 flex gap-4">
        <Link href={PATH.DASHBOARD}>
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href={PATH.ABOUT}>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </Link>
      </div>
    </section>
  );
}

