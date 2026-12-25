import { useEffect, useState, type CSSProperties } from "react";

/** Wait in seconds, jump height and tilt of each letter. Uneven on purpose, like beans in the drum. */
const letters = [
  { char: "K", wait: 0, jump: "-7%", tilt: "-5deg" },
  { char: "o", wait: 0.13, jump: "-12%", tilt: "7deg" },
  { char: "b", wait: 0.07, jump: "-5%", tilt: "-3deg" },
  { char: "o", wait: 0.24, jump: "-14%", tilt: "-8deg" },
  { char: "l", wait: 0.18, jump: "-6%", tilt: "4deg" },
  { char: "t", wait: 0.31, jump: "-10%", tilt: "6deg" },
];

let cracked = false;

/** The giant name. Its letters pop up once per visit. */
export function Wordmark() {
  const [quiet] = useState(() => cracked);
  useEffect(() => {
    cracked = true;
  }, []);

  return (
    <div
      role="img"
      aria-label="Kobolt"
      className="flex justify-center pr-[0.06em] font-display text-[min(35.4vw,466px)] leading-[0.84] font-semibold tracking-[-0.06em] text-cobalt select-none md:text-[min(32.4vw,466px)]"
    >
      {letters.map(({ char, wait, jump, tilt }, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`inline-block origin-bottom first:-mr-[0.0367em] ${quiet ? "" : "crack"}`}
          style={{ "--wait": `${wait}s`, "--jump": jump, "--tilt": tilt } as CSSProperties}
        >
          {char}
        </span>
      ))}
    </div>
  );
}
