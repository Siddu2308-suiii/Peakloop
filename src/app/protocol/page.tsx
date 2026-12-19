import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProtocolExperience } from "@/components/ProtocolExperience";

export const metadata: Metadata = {
  title: "Protocol Breakdown",
  description:
    "Explore the four connected operational stages behind the PeakLoop growth engine.",
  alternates: { canonical: "/protocol" },
};

export default function ProtocolPage() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <ProtocolExperience />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
