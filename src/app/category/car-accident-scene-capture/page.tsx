import type { Metadata } from "next";
import Link from "next/link";
import { CarAccidentFlow } from "@/components/CarAccidentFlow";

export const metadata: Metadata = {
  title: "Car Accident & Scene Capture",
  description:
    "Safety-first roadside capture after a car accident: 911 check, scene video, insurance data, what to say, and a packet you choose to share.",
  alternates: { canonical: "/category/car-accident-scene-capture" },
};

export default function CarAccidentPage() {
  return (
    <>
      <div className="page-wrap" style={{ paddingBottom: 0 }}>
        <p>
          <Link href="/">Home</Link> &gt; Car Accident & Scene Capture
        </p>
        <h1 style={{ fontSize: "1.6rem", marginTop: 0 }}>Car Accident & Scene Capture</h1>
        <p>Category 85 · Worked Example · High-Stakes / Urgent</p>
        </div>
      <CarAccidentFlow />
      <div className="page-wrap" style={{ paddingTop: 0 }}>
        <div className="wingman-card">
          <h2>Three subtopics</h2>
          <div className="subtopic-row">
            <span className="subtopic-dot" aria-hidden="true" />
            Scene video & safety
          </div>
          <div className="subtopic-row">
            <span className="subtopic-dot" aria-hidden="true" />
            Insurance & driver data
          </div>
          <div className="subtopic-row">
            <span className="subtopic-dot" aria-hidden="true" />
            Conversation & what to say
          </div>
        </div>
      </div>
    </>
  );
}
