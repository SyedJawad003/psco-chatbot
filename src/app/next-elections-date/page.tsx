import type { Metadata } from "next";
import { ElectionArchivePage } from "@/components/ElectionArchivePage";

export const metadata: Metadata = {
  title: "Next Elections Date | PSCO",
  description: "PSCO updates for upcoming election dates and timelines.",
};

export default function NextElectionsDatePage() {
  return (
    <ElectionArchivePage
      title="Next Elections Date"
      contentHeading="Next Elections Date"
      eyebrow="Planning · Participation · Transparency"
      variant="next-date"
      paragraphs={[
        "The Pakistan Society of Clinical Oncology (PSCO) conducts its elections on a scheduled basis to ensure smooth leadership transitions and uphold its democratic values. The announcement of the next election date allows members to prepare in advance, ensuring fair participation and equal opportunity for all eligible candidates. By publishing this information transparently, PSCO reaffirms its commitment to accountability and member engagement.",
        "This section will serve as the official space to share the upcoming election date, nomination deadlines, and other key timelines. Keeping members informed ensures active involvement in the electoral process and encourages wider participation. Through structured and timely communication, PSCO aims to strengthen its democratic foundation and inspire members to play an active role in shaping the society’s future.",
      ]}
    />
  );
}
