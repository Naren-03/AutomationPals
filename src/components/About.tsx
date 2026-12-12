import { useState } from 'react';
import { siteConfig, type TeamMemberItem } from '../data/siteConfig';

export function About() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-brand-border bg-brand-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-brand-kicker">About Us</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {siteConfig.about.sectionTitle}
          </h2>
          <p className="mt-4 w-full text-base leading-relaxed text-brand-body">
            {siteConfig.about.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
          {siteConfig.about.members.map((member) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              isFlipped={Boolean(flippedIds[member.id])}
              hasImageError={Boolean(imageErrors[member.id])}
              onToggle={() => toggleFlip(member.id)}
              onImageError={() =>
                setImageErrors((prev) => ({ ...prev, [member.id]: true }))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TeamMemberCardProps {
  member: TeamMemberItem;
  isFlipped: boolean;
  hasImageError: boolean;
  onToggle: () => void;
  onImageError: () => void;
}

function TeamMemberCard({
  member,
  isFlipped,
  hasImageError,
  onToggle,
  onImageError,
}: TeamMemberCardProps) {
  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `Show portrait of ${member.name}`
            : `View background and role details for ${member.name}`
        }
        className="group relative aspect-[4/5] w-full cursor-pointer rounded-2xl text-left [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
      >
        <div
          className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
            isFlipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* Front Face: Clean Team Portrait */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-brand-border bg-brand-elevated [backface-visibility:hidden]">
            {hasImageError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-surface to-brand-accent-tint px-4 text-center">
                <span className="font-display text-3xl font-bold text-brand-kicker">
                  {member.initials}
                </span>
                <span className="mt-2 text-xs font-medium text-brand-muted">
                  {member.name}
                </span>
              </div>
            ) : (
              <img
                src={member.imageUrl}
                alt={`${member.name} — ${member.role}`}
                referrerPolicy="no-referrer"
                onError={onImageError}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            )}
          </div>

          {/* Back Face: Background & Role Details */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-accent/60 bg-brand-elevated p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div>
              <p className="text-xs font-semibold text-brand-kicker">{member.role}</p>
              <h4 className="mt-1 font-display text-lg font-bold text-brand-ink">
                {member.name}
              </h4>

              <p className="mt-4 text-sm leading-relaxed text-brand-body">
                {member.background}
              </p>
            </div>

            <div className="border-t border-brand-border-subtle pt-3.5">
              <p className="text-xs font-medium text-brand-muted">{member.focus}</p>
            </div>
          </div>
        </div>
      </button>

      {/* Always-visible Name and Team Role below image */}
      <div className="mt-4 px-0.5">
        <h3 className="font-display text-base font-semibold tracking-tight text-brand-ink">
          {member.name}
        </h3>
        <p className="mt-0.5 text-sm text-brand-body">{member.role}</p>
      </div>
    </div>
  );
}
