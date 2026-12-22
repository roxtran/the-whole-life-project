import styled from "styled-components";

export default function HeroSection() {
  return (
    <HeroWrapper id="hero">
      <HeroInner>
        <LeftColumn>
          <TagPill>
            <GoldDot aria-hidden="true" />
            <span>PERSON. FAMILY. COMMUNITY.</span>
          </TagPill>

          <HeroHeading>Supporting Every Season of Life</HeroHeading>

          <LeadCopy>
            Caring for the whole person spiritually, emotionally, physically and practically, at every stage of life.
            Open to everyone in our community, in person and online.
          </LeadCopy>

          <CtaRow>
            <PrimaryButton href="#initiatives">Explore Programs →</PrimaryButton>
            <SecondaryButton href="#get-involved">Get Involved</SecondaryButton>
            <TextLink href="#contact">Contact Us</TextLink>
          </CtaRow>
        </LeftColumn>

        <RightColumn>
          <PhotoPlaceholder>
            [Hero photo: real people across generations, shared with signed permission]
          </PhotoPlaceholder>
        </RightColumn>
      </HeroInner>
    </HeroWrapper>
  );
}

const HeroWrapper = styled.section`
  background: var(--navy-50);
  padding: 80px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 56px 24px;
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

const LeftColumn = styled.div`
  flex: 1 1 480px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
`;

const TagPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--navy);
  box-shadow: 0 2px 8px rgba(24, 54, 92, 0.06);
`;

const GoldDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--gold);
  flex-shrink: 0;
`;

const HeroHeading = styled.h1`
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1.12;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const LeadCopy = styled.p`
  font-size: 20px;
  line-height: 32px;
  font-weight: 500;
  color: var(--body-grey);
  max-width: 560px;
  margin: 0;
`;

const CtaRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 8px;
`;

const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  padding: 0 28px;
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

const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  padding: 0 28px;
  background: #ffffff;
  border: 2px solid var(--green);
  color: var(--green);
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: var(--green-50);
    color: var(--green);
  }
`;

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  padding: 8px 12px;
  font-size: 16px;
  font-weight: 700;
  color: var(--navy);
  text-decoration: none;

  &:hover {
    color: var(--green);
    text-decoration: underline;
  }
`;

const RightColumn = styled.div`
  flex: 1 1 420px;
  display: flex;
`;

const PhotoPlaceholder = styled.div`
  width: 100%;
  min-height: 440px;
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

  @media (max-width: 768px) {
    min-height: 300px;
  }
`;
