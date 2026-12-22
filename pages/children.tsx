import Meta from "components/common/meta";
import { GreenLink, Inner, ProgramHero, RedNote, Section, SectionHeading } from "components/programs/ProgramShared";
import Link from "next/link";
import styled from "styled-components";

export default function ChildrenPage() {
  return (
    <>
      <Meta
        title="Children & Family Programs"
        desc="Programs for children, youth and families, including holiday programs. Details will be shared in the coming months."
      />

      <ProgramHero
        badges={[
          { label: "SITTING (0 TO 17)", variant: "navy" },
          { label: "COMING SOON", variant: "gold" },
        ]}
        title="Children & Family Programs"
        description="Programs for children, youth and families, including holiday programs. Details will be shared in the coming months."
        ctas={[{ label: "Notify me", href: "#register", variant: "primary" }]}
        photoPlaceholder="[Photo: children learning, shared with signed parental permission]"
      />

      <Section $bg="white">
        <Inner>
          <SectionHeading>Overview</SectionHeading>
          <RedNote>
            [Overview to be supplied. Confirm which existing RCM children&apos;s, youth and family ministries are
            included here.]
          </RedNote>
        </Inner>
      </Section>

      <Section $bg="navy50">
        <Inner>
          <SectionHeading>Upcoming programs</SectionHeading>
          <TwoColGrid>
            <ProgramBox>
              <ProgramTitle>March Break programs</ProgramTitle>
              <RedNote>[Ages, format, location]</RedNote>
              <ProgramCopy>Dates will be announced in the coming months.</ProgramCopy>
            </ProgramBox>

            <ProgramBox>
              <ProgramTitle>Summer programs</ProgramTitle>
              <RedNote>[Ages, format, location]</RedNote>
              <ProgramCopy>Dates will be announced in the coming months.</ProgramCopy>
            </ProgramBox>
          </TwoColGrid>

          <EmptyBanner>
            Empty state: No active programs are currently scheduled. Check back soon.
          </EmptyBanner>
        </Inner>
      </Section>

      <Section id="register" $bg="white">
        <Inner>
          <SectionHeading>Registration</SectionHeading>
          <BodyCopy>
            Register online, by phone or in person. A parent or guardian completes every registration.
          </BodyCopy>
          <RedNote>[Registration route: WLP form or Church Center]</RedNote>
          <RedNote>[Child safety and consent wording]</RedNote>
        </Inner>
      </Section>

      <Section $bg="green50">
        <Inner>
          <SectionHeading>Resources</SectionHeading>
          <RedNote>[Family resource 1]</RedNote>
          <RedNote>[Family resource 2]</RedNote>
          <Link href="/#life-journey" passHref legacyBehavior>
            <GreenLink>See all programs for Sitting (0 to 17) →</GreenLink>
          </Link>
        </Inner>
      </Section>
    </>
  );
}

const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProgramBox = styled.div`
  background: #ffffff;
  border-radius: 24px;
  padding: 28px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ProgramTitle = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const ProgramCopy = styled.p`
  font-size: 16px;
  line-height: 24px;
  color: var(--body-grey);
  margin: 0;
`;

const EmptyBanner = styled.div`
  background: #ffffff;
  border: 2px dashed var(--border-input);
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: var(--body-grey);
`;

const BodyCopy = styled.p`
  font-size: 18px;
  line-height: 28px;
  color: var(--body-grey);
  margin: 0;
`;
