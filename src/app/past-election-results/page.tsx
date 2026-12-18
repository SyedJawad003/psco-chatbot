import type { Metadata } from "next";
import { ElectionArchivePage } from "@/components/ElectionArchivePage";

export const metadata: Metadata = {
  title: "Past Election Results | PSCO",
  description: "Explore the PSCO archive of past election results.",
};

export default function PastElectionResultsPage() {
  return (
    <ElectionArchivePage
      title="Past Election Results"
      contentHeading="Past Election Results"
      eyebrow="A record of representation"
      variant="results"
      paragraphs={[
        "The Pakistan Society of Clinical Oncology (PSCO) believes in transparency and accountability, which is why details of past elections are preserved and shared with members. Documenting these results highlights the society’s democratic values and ensures that leadership transitions are conducted fairly and openly. By maintaining a clear record of elected officials, PSCO strengthens trust among its members and promotes an inclusive culture where every vote counts.",
        "The archive of past election results also serves as a historical record of the society’s growth and leadership journey. It showcases the diversity of professionals who have taken on key roles and contributed to advancing oncology in Pakistan. This continuity helps members understand the society’s direction, recognize the efforts of past leaders, and draw inspiration for future contributions.",
      ]}
    />
  );
}
