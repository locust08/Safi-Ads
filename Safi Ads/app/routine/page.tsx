import type { Metadata } from "next";

import { RoutineFlow } from "@/components/microsite/routine-flow";

export const metadata: Metadata = {
  title: "Safi | The Routine",
  description:
    "A three-step Safi routine for Acne Solutions Soothing Gel Moisturiser.",
};

export default function RoutinePage() {
  return <RoutineFlow />;
}
