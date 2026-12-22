import styled from "styled-components";

const whoWeServe = [
  "Expectant and new parents",
  "Children, youth and families",
  "Couples and young adults",
  "Older adults",
  "Caregivers of a parent",
  "Anyone who needs practical help",
  "Partners and supporters",
];

export default function AboutSection() {
  return (
    <AboutWrapper id="about">
      <AboutInner>
        <TopRow>
          <IntroCol>
            <Eyebrow>ABOUT</Eyebrow>
            <SectionHeading>What is The WholeLife Project?</SectionHeading>
            <BodyCopy>
              The WholeLife Project is a Christ-centered initiative of Rhema Christian Ministries that cares for the
              whole person through every season of life. It brings together support RCM already offers with new
              initiatives, and it is open to everyone in the community.
            </BodyCopy>
            <LearnMoreLink href="#life-journey">Learn more about us →</LearnMoreLink>
          </IntroCol>

          <CardsGrid>
            <MissionCard>
              <CardTitle>Our vision</CardTitle>
              <CardText>
                To see every person, every family, and every community flourishing in God&apos;s design for a whole and
                abundant life.
              </CardText>
            </MissionCard>

            <MissionCard>
              <CardTitle>Our mission</CardTitle>
              <CardText>
                To equip individuals, families, and communities with biblical truth, practical resources, meaningful
                relationships, and transformational support through every season of life.
              </CardText>
            </MissionCard>
          </CardsGrid>
        </TopRow>

        <ServeSection>
          <ServeHeading>Who we serve</ServeHeading>
          <ChipsRow>
            {whoWeServe.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </ChipsRow>
        </ServeSection>
      </AboutInner>
    </AboutWrapper>
  );
}

const AboutWrapper = styled.section`
  background: #ffffff;
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const AboutInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const TopRow = styled.div`
  display: flex;
  gap: 48px;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const IntroCol = styled.div`
  flex: 1 1 420px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Eyebrow = styled.span`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--green);
`;

const SectionHeading = styled.h2`
  font-size: clamp(32px, 3.4vw, 48px);
  line-height: 1.15;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const BodyCopy = styled.p`
  font-size: 18px;
  line-height: 28px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0;
`;

const LearnMoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  font-size: 16px;
  font-weight: 700;
  color: var(--green);
  text-decoration: none;
  margin-top: 4px;

  &:hover {
    text-decoration: underline;
    color: var(--green-hover);
  }
`;

const CardsGrid = styled.div`
  flex: 1.1 1 460px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const MissionCard = styled.div`
  background: var(--green-50);
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  line-height: 1.25;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const CardText = styled.p`
  font-size: 16px;
  line-height: 26px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0;
`;

const ServeSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ServeHeading = styled.h3`
  font-size: 24px;
  line-height: 1.25;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const ChipsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  border: 2px solid var(--border);
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 16px;
  font-weight: 600;
  color: var(--navy);
  background: #ffffff;
`;
