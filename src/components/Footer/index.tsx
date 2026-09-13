import Link from "next/link";
import { PATH } from "@/commons/constants/routes";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-foreground/10 bg-background">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-foreground/50">
            &copy; {new Date().getFullYear()} Boilerplate. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link
                href={PATH.ABOUT}
                className="text-sm text-foreground/50 hover:text-foreground transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href={PATH.CONTACT}
                className="text-sm text-foreground/50 hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

