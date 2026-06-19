import type { Camp } from "@/lib/camps";
import CampCard from "./CampCard";

export default function CampsGrid({ camps }: { camps: Camp[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {camps.map((c) => (
        <CampCard key={c.id} camp={c} />
      ))}
    </div>
  );
}
