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
  { question: "What age can my child be dedicated?", answer: "[Answer to be confirmed]" },
  { question: "Do we need to be RCM members?", answer: "[Answer to be confirmed]" },
  { question: "Can family and friends attend?", answer: "[Answer to be confirmed]" },
];

export default function BabyDedicationsPage() {
  return (
    <>
      <Meta
        title="Baby Dedications"
        desc="Celebrate your child and commit to raising them in faith, surrounded by family and community."
      />

      <ProgramHero
        badges={[
          { label: "SITTING (0 TO 17)", variant: "navy" },
          { label: "AVAILABLE NOW", variant: "outlinedGreen" },
        ]}
        title="Baby Dedications"
        description="Celebrate your child and commit to raising them in faith, surrounded by family and community."
        ctas={[{ label: "Schedule a dedication", href: "#schedule", variant: "primary" }]}
        photoPlaceholder="[Photo: family at a dedication, shared with permission]"
      />

      <Section $bg="white">
        <Inner>
          <TwoColGrid>
            <ColBlock>
              <SectionHeading>Overview</SectionHeading>
              <RedNote>
                [What a dedication involves, who leads it, where it takes place. Delivered by Rhema Christian
                Ministries.]
              </RedNote>
            </ColBlock>

            <ColBlock>
              <SectionHeading>Requirements</SectionHeading>
              <BulletList>
                <li>[Requirement 1, for example any class or meeting beforehand]</li>
                <li>[Requirement 2]</li>
                <li>[Confirm whether non-members can dedicate a child]</li>
              </BulletList>
            </ColBlock>
          </TwoColGrid>
        </Inner>
      </Section>

      <Section id="schedule" $bg="navy">
        <Inner>
          <SectionHeading $light>Schedule a dedication</SectionHeading>
          <ThreeColGrid>
            <WhiteCard>
              <CardTitle>Online</CardTitle>
              <RedNote>[Booking route: WLP form or Church Center]</RedNote>
            </WhiteCard>

            <WhiteCard>
              <CardTitle>By phone</CardTitle>
              <RedNote>[WLP phone number]</RedNote>
            </WhiteCard>

            <WhiteCard>
              <CardTitle>Dedication dates</CardTitle>
              <RedNote>[How often dedications are held]</RedNote>
            </WhiteCard>
          </ThreeColGrid>
        </Inner>
      </Section>

      <FaqAccordion items={faqItems} background="green50" />

      <Section $bg="white">
        <Inner>
          <SectionHeading>Questions? Contact us</SectionHeading>
          <RedNote>[Contact for baby dedications, phone and email]</RedNote>
          <Link href="/prenatal" passHref legacyBehavior>
            <GreenLink>Expecting? See the Prenatal Support Program →</GreenLink>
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

const BulletList = styled.ul`
  padding-left: 20px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: var(--placeholder-red);
  font-size: 16px;
  line-height: 24px;
  font-weight: 700;
`;

const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const WhiteCard = styled.div`
  background: #ffffff;
  color: var(--navy);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;
