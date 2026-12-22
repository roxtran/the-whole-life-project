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
import { FormEvent, useState } from "react";
import styled from "styled-components";

const anchorLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Program benefits", href: "#benefits" },
  { label: "What to expect", href: "#expect" },
  { label: "Registration", href: "#register" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Resources", href: "#resources" },
];

const expectSteps = [
  { num: 1, title: "Register your interest", note: "[Confirm step detail]" },
  { num: 2, title: "[Step 2]", note: "[Confirm step detail]", isPlaceholder: true },
  { num: 3, title: "[Step 3]", note: "[Confirm step detail]", isPlaceholder: true },
  { num: 4, title: "[Step 4]", note: "[Confirm step detail]", isPlaceholder: true },
];

const wizardSteps = [
  { num: 1, label: "Personal" },
  { num: 2, label: "Registration" },
  { num: 3, label: "Review" },
  { num: 4, label: "Submit" },
];

const faqItems = [
  {
    question: "Who can join the Prenatal Support Program?",
    answer: "[Answer to be confirmed: eligibility, including whether non-members can join]",
  },
  { question: "Is there a cost?", answer: "[Answer to be confirmed]" },
  {
    question: "Can I take part online?",
    answer: "[Answer to be confirmed: in person and online options]",
  },
  {
    question: "How is my information kept private?",
    answer: "[Answer to be confirmed with approved privacy wording]",
  },
];

export default function PrenatalPage() {
  const [email, setEmail] = useState("parent@example.com");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneDigits = phone.replace(/\D/g, "");
  const phoneError = phone.length === 0 || phoneDigits.length < 10;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Meta
        title="Prenatal Support Program"
        desc="Care and support for expectant and new parents. In development and launching in the coming months."
      />

      <ProgramHero
        badges={[
          { label: "STANDING (18 TO 54)", variant: "navy" },
          { label: "IN DEVELOPMENT", variant: "gold" },
        ]}
        title="Prenatal Support Program"
        description="Care and support for expectant and new parents. This program is in development and launching in the coming months."
        ctas={[
          { label: "Notify me / Register interest", href: "#register", variant: "primary" },
          { label: "Talk to the team", href: "#contact", variant: "secondary" },
        ]}
        photoPlaceholder="[Photo: expectant parents, shared with permission]"
      />

      <SubNav aria-label="On this page">
        <SubNavInner>
          {anchorLinks.map((item) => (
            <SubNavLink key={item.href} href={item.href}>
              {item.label}
            </SubNavLink>
          ))}
        </SubNavInner>
      </SubNav>

      <Section id="overview" $bg="white">
        <Inner>
          <TwoColGrid>
            <ColBlock>
              <SectionHeading>Overview</SectionHeading>
              <RedNote>
                [Program overview: who it is for, what it offers, when and where, how to join. To be supplied by the
                program owner.]
              </RedNote>
            </ColBlock>

            <ColBlock id="benefits">
              <SectionHeading>Program benefits</SectionHeading>
              <BenefitsGrid>
                {[1, 2, 3, 4].map((num) => (
                  <BenefitCard key={num}>
                    <RedNote>[Benefit {num}]</RedNote>
                  </BenefitCard>
                ))}
              </BenefitsGrid>
            </ColBlock>
          </TwoColGrid>
        </Inner>
      </Section>

      <Section id="expect" $bg="navy">
        <Inner>
          <SectionHeading $light>What to expect</SectionHeading>
          <StepsGrid>
            {expectSteps.map((step) => (
              <StepCard key={step.num}>
                <StepNum>{step.num}</StepNum>
                <StepTitle $isPlaceholder={step.isPlaceholder}>{step.title}</StepTitle>
                <RedNote $light>{step.note}</RedNote>
              </StepCard>
            ))}
          </StepsGrid>
        </Inner>
      </Section>

      <Section id="register" $bg="white">
        <Inner>
          <SectionHeading>Registration</SectionHeading>
          <TwoColGrid>
            <RegLeft>
              <ProgressRow>
                {wizardSteps.map((ws) => (
                  <ProgressStep key={ws.num} $active={ws.num === 1}>
                    <ProgressDot $active={ws.num === 1}>{ws.num}</ProgressDot>
                    <span>{ws.label}</span>
                  </ProgressStep>
                ))}
              </ProgressRow>

              <PrivacyCallout>
                <PrivacyTitle>Your privacy matters.</PrivacyTitle>
                <PrivacyBody>
                  We only ask for what we need to support you. This form is kept separate from church membership
                  records.
                </PrivacyBody>
                <RedNote>[Approved privacy wording]</RedNote>
              </PrivacyCallout>

              <HelperText>
                Prefer to register by phone or in person? Call <InlineRed>[WLP phone number]</InlineRed>.
              </HelperText>
            </RegLeft>

            <FormCard onSubmit={handleSubmit}>
              <FormHeading>Step 1: About you</FormHeading>

              <FieldGroup>
                <Label htmlFor="prenatal-name">Full name</Label>
                <Input id="prenatal-name" name="fullName" type="text" required />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="prenatal-email">Email</Label>
                <Input
                  id="prenatal-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  $state={emailValid ? "valid" : "default"}
                  required
                />
                {emailValid && <ValidHint>✓ Valid email</ValidHint>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="prenatal-phone">Phone</Label>
                <Input
                  id="prenatal-phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  $state={phoneError ? "error" : "valid"}
                />
                {phoneError && <ErrorHint>Please enter a valid phone number.</ErrorHint>}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="prenatal-contact-method">Preferred way to be contacted</Label>
                <Select id="prenatal-contact-method" name="preferredContact" defaultValue="Phone">
                  <option value="Phone">Phone</option>
                  <option value="Email">Email</option>
                  <option value="In person">In person</option>
                </Select>
              </FieldGroup>

              <RedNote>
                [Remaining registration fields to be confirmed by the program team; collect only what is needed]
              </RedNote>

              <WaiverHeading>Waiver &amp; consent</WaiverHeading>
              <WaiverBox>
                <RedNote>[Waiver and consent text, approved by leadership and legal review]</RedNote>
              </WaiverBox>

              <CheckboxLabel>
                <input type="checkbox" required />
                <span>I have read and agree to the waiver and consent.</span>
              </CheckboxLabel>

              <SubmitBtn type="submit">Next: Registration →</SubmitBtn>

              {submitted && (
                <SuccessMsg role="status">
                  Interest recorded. Step 2 will be enabled once remaining registration fields are confirmed.
                </SuccessMsg>
              )}
            </FormCard>
          </TwoColGrid>
        </Inner>
      </Section>

      <FaqAccordion items={faqItems} background="green50" />

      <Section id="contact" $bg="white">
        <Inner>
          <TwoColGrid id="resources">
            <OutlineCard>
              <CardH2>Contact the program team</CardH2>
              <RedNote>[Program contact name and role]</RedNote>
              <RedNote>[Phone]</RedNote>
              <RedNote>[Email]</RedNote>
            </OutlineCard>

            <TintedCard>
              <CardH2>Related resources</CardH2>
              <RedNote>[Resource 1, link]</RedNote>
              <RedNote>[Resource 2, link]</RedNote>
              <Link href="/#life-journey" passHref legacyBehavior>
                <GreenLink>See all programs for the Standing stage →</GreenLink>
              </Link>
            </TintedCard>
          </TwoColGrid>
        </Inner>
      </Section>
    </>
  );
}

const SubNav = styled.nav`
  background: #ffffff;
  border-bottom: 1px solid var(--border);
`;

const SubNavInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 14px max(24px, 5.5%);
  display: flex;
  flex-wrap: wrap;
  gap: 12px 28px;
`;

const SubNavLink = styled.a`
  font-size: 15px;
  font-weight: 600;
  color: var(--navy);
  text-decoration: none;

  &:hover {
    color: var(--green);
    text-decoration: underline;
  }
`;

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

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled.div`
  background: var(--navy-50);
  border-radius: 20px;
  padding: 24px;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  border-top: 4px solid var(--gold);
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const StepNum = styled.span`
  font-size: 28px;
  font-weight: 800;
  color: var(--gold);
`;

const StepTitle = styled.h3<{ $isPlaceholder?: boolean }>`
  font-size: 20px;
  font-weight: 800;
  color: ${({ $isPlaceholder }) => ($isPlaceholder ? "var(--gold)" : "#ffffff")};
  padding: 0;
  margin: 0;
`;

const RegLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ProgressRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
`;

const ProgressStep = styled.div<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: ${({ $active }) => ($active ? "var(--green)" : "var(--body-grey)")};
`;

const ProgressDot = styled.span<{ $active: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  background: ${({ $active }) => ($active ? "var(--green)" : "var(--navy-50)")};
  color: ${({ $active }) => ($active ? "#ffffff" : "var(--navy)")};
`;

const PrivacyCallout = styled.div`
  background: var(--gold-50);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PrivacyTitle = styled.h3`
  font-size: 18px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const PrivacyBody = styled.p`
  font-size: 15px;
  line-height: 24px;
  color: var(--body-grey);
  margin: 0;
`;

const HelperText = styled.p`
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--navy);
  margin: 0;
`;

const InlineRed = styled.span`
  color: var(--placeholder-red);
  font-weight: 700;
`;

const FormCard = styled.form`
  background: var(--navy-50);
  border-radius: 28px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const FormHeading = styled.h3`
  font-size: 24px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 700;
  color: var(--navy);
`;

const Input = styled.input<{ $state?: "default" | "valid" | "error" }>`
  width: 100%;
  min-height: 48px;
  background: #ffffff;
  border-radius: 12px;
  padding: 10px 14px;
  font-family: inherit;
  font-size: 16px;
  color: var(--navy);
  border: 2px solid
    ${({ $state }) =>
      $state === "valid" ? "var(--green)" : $state === "error" ? "var(--placeholder-red)" : "var(--border-input)"};
  outline: none;
`;

const Select = styled.select`
  width: 100%;
  min-height: 48px;
  background: #ffffff;
  border: 2px solid var(--border-input);
  border-radius: 12px;
  padding: 10px 14px;
  font-family: inherit;
  font-size: 16px;
  color: var(--navy);
  outline: none;
`;

const ValidHint = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: var(--green);
`;

const ErrorHint = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: var(--placeholder-red);
`;

const WaiverHeading = styled.h4`
  font-size: 18px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 4px 0 0;
`;

const WaiverBox = styled.div`
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--navy);
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    accent-color: var(--green);
    flex-shrink: 0;
  }
`;

const SubmitBtn = styled.button`
  min-height: 54px;
  background: var(--green);
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: var(--green-hover);
  }
`;

const SuccessMsg = styled.p`
  margin: 0;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--green-50);
  color: var(--green);
  font-size: 14px;
  font-weight: 700;
`;

const OutlineCard = styled.div`
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TintedCard = styled.div`
  background: var(--navy-50);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardH2 = styled.h2`
  font-size: 24px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0 0 4px;
`;
