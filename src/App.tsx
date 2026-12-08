import { Globe } from "lucide-react";
import { useState } from "react";

import avatar from "@/assets/avatar.jpg";
import metHomeIcon from "@/assets/met-home-icon.png";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const profiles = [
  { label: "Github", url: "https://github.com/MeTerminator" },
  { label: "QQ", url: "https://qm.qq.com/q/xyR9zhi0dW" },
  { label: "bilibili", url: "https://space.bilibili.com/381828152" },
];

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
            src={avatar}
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
                src={metHomeIcon}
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
              <a className={textLink} key={url} href={url} target="_blank">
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
            <p>
              And welcome to <strong>MeTCloud</strong>. Have a nice day!
            </p>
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
                    className={cn("group block rounded-lg", linkFocus)}
                    href={url}
                    target="_blank"
                  >
                    <Card className="flex-row items-start gap-2.5 rounded-lg border-card-foreground/8 px-3.5 py-3.5 shadow-(--site-card-shadow) group-hover:bg-card-hover group-hover:shadow-(--site-card-hover-shadow) group-focus-visible:bg-card-hover group-focus-visible:shadow-(--site-card-hover-shadow) motion-safe:transition-[background-color,box-shadow] motion-safe:duration-150">
                      <Globe
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      />
                      <div className="grid min-w-0 gap-0.5">
                        <span className="text-sm font-semibold">{title}</span>
                        <span className="truncate text-xs text-muted-foreground">
                          {new URL(url).hostname}
                        </span>
                      </div>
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
