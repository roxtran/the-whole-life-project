import styled from "styled-components";

function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7-4.35-9.33-8.36C.8 9.45 2.4 5 6.5 5c2.2 0 3.7 1.2 5.5 3.1C13.8 6.2 15.3 5 17.5 5 21.6 5 23.2 9.45 21.33 12.64 19 16.65 12 21 12 21z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function GetInvolvedSection() {
  return (
    <InvolvedWrapper id="get-involved">
      <InvolvedInner>
        <HeaderBlock>
          <Eyebrow>GET INVOLVED</Eyebrow>
          <SectionHeading>Walk alongside your neighbours</SectionHeading>
        </HeaderBlock>

        <FourColGrid>
          <InvolvedCard href="#contact">
            <IconWrap>
              <HeartIcon />
            </IconWrap>
            <CardTitle>Volunteer</CardTitle>
            <CardAction>Find out how →</CardAction>
          </InvolvedCard>

          <InvolvedCard href="#contact">
            <IconWrap>
              <UsersIcon />
            </IconWrap>
            <CardTitle>Partner with us</CardTitle>
            <CardAction>Start a conversation →</CardAction>
          </InvolvedCard>

          <InvolvedCard href="#contact">
            <IconWrap>
              <DollarIcon />
            </IconWrap>
            <CardTitle>Donate</CardTitle>
            <RedAction>[Confirm giving route: WLP site or RCM giving page]</RedAction>
          </InvolvedCard>

          <InvolvedCard href="#contact">
            <IconWrap>
              <StarIcon />
            </IconWrap>
            <CardTitle>Sponsor a program</CardTitle>
            <CardAction>Learn more →</CardAction>
          </InvolvedCard>
        </FourColGrid>
      </InvolvedInner>
    </InvolvedWrapper>
  );
}

const InvolvedWrapper = styled.section`
  background: var(--green-50);
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const InvolvedInner = styled.div`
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

const FourColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const InvolvedCard = styled.a`
  background: #ffffff;
  border-radius: 24px;
  padding: 28px 24px;
  box-shadow: var(--card-shadow);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: var(--card-shadow-hover);
    transform: translateY(-2px);
  }
`;

const IconWrap = styled.div`
  color: var(--green);
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
`;

const CardTitle = styled.h3`
  font-size: 22px;
  line-height: 1.25;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const CardAction = styled.span`
  margin-top: auto;
  font-size: 16px;
  font-weight: 700;
  color: var(--green);
`;

const RedAction = styled.span`
  margin-top: auto;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: var(--placeholder-red);
`;
