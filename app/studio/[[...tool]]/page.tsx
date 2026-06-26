import type { Metadata } from "next";
import { StudioWrapper } from "./StudioWrapper";

export const metadata: Metadata = {
  title: "Ecco Studio CMS",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioWrapper />;
}
