import { PlanCircle } from "@/components/plan-circle";
import { PlanCircleCustom } from "@/components/plan-circle-custom";

export default function Task1() {
  return (
    <div className="flex items-center justify-center gap-8 min-h-[calc(100vh-4rem)]">
      <PlanCircle />
      <PlanCircleCustom />
    </div>
  );
}
