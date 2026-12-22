import { FormEvent, useState } from "react";
import styled from "styled-components";

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ContactWrapper id="contact">
      <ContactInner>
        <InfoColumn>
          <SectionHeading>Contact us</SectionHeading>
          <Subtitle>Reach us online, by phone or in person, whichever suits you best.</Subtitle>

          <InfoCards>
            <InfoCard>
              <IconWrap>
                <PhoneIcon />
              </IconWrap>
              <div>
                <InfoTitle>Call us</InfoTitle>
                <InfoPlaceholder>[WLP phone number]</InfoPlaceholder>
              </div>
            </InfoCard>

            <InfoCard>
              <IconWrap>
                <MailIcon />
              </IconWrap>
              <div>
                <InfoTitle>Email us</InfoTitle>
                <InfoPlaceholder>[WLP email]</InfoPlaceholder>
              </div>
            </InfoCard>

            <InfoCard>
              <IconWrap>
                <MapPinIcon />
              </IconWrap>
              <div>
                <InfoTitle>Visit</InfoTitle>
                <InfoPlaceholder>[Office address and hours]</InfoPlaceholder>
              </div>
            </InfoCard>
          </InfoCards>
        </InfoColumn>

        <FormColumn>
          <FormCard onSubmit={handleSubmit}>
            <FormHeading>Tell us what would help</FormHeading>

            <FieldGroup>
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" type="text" required />
            </FieldGroup>

            <TwoColRow>
              <FieldGroup>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" name="email" type="email" required />
              </FieldGroup>
              <FieldGroup>
                <Label htmlFor="contact-phone">Phone</Label>
                <Input id="contact-phone" name="phone" type="tel" />
              </FieldGroup>
            </TwoColRow>

            <FieldGroup>
              <Label htmlFor="contact-method">Preferred way to be contacted</Label>
              <Select id="contact-method" name="preferredContact" defaultValue="Phone">
                <option value="Phone">Phone</option>
                <option value="Email">Email</option>
                <option value="In person">In person</option>
              </Select>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="contact-help">How can we help?</Label>
              <Textarea id="contact-help" name="message" rows={4} required />
            </FieldGroup>

            <CheckboxLabel>
              <input type="checkbox" required />
              <span>
                I agree to be contacted about my enquiry.{" "}
                <RedConsent>[Consent and privacy wording to be approved]</RedConsent>
              </span>
            </CheckboxLabel>

            <SubmitButton type="submit">Send</SubmitButton>
            {submitted && (
              <SuccessMessage role="status">
                Thank you for reaching out. Your enquiry has been recorded.
              </SuccessMessage>
            )}
          </FormCard>
        </FormColumn>
      </ContactInner>
    </ContactWrapper>
  );
}

const ContactWrapper = styled.section`
  background: #ffffff;
  padding: 96px max(24px, 5.5%);

  @media (max-width: 768px) {
    padding: 64px 24px;
  }
`;

const ContactInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  gap: 48px;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const InfoColumn = styled.div`
  flex: 1 1 380px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SectionHeading = styled.h2`
  font-size: clamp(32px, 3.4vw, 48px);
  line-height: 1.15;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const Subtitle = styled.p`
  font-size: 18px;
  line-height: 28px;
  font-weight: 500;
  color: var(--body-grey);
  margin: 0 0 8px;
`;

const InfoCards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InfoCard = styled.div`
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
`;

const IconWrap = styled.div`
  color: var(--green);
  flex-shrink: 0;
  margin-top: 2px;
`;

const InfoTitle = styled.h3`
  font-size: 18px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0 0 4px;
`;

const InfoPlaceholder = styled.p`
  font-size: 15px;
  font-weight: 700;
  color: var(--placeholder-red);
  margin: 0;
`;

const FormColumn = styled.div`
  flex: 1.2 1 480px;
`;

const FormCard = styled.form`
  background: var(--navy-50);
  border-radius: 32px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 560px) {
    padding: 24px;
  }
`;

const FormHeading = styled.h3`
  font-size: 26px;
  line-height: 1.2;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const TwoColRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 700;
  color: var(--navy);
`;

const sharedInputStyles = `
  width: 100%;
  background: #ffffff;
  border: 2px solid var(--border-input);
  border-radius: 12px;
  padding: 12px 16px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 500;
  color: var(--navy);
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: var(--green);
  }
`;

const Input = styled.input`
  ${sharedInputStyles}
  min-height: 48px;
`;

const Select = styled.select`
  ${sharedInputStyles}
  min-height: 48px;
`;

const Textarea = styled.textarea`
  ${sharedInputStyles}
  resize: vertical;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  color: var(--body-grey);
  cursor: pointer;

  input {
    margin-top: 3px;
    width: 18px;
    height: 18px;
    accent-color: var(--green);
    flex-shrink: 0;
  }
`;

const RedConsent = styled.span`
  color: var(--placeholder-red);
  font-weight: 700;
`;

const SubmitButton = styled.button`
  width: 100%;
  min-height: 56px;
  background: var(--green);
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-family: inherit;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: var(--green-hover);
  }
`;

const SuccessMessage = styled.p`
  margin: 0;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--green-50);
  color: var(--green);
  font-size: 15px;
  font-weight: 700;
`;
