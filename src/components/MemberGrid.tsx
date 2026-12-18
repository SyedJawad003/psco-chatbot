import Image from "next/image";

type Member = {
  name: string;
  role: string;
  image: string;
};

type MemberGridProps = {
  members: Member[];
};

export function MemberGrid({ members }: MemberGridProps) {
  return (
    <div className="member-grid" aria-label="PSCO leadership members">
      {members.map((member) => (
        <article
          className="member-card"
          key={`${member.role}-${member.name}`}
        >
          <div className="member-photo">
            <Image
              src={member.image}
              alt={`${member.name}, ${member.role}`}
              fill
              sizes="(max-width: 600px) 38vw, (max-width: 900px) 28vw, 16vw"
            />
          </div>
          <div className="member-card-copy">
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
