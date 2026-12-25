import Image from "next/image";

/** The company logo. `auto` follows the header: the dark version over photographs, the light one on pale backgrounds. */
export function Logo({ name, on }: { name: string; on: "auto" | "dark" }) {
  const file = (tone: "light" | "dark", alt: string) => <Image src={`/logo/${tone}.webp`} alt={alt} width={640} height={201} unoptimized loading="eager" className={`logo-${tone}`} />;
  return <span className={`logo ${on}`}>{on === "auto" && file("light", name)}{file("dark", on === "auto" ? "" : name)}</span>;
}
