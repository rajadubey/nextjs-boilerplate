"use client";

import Link from "next/link";
import { PATH } from "@/commons/constants/routes";

export default function Page() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold tracking-tight text-center">
          Sign In
        </h1>
        <p className="mt-2 text-center text-sm text-foreground/60">
          Enter your credentials to access your account
        </p>

        <form
          className="mt-8 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Login submitted! (demo only)");
          }}
        >
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-lg border border-foreground/20 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-foreground/50 focus:ring-1 focus:ring-foreground/50 transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              className="w-full rounded-lg border border-foreground/20 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-foreground/50 focus:ring-1 focus:ring-foreground/50 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="mt-2 rounded-lg bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-foreground/50">
          Don&apos;t have an account?{" "}
          <Link
            href={PATH.HOME}
            className="text-foreground font-medium hover:underline"
          >
            Get started
          </Link>
        </p>
      </div>
    </section>
  );
}

