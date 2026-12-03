import { Bus, Cctv, LibraryBig, Monitor, Presentation, Trees, type LucideProps } from "lucide-react";
import type { FacilityIcon as Key } from "@/data/content";

const MAP = { presentation: Presentation, monitor: Monitor, library: LibraryBig, trees: Trees, bus: Bus, cctv: Cctv };

export function FacilityIcon({ name, ...props }: { name: Key } & LucideProps) {
  const Icon = MAP[name];
  return <Icon aria-hidden="true" {...props} />;
}
