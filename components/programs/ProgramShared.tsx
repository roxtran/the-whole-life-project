import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";

export type BadgeVariant = "navy" | "gold" | "outlinedGreen";

export interface HeroBadge {
  label: string;
  variant: BadgeVariant;
}

export interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

interface ProgramHeroProps {
  badges: HeroBadge[];
  title: string;
  description: string;
  ctas?: HeroCta[];
  photoPlaceholder?: string;
  subNote?: React.ReactNode;
}

export function ProgramHero({ badges, title, description, ctas, photoPlaceholder, subNote }: ProgramHeroProps) {
  return (
    <HeroSection>
      <HeroInner>
        <HeroContent $fullWidth={!photoPlaceholder}>
          <Link href="/#initiatives" passHref legacyBehavior>
            <BackLink>← All programs</BackLink>
          </Link>

          <BadgesRow>
            {badges.map((badge) => (
              <Badge key={badge.label} $variant={badge.variant}>
                {badge.label}
              </Badge>
            ))}
          </BadgesRow>

          <HeroH1>{title}</HeroH1>
          <HeroDesc>{description}</HeroDesc>

          {subNote && <SubNote>{subNote}</SubNote>}

          {ctas && ctas.length > 0 && (
            <CtaRow>
              {ctas.map((cta) =>
                cta.variant === "primary" ? (
                  <PrimaryBtn key={cta.label} href={cta.href}>
                    {cta.label}
                  </PrimaryBtn>
                ) : (
                  <SecondaryBtn key={cta.label} href={cta.href}>
                    {cta.label}
                  </SecondaryBtn>
                ),
              )}
            </CtaRow>
          )}
        </HeroContent>

        {photoPlaceholder && (
          <HeroMediaCol>
            <HeroPhotoPlaceholder>{photoPlaceholder}</HeroPhotoPlaceholder>
          </HeroMediaCol>
        )}
      </HeroInner>
    </HeroSection>
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  background?: "white" | "green50";
}

export function FaqAccordion({ items, background = "green50" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" $bg={background}>
      <Inner>
        <SectionHeading>Frequently asked questions</SectionHeading>
        <AccordionList>
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <AccordionCard key={item.question}>
                <AccordionTrigger
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <PlusMinus aria-hidden="true">{isOpen ? "−" : "+"}</PlusMinus>
                </AccordionTrigger>
                {isOpen && (
                  <AccordionPanel>
                    <RedNote>{item.answer}</RedNote>
                  </AccordionPanel>
                )}
              </AccordionCard>
            );
          })}
        </AccordionList>
      </Inner>
    </Section>
  );
}

const HeroSection = styled.section`
  background: var(--green-50);
  padding: 64px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 48px 24px;
  }
`;

const HeroInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 48px;
  flex-wrap: wrap;
`;

const HeroContent = styled.div<{ $fullWidth?: boolean }>`
  flex: 1 1 ${({ $fullWidth }) => ($fullWidth ? "100%" : "480px")};
  max-width: ${({ $fullWidth }) => ($fullWidth ? "760px" : "none")};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
`;

const BackLink = styled.a`
  font-size: 16px;
  font-weight: 700;
  color: var(--green);
  text-decoration: none;

  &:hover {
    color: var(--green-hover);
    text-decoration: underline;
  }
`;

const BadgesRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const Badge = styled.span<{ $variant: BadgeVariant }>`
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: ${({ $variant }) =>
    $variant === "navy" ? "var(--navy)" : $variant === "gold" ? "var(--gold)" : "#ffffff"};
  color: ${({ $variant }) =>
    $variant === "navy" ? "#ffffff" : $variant === "gold" ? "var(--navy)" : "var(--green)"};
  border: ${({ $variant }) => ($variant === "outlinedGreen" ? "2px solid var(--green)" : "none")};
`;

const HeroH1 = styled.h1`
  font-size: clamp(36px, 4.5vw, 56px);
  line-height: 1.12;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const HeroDesc = styled.p`
  font-size: 20px;
  line-height: 32px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0;
`;

const SubNote = styled.div`
  font-size: 16px;
  line-height: 26px;
  font-weight: 600;
  color: var(--navy);
`;

const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 4px;
`;

export const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 26px;
  background: var(--green);
  color: #ffffff;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: var(--green-hover);
    color: #ffffff;
    transform: translateY(-1px);
  }
`;

export const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 26px;
  background: #ffffff;
  border: 2px solid var(--green);
  color: var(--green);
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease;

  &:hover {
    background: #dfeee2;
    color: var(--green-hover);
  }
`;

const HeroMediaCol = styled.div`
  flex: 1 1 420px;
  display: flex;
`;

const HeroPhotoPlaceholder = styled.div`
  width: 100%;
  min-height: 360px;
  background: #ffffff;
  border: 3px dashed var(--placeholder-red);
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
  font-size: 16px;
  font-weight: 700;
  color: var(--placeholder-red);
`;

export const Section = styled.section<{ $bg?: "white" | "navy" | "navy50" | "green50" | "gold50" }>`
  background: ${({ $bg }) => {
    switch ($bg) {
      case "navy":
        return "var(--navy)";
      case "navy50":
        return "var(--navy-50)";
      case "green50":
        return "var(--green-50)";
      case "gold50":
        return "var(--gold-50)";
      default:
        return "#ffffff";
    }
  }};
  color: ${({ $bg }) => ($bg === "navy" ? "#ffffff" : "var(--body-grey)")};
  padding: 72px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 56px 24px;
  }
`;

export const Inner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

export const SectionHeading = styled.h2<{ $light?: boolean }>`
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.18;
  font-weight: 800;
  color: ${({ $light }) => ($light ? "#ffffff" : "var(--navy)")};
  padding: 0;
  margin: 0;
`;

export const RedNote = styled.p<{ $light?: boolean }>`
  font-size: 16px;
  line-height: 26px;
  font-weight: 700;
  color: ${({ $light }) => ($light ? "var(--placeholder-red-light)" : "var(--placeholder-red)")};
  margin: 0;
`;

export const GreenLink = styled.a`
  display: inline-flex;
  align-items: center;
  font-size: 16px;
  font-weight: 700;
  color: var(--green);
  text-decoration: none;

  &:hover {
    color: var(--green-hover);
    text-decoration: underline;
  }
`;

const AccordionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const AccordionCard = styled.div`
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
`;

const AccordionTrigger = styled.button`
  width: 100%;
  background: transparent;
  border: none;
  padding: 22px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  text-align: left;
  font-family: inherit;
  font-size: 18px;
  font-weight: 700;
  color: var(--navy);
  cursor: pointer;

  &:hover {
    color: var(--green);
  }
`;

const PlusMinus = styled.span`
  font-size: 24px;
  font-weight: 700;
  color: var(--green);
  line-height: 1;
  flex-shrink: 0;
`;

const AccordionPanel = styled.div`
  padding: 0 24px 22px;
`;
