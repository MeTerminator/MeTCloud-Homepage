import { useState } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const profiles = [{ label: "Github", url: "https://github.com/MeTerminator" }];

const sites = [
  { title: "Clipbox", url: "https://box.mett.top/" },
  { title: "Files", url: "https://files.mett.top/" },
];

const linkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring";
const textLink = cn(
  "text-muted-foreground underline decoration-link-underline underline-offset-3 hover:text-foreground",
  linkFocus,
);

function getGreeting(hour: number) {
  if (hour < 5 || hour >= 22) return "Hey, night owl!";
  if (hour < 12) return "Good morning!";
  if (hour < 18) return "Good afternoon!";
  return "Good evening!";
}

function ProfileImage({
  src,
  size,
  className,
  imageClassName,
}: {
  src: string;
  size: number;
  className: string;
  imageClassName: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );

  return (
    <span
      className={cn(
        "overflow-hidden",
        status !== "loaded" && "bg-card-hover",
        status === "loading" && "motion-safe:image-shimmer",
        className,
      )}
    >
      <img
        className={cn(
          "block aspect-square",
          imageClassName,
          status !== "loaded" && "opacity-0",
        )}
        src={src}
        crossOrigin="anonymous"
        alt=""
        width={size}
        height={size}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("failed")}
      />
    </span>
  );
}

export function App() {
  const today = new Date();
  const year = String(today.getFullYear()).padStart(4, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return (
    <main className="mx-auto max-w-384 px-[clamp(28px,8.125vw,104px)] pt-16 pb-18">
      <div
        className="mb-6 text-[40px]/[48px] min-[681px]:mb-9.5"
        aria-hidden="true"
      >
        👋
      </div>

      <div className="grid grid-cols-1 gap-y-10 min-[681px]:grid-cols-[112px_minmax(0,1fr)] min-[681px]:gap-x-[clamp(32px,4.8vw,62px)]">
        <aside aria-label="Profile">
          <ProfileImage
            className="block w-fit rounded-full"
            imageClassName="object-cover"
            src="https://met6.top/res/avatar_QQ3578235616.jpg"
            size={112}
          />
          <h1 className="mt-4 font-bold">MeT</h1>
          <h1 className="mt-4">
            <span className="mr-2" aria-hidden="true">
              🐾
            </span>
            Developer
          </h1>
          <h1 className="mt-4">
            <a className={textLink} href="https://met6.top/" target="_blank">
              <ProfileImage
                className="relative -top-0.5 mr-2 inline-block rounded-sm align-middle"
                imageClassName="object-contain"
                src="https://met6.top/res/favicon.ico"
                size={16}
              />
              Met6.top
            </a>
          </h1>
          <blockquote className="mt-4 border-l-3 border-foreground pr-3 pl-5.5">
            Stay Hungry. Stay Foolish.
          </blockquote>
          <hr className="mt-3.5 border-border" />

          <nav
            className="mt-4 flex flex-wrap gap-x-4 gap-y-2 min-[681px]:mt-33 min-[681px]:grid min-[681px]:justify-items-start min-[681px]:gap-1.5"
            aria-label="Personal links"
          >
            {profiles.map(({ label, url }) => (
              <a className={textLink} key={url} href={url}>
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-[681px]:pt-10 lg:pr-4">
          <div className="space-y-2">
            <p>
              <strong>{getGreeting(today.getHours())}</strong>
            </p>
            <p>Here’s to a day full of good energy!</p>
          </div>

          <section
            className="mt-8 min-[681px]:mt-12.5"
            aria-labelledby="sites-heading"
          >
            <h2
              id="sites-heading"
              className="mb-4.5 ml-1 text-2xl/[35px] font-bold tracking-tight"
            >
              Sites
            </h2>
            <ul className="grid grid-cols-1 gap-3.5 min-[461px]:grid-cols-2 lg:grid-cols-3">
              {sites.map(({ title, url }) => (
                <li key={url}>
                  <a
                    className={cn("group block rounded-[10px]", linkFocus)}
                    href={url}
                  >
                    <Card className="gap-1 rounded-[10px] px-4 py-3.5 shadow-none group-hover:bg-card-hover group-focus-visible:bg-card-hover">
                      <span className="font-semibold">{title}</span>
                      <span className="text-sm text-muted-foreground">
                        {new URL(url).hostname}
                      </span>
                    </Card>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <footer className="mt-16 text-muted-foreground">
        <time dateTime={`${year}-${month}-${day}`}>
          {`${year}/${month}/${day}`}
        </time>
      </footer>
    </main>
  );
}
