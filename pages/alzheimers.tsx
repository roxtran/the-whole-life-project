import Meta from "components/common/meta";
import {
  FaqAccordion,
  GreenLink,
  Inner,
  ProgramHero,
  RedNote,
  Section,
  SectionHeading,
} from "components/programs/ProgramShared";
import Link from "next/link";
import styled from "styled-components";

const faqItems = [
  {
    question: "Who are the sessions for?",
    answer: "[Answer to be confirmed: older adults, caregivers, and whether non-members can join]",
  },
  { question: "Can I attend online?", answer: "[Answer to be confirmed]" },
  { question: "Is there a cost?", answer: "[Answer to be confirmed]" },
  { question: "Can I bring the person I care for?", answer: "[Answer to be confirmed]" },
];

export default function AlzheimersPage() {
  return (
    <>
      <Meta
        title="Alzheimer's Education & Seniors Support"
        desc="Education and support for older adults and the families who care for them. Launching in the coming months."
      />

      <ProgramHero
        badges={[
          { label: "SITTING AGAIN (55+)", variant: "navy" },
          { label: "IN DEVELOPMENT", variant: "gold" },
        ]}
        title="Alzheimer's Education & Seniors Support"
        description="Education and support for older adults and the families who care for them. Launching in the coming months."
        ctas={[
          { label: "Register interest", href: "#register", variant: "primary" },
          { label: "Call us: [WLP phone number]", href: "#contact", variant: "secondary" },
        ]}
        photoPlaceholder="[Photo: older adult with family caregiver, shared with permission]"
      />

      <Section $bg="white">
        <Inner>
          <TwoColGrid>
            <ColBlock>
              <SectionHeading>Overview</SectionHeading>
              <RedNote>
                [Program overview: who it is for, what it offers, when and where, how to join. To be supplied by the
                program owner.]
              </RedNote>
            </ColBlock>

            <ColBlock>
              <SectionHeading>Educational sessions</SectionHeading>
              <SessionsStack>
                <SessionCard>
                  <SessionTitle>Alzheimer&apos;s and dementia awareness</SessionTitle>
                  <RedNote>[Session format, in person or online]</RedNote>
                </SessionCard>
                <SessionCard>
                  <SessionTitle>Health and wellness</SessionTitle>
                  <RedNote>[Session format, in person or online]</RedNote>
                </SessionCard>
                <SessionCard>
                  <RedNote>[Additional sessions, if confirmed]</RedNote>
                </SessionCard>
              </SessionsStack>
            </ColBlock>
          </TwoColGrid>
        </Inner>
      </Section>

      <Section id="register" $bg="white">
        <Inner>
          <SectionHeading>Registration: choose what suits you</SectionHeading>
          <ThreeColGrid>
            <RegCard $highlighted>
              <CardTitle>Online</CardTitle>
              <CardCopy>Short form, about 3 minutes.</CardCopy>
              <GreenLink href="#contact">Start registration →</GreenLink>
            </RegCard>

            <RegCard>
              <CardTitle>By phone</CardTitle>
              <CardCopy>Call and we will register you.</CardCopy>
              <RedNote>[WLP phone number]</RedNote>
            </RegCard>

            <RegCard>
              <CardTitle>In person</CardTitle>
              <CardCopy>Visit us during office hours.</CardCopy>
              <RedNote>[Office address and hours]</RedNote>
            </RegCard>
          </ThreeColGrid>

          <PrivacyNote>
            Dementia enquiries are sensitive. We collect only what is needed and keep it separate from church membership
            records. <InlineRed>[Approved privacy wording]</InlineRed>
          </PrivacyNote>
        </Inner>
      </Section>

      <Section $bg="white">
        <Inner>
          <ResourcesHeader>
            <SectionHeading>Resources for caregivers</SectionHeading>
            <PrintButton type="button" onClick={() => window.print()}>
              Print this page
            </PrintButton>
          </ResourcesHeader>
          <ResourcesList>
            <RedNote>[Caregiver resource 1]</RedNote>
            <RedNote>[Caregiver resource 2]</RedNote>
            <RedNote>[Caregiver resource 3]</RedNote>
          </ResourcesList>
        </Inner>
      </Section>

      <FaqAccordion items={faqItems} background="green50" />

      <Section id="contact" $bg="white">
        <Inner>
          <SectionHeading>Contact the program team</SectionHeading>
          <RedNote>[Program contact name, phone and email]</RedNote>
          <Link href="/#life-journey" passHref legacyBehavior>
            <GreenLink>See all programs for Sitting Again (55+) →</GreenLink>
          </Link>
        </Inner>
      </Section>
    </>
  );
}

const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px;
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const ColBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SessionsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SessionCard = styled.div`
  background: var(--navy-50);
  border-radius: 20px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const SessionTitle = styled.h3`
  font-size: 20px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const RegCard = styled.div<{ $highlighted?: boolean }>`
  background: #ffffff;
  border: 2px solid ${({ $highlighted }) => ($highlighted ? "var(--green)" : "var(--border)")};
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const CardCopy = styled.p`
  font-size: 16px;
  line-height: 24px;
  color: var(--body-grey);
  margin: 0;
`;

const PrivacyNote = styled.p`
  font-size: 15px;
  line-height: 24px;
  color: var(--body-grey);
  margin: 0;
`;

const InlineRed = styled.span`
  color: var(--placeholder-red);
  font-weight: 700;
`;

const ResourcesHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const PrintButton = styled.button`
  min-height: 44px;
  padding: 0 20px;
  background: #ffffff;
  border: 2px solid var(--navy);
  color: var(--navy);
  border-radius: 12px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: var(--navy-50);
  }
`;

const ResourcesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
