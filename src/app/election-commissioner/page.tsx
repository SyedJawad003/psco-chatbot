import type { Metadata } from "next";
import { ElectionArchivePage } from "@/components/ElectionArchivePage";

export const metadata: Metadata = {
  title: "Election Commissioner | PSCO",
  description: "Learn about the Election Commissioner’s role at PSCO.",
};

export default function ElectionCommissionerPage() {
  return (
    <ElectionArchivePage
        title="Election Commissioner"
        contentHeading="Past Election Commissioner"
      eyebrow="Fairness · Transparency · Trust"
      variant="commissioner"
      paragraphs={[
        "The Election Commissioner of PSCO plays a vital role in ensuring fair, transparent, and democratic elections within the society. Responsible for overseeing the entire electoral process, the commissioner establishes guidelines, verifies eligibility, and ensures equal opportunity for all candidates. By maintaining neutrality and adherence to the society’s constitution, the Election Commissioner safeguards the credibility of PSCO’s leadership selection.",
        "Beyond conducting elections, the commissioner also addresses concerns, resolves disputes, and ensures compliance with electoral rules. This role guarantees that PSCO’s office bearers are chosen through a process rooted in integrity and accountability. Through efficient management and transparency, the Election Commissioner strengthens members’ trust and reinforces the democratic foundation of the society.",
      ]}
    />
  );
}
