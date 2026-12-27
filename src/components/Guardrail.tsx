import { GUARDRAIL } from "@/lib/site";

export function Guardrail({ extra }: { extra?: string }) {
  return (
    <p className="guardrail" role="note">
      {GUARDRAIL}
      {extra ? ` ${extra}` : ""}
    </p>
  );
}
