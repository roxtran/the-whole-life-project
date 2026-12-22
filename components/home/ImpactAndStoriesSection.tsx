import styled from "styled-components";

const impactSlots = [1, 2, 3];

export default function ImpactAndStoriesSection() {
  return (
    <>
      <ImpactWrapper>
        <SectionInner>
          <SectionHeading>Community impact</SectionHeading>
          <ThreeColGrid>
            {impactSlots.map((slot) => (
              <StatCard key={slot}>
                <StatNumber>[Number]</StatNumber>
                <StatLabel>[Verified impact measure]</StatLabel>
              </StatCard>
            ))}
          </ThreeColGrid>
        </SectionInner>
      </ImpactWrapper>

      <StoriesWrapper>
        <SectionInner>
          <SectionHeading>Stories from our community</SectionHeading>
          <ThreeColGrid>
            <TestimonialCard>
              <TestimonialQuote>[Real testimonial, shared with permission]</TestimonialQuote>
              <TestimonialAuthor>[Name or &quot;Community member&quot;, season of life]</TestimonialAuthor>
            </TestimonialCard>

            <TestimonialCard>
              <TestimonialQuote>[Real testimonial, shared with permission]</TestimonialQuote>
              <TestimonialAuthor>[Name or &quot;Community member&quot;, season of life]</TestimonialAuthor>
            </TestimonialCard>

            <StoriesEmptyCard>
              <EmptyStateText>Empty state: Community stories coming soon.</EmptyStateText>
            </StoriesEmptyCard>
          </ThreeColGrid>
        </SectionInner>
      </StoriesWrapper>
    </>
  );
}

const ImpactWrapper = styled.section`
  background: var(--gold-50);
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const StoriesWrapper = styled.section`
  background: #ffffff;
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const SectionInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

const SectionHeading = styled.h2`
  font-size: clamp(32px, 3.4vw, 48px);
  line-height: 1.15;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: #ffffff;
  border-radius: 24px;
  padding: 36px 28px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const StatNumber = styled.span`
  font-size: 40px;
  line-height: 1.1;
  font-weight: 800;
  color: var(--placeholder-red);
`;

const StatLabel = styled.span`
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--placeholder-red);
`;

const TestimonialCard = styled.div`
  background: var(--navy-50);
  border-radius: 24px;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
`;

const TestimonialQuote = styled.p`
  font-size: 17px;
  line-height: 28px;
  font-weight: 600;
  color: var(--placeholder-red);
  margin: 0;
`;

const TestimonialAuthor = styled.p`
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: var(--placeholder-red);
  margin: 0;
`;

const StoriesEmptyCard = styled.div`
  background: #ffffff;
  border: 2px dashed var(--border-input);
  border-radius: 24px;
  padding: 32px 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const EmptyStateText = styled.p`
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--body-grey);
  margin: 0;
`;
