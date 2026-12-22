import Link from "next/link";
import paths from "paths";
import styled from "styled-components";

const alsoOffered = [
  { label: "Children & Family Programs", href: paths.children },
  { label: "Weddings & Life Events", href: paths.weddings },
  { label: "Baby Dedications", href: paths.babyDedications },
];

export default function ProgramsSection() {
  return (
    <InitiativesWrapper id="initiatives">
      <InitiativesInner>
        <HeaderBlock>
          <Eyebrow>CURRENT INITIATIVES</Eyebrow>
          <SectionHeading>Programs and initiatives</SectionHeading>
        </HeaderBlock>

        <CardsGrid>
          <ProgramCard>
            <PhotoBox>[Photo: expectant parents]</PhotoBox>
            <CardBody>
              <FeaturedBadge>FEATURED</FeaturedBadge>
              <CardTitle>Prenatal Support Program</CardTitle>
              <CardDescription>
                Support for expectant and new parents. In development; launching in the coming months.
              </CardDescription>
              <Link href={paths.prenatal} passHref legacyBehavior>
                <CardLink>Learn more →</CardLink>
              </Link>
            </CardBody>
          </ProgramCard>

          <ProgramCard>
            <PhotoBox>[Photo: seniors and caregivers]</PhotoBox>
            <CardBody>
              <FeaturedBadge>FEATURED</FeaturedBadge>
              <CardTitle>Alzheimer&apos;s Education &amp; Seniors Support</CardTitle>
              <CardDescription>
                Education and support for older adults and the families who care for them. In development; launching in
                the coming months.
              </CardDescription>
              <Link href={paths.alzheimers} passHref legacyBehavior>
                <CardLink>Learn more →</CardLink>
              </Link>
            </CardBody>
          </ProgramCard>

          <FutureCard>
            <CardTitle>Future initiatives</CardTitle>
            <CardDescription>
              More initiatives are in development and will be shared as significant milestones are reached.
            </CardDescription>
            <RedNote>[Name the one or two pipeline initiatives, or keep unnamed]</RedNote>
            <CardLink href="#contact">Notify me →</CardLink>
          </FutureCard>
        </CardsGrid>

        <AlsoOfferedRow>
          <AlsoLabel>Also offered:</AlsoLabel>
          <AlsoLinks>
            {alsoOffered.map((item) => (
              <Link key={item.href} href={item.href} passHref legacyBehavior>
                <AlsoPill>{item.label}</AlsoPill>
              </Link>
            ))}
          </AlsoLinks>
        </AlsoOfferedRow>
      </InitiativesInner>
    </InitiativesWrapper>
  );
}

const InitiativesWrapper = styled.section`
  background: #ffffff;
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const InitiativesInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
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

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const ProgramCard = styled.article`
  background: #ffffff;
  border-radius: 24px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: var(--card-shadow-hover);
    transform: translateY(-2px);
  }
`;

const PhotoBox = styled.div`
  background: var(--navy-50);
  border-bottom: 2px dashed var(--placeholder-red);
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: var(--placeholder-red);
`;

const CardBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  flex: 1;
`;

const FeaturedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  background: var(--gold);
  color: var(--navy);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  line-height: 1.25;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const CardDescription = styled.p`
  font-size: 16px;
  line-height: 26px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0;
`;

const CardLink = styled.a`
  margin-top: auto;
  padding-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--green);
  text-decoration: none;

  &:hover {
    color: var(--green-hover);
    text-decoration: underline;
  }
`;

const FutureCard = styled.article`
  background: var(--green-50);
  border: 2px dashed var(--green);
  border-radius: 24px;
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
`;

const RedNote = styled.p`
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: var(--placeholder-red);
  margin: 0;
`;

const AlsoOfferedRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 8px;
`;

const AlsoLabel = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: var(--navy);
`;

const AlsoLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const AlsoPill = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #ffffff;
  color: var(--navy);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: var(--green);
    color: var(--green);
    background: var(--green-50);
  }
`;
