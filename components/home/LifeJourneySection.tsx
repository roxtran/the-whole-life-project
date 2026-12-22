import Link from "next/link";
import paths from "paths";
import { useState } from "react";
import styled from "styled-components";

interface StageProgram {
  label: string;
  href: string;
}

interface StageInfo {
  id: string;
  step: number;
  title: string;
  ageRange: string;
  summary: string;
  detailDescription: string;
  programs: StageProgram[];
}

const stages: StageInfo[] = [
  {
    id: "sitting",
    step: 1,
    title: "Sitting",
    ageRange: "0 to 17",
    summary: "Children, youth and family support",
    detailDescription: "Support for children, youth and the families raising them.",
    programs: [
      { label: "Children & Family Programs →", href: paths.children },
      { label: "Baby Dedications →", href: paths.babyDedications },
    ],
  },
  {
    id: "standing",
    step: 2,
    title: "Standing",
    ageRange: "18 to 54",
    summary: "Young adults, parents, couples and working professionals",
    detailDescription: "Supporting adults, families, marriages, caregivers and community wellness.",
    programs: [
      { label: "Prenatal Support Program →", href: paths.prenatal },
      { label: "Weddings & Life Events →", href: paths.weddings },
    ],
  },
  {
    id: "sitting-again",
    step: 3,
    title: "Sitting Again",
    ageRange: "55+",
    summary: "Seniors, wellness, caregiver support and community programs",
    detailDescription: "Support for older adults, their wellness, and the people who care for them.",
    programs: [{ label: "Alzheimer's Education & Seniors Support →", href: paths.alzheimers }],
  },
];

export default function LifeJourneySection() {
  const [activeStageId, setActiveStageId] = useState<string>("standing");
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[1];

  return (
    <JourneyWrapper id="life-journey">
      <JourneyInner>
        <HeaderBlock>
          <Eyebrow>LIFE JOURNEY FRAMEWORK</Eyebrow>
          <SectionHeading>Find support for your season</SectionHeading>
          <Subtitle>Life is a journey, not a list of programs. Choose a stage to see what is available.</Subtitle>
        </HeaderBlock>

        <StagesContainer>
          <ConnectorLine aria-hidden="true" />
          <StagesGrid role="tablist" aria-label="Life Journey Stages">
            {stages.map((stage) => {
              const isActive = stage.id === activeStage.id;
              return (
                <StageButton
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  $active={isActive}
                  onClick={() => setActiveStageId(stage.id)}
                >
                  <StepCircle $active={isActive}>{stage.step}</StepCircle>
                  <StageTitle>{stage.title}</StageTitle>
                  <StageAge>{stage.ageRange}</StageAge>
                  <StageSummary>{stage.summary}</StageSummary>
                </StageButton>
              );
            })}
          </StagesGrid>
        </StagesContainer>

        <EventsBlock id="events">
          <EventsHeading>Upcoming events</EventsHeading>
          <EventsEmptyBox>
            <EventsEmptyTitle>Upcoming events will be announced shortly.</EventsEmptyTitle>
            <EventsEmptySubtext>
              Empty state. Event cards (date, time, location, online link, register) replace this once dates are
              confirmed.
            </EventsEmptySubtext>
          </EventsEmptyBox>
        </EventsBlock>

        <DetailPanel role="tabpanel" aria-label={activeStage.title}>
          <DetailLeft>
            <DetailEyebrow>
              {activeStage.title} ({activeStage.ageRange})
            </DetailEyebrow>
            <DetailDescription>{activeStage.detailDescription}</DetailDescription>
            <ReviewNote>[Confirm stage descriptions and which programs sit under each stage]</ReviewNote>
          </DetailLeft>

          <DetailRight>
            <ProgramsLabel>AVAILABLE IN THIS SEASON</ProgramsLabel>
            <ProgramPills>
              {activeStage.programs.map((prog) => (
                <Link key={prog.label} href={prog.href} passHref legacyBehavior>
                  <ProgramPill>{prog.label}</ProgramPill>
                </Link>
              ))}
            </ProgramPills>
          </DetailRight>
        </DetailPanel>
      </JourneyInner>
    </JourneyWrapper>
  );
}

const JourneyWrapper = styled.section`
  background: var(--navy);
  color: #ffffff;
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const JourneyInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 720px;
`;

const Eyebrow = styled.span`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold);
`;

const SectionHeading = styled.h2`
  font-size: clamp(32px, 3.4vw, 48px);
  line-height: 1.15;
  font-weight: 800;
  color: #ffffff;
  padding: 0;
  margin: 0;
`;

const Subtitle = styled.p`
  font-size: 18px;
  line-height: 28px;
  font-weight: 500;
  color: var(--border);
  margin: 0;
`;

const StagesContainer = styled.div`
  position: relative;
`;

const ConnectorLine = styled.div`
  position: absolute;
  top: 44px;
  left: 16%;
  right: 16%;
  height: 4px;
  background: var(--gold);
  z-index: 0;

  @media (max-width: 820px) {
    display: none;
  }
`;

const StagesGrid = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const StageButton = styled.button<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 20px 24px 28px;
  border-radius: 24px;
  cursor: pointer;
  font-family: inherit;
  border: 2px solid ${({ $active }) => ($active ? "var(--gold)" : "transparent")};
  background: ${({ $active }) => ($active ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.02)")};
  color: #ffffff;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    transform: translateY(-2px);
  }
`;

const StepCircle = styled.span<{ $active: boolean }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  background: ${({ $active }) => ($active ? "var(--gold)" : "var(--navy)")};
  color: ${({ $active }) => ($active ? "var(--navy)" : "var(--gold)")};
  border: 3px solid var(--gold);
`;

const StageTitle = styled.span`
  font-size: 24px;
  font-weight: 800;
  color: #ffffff;
  margin-top: 4px;
`;

const StageAge = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: var(--gold);
`;

const StageSummary = styled.span`
  font-size: 15px;
  line-height: 22px;
  font-weight: 500;
  color: var(--border);
`;

const EventsBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const EventsHeading = styled.h2`
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.2;
  font-weight: 800;
  color: #ffffff;
  padding: 0;
  margin: 0;
`;

const EventsEmptyBox = styled.div`
  border: 2px dashed var(--gold);
  border-radius: 24px;
  padding: 40px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.03);
`;

const EventsEmptyTitle = styled.p`
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
`;

const EventsEmptySubtext = styled.p`
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
  color: var(--border);
  max-width: 640px;
  margin: 0;
`;

const DetailPanel = styled.div`
  background: #ffffff;
  color: var(--navy);
  border-radius: 32px;
  padding: 32px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
  flex-wrap: wrap;
`;

const DetailLeft = styled.div`
  flex: 1 1 380px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DetailEyebrow = styled.h3`
  font-size: 24px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const DetailDescription = styled.p`
  font-size: 18px;
  line-height: 28px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0;
`;

const ReviewNote = styled.p`
  font-size: 14px;
  font-weight: 700;
  color: var(--placeholder-red);
  margin: 4px 0 0;
`;

const DetailRight = styled.div`
  flex: 1 1 340px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ProgramsLabel = styled.span`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--green);
`;

const ProgramPills = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ProgramPill = styled.a`
  display: flex;
  align-items: center;
  min-height: 56px;
  padding: 0 20px;
  border-radius: 12px;
  background: var(--green-50);
  color: var(--green);
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: #dfeee2;
    color: var(--green-hover);
    transform: translateX(2px);
  }
`;
