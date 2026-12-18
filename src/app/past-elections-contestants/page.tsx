import type { Metadata } from "next";
import { ElectionArchivePage } from "@/components/ElectionArchivePage";

export const metadata: Metadata = {
  title: "Past Elections Contestants | PSCO",
  description: "Learn about the archive of PSCO past election contestants.",
};

export default function PastElectionsContestantsPage() {
  return (
    <ElectionArchivePage
      title="Past Elections Contestants"
      contentHeading="Past Elections Contestants"
      eyebrow="Participation · Service · Leadership"
      variant="contestants"
      paragraphs={[
        "PSCO acknowledges the dedication of all members who step forward as contestants in its elections. Each candidate brings unique experience, vision, and commitment to the advancement of oncology in Pakistan. By contesting elections, these professionals demonstrate their willingness to take on leadership roles and contribute actively to the society’s mission. Highlighting past contestants reflects the spirit of participation and recognizes the diverse voices shaping PSCO’s journey.",
        "This section serves as an archive to showcase the names and contributions of those who have contested in previous elections. It provides transparency in the electoral process and preserves the legacy of members who sought to lead. By honoring past contestants, PSCO encourages future generations of oncologists to engage with confidence, fostering a culture of inclusivity, healthy competition, and shared responsibility in strengthening the society.",
      ]}
    />
  );
}
