import Meta from "components/common/meta";
import { GreenLink, Inner, ProgramHero, RedNote, Section, SectionHeading } from "components/programs/ProgramShared";
import { FormEvent, useState } from "react";
import styled from "styled-components";

const services = [
  {
    title: "Weddings",
    photo: "[Photo: wedding, with permission]",
    note: "[Service description, requirements, contact]",
  },
  {
    title: "Funeral support",
    photo: "[Calm, respectful image]",
    note: "[Service description, how to reach someone quickly]",
  },
  {
    title: "Family services",
    photo: "[Photo: family, with permission]",
    note: "[Which family services are offered]",
  },
];

export default function WeddingsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Meta
        title="Weddings & Life Events"
        desc="Walking with you through life's milestones, from celebrating a marriage to honouring a loved one."
      />

      <ProgramHero
        badges={[{ label: "AVAILABLE NOW · EVERY SEASON", variant: "navy" }]}
        title="Weddings & Life Events"
        description="Walking with you through life's milestones, from celebrating a marriage to honouring a loved one."
        subNote={
          <>
            Delivered by Rhema Christian Ministries.{" "}
            <InlineRed>[Confirm whether each service is open to non-members]</InlineRed>
          </>
        }
      />

      <Section $bg="white">
        <Inner>
          <ThreeColGrid>
            {services.map((svc) => (
              <ServiceCard key={svc.title}>
                <PhotoBox>{svc.photo}</PhotoBox>
                <CardBody>
                  <CardTitle>{svc.title}</CardTitle>
                  <RedNote>{svc.note}</RedNote>
                  <CardLinkWrap>
                    <GreenLink href="#request">Request information →</GreenLink>
                  </CardLinkWrap>
                </CardBody>
              </ServiceCard>
            ))}
          </ThreeColGrid>
        </Inner>
      </Section>

      <Section id="request" $bg="navy50">
        <Inner>
          <TwoColGrid>
            <LeftCol>
              <SectionHeading>Request information</SectionHeading>
              <BodyCopy>Tell us a little about your event and we will be in touch.</BodyCopy>
              <HelperLine>
                Prefer to talk? <InlineRed>[Contact for life events, phone]</InlineRed>
              </HelperLine>
            </LeftCol>

            <FormCard onSubmit={handleSubmit}>
              <FieldGroup>
                <Label htmlFor="weddings-name">Name</Label>
                <Input id="weddings-name" name="name" type="text" required />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="weddings-contact">Email or phone</Label>
                <Input id="weddings-contact" name="contact" type="text" required />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="weddings-type">Type of event</Label>
                <Select id="weddings-type" name="eventType" defaultValue="Wedding">
                  <option value="Wedding">Wedding</option>
                  <option value="Funeral support">Funeral support</option>
                  <option value="Family service">Family service</option>
                </Select>
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="weddings-message">Message</Label>
                <Textarea id="weddings-message" name="message" rows={4} required />
              </FieldGroup>

              <SubmitBtn type="submit">Send request</SubmitBtn>

              {submitted && (
                <SuccessMsg role="status">Thank you. Your request has been received.</SuccessMsg>
              )}
            </FormCard>
          </TwoColGrid>
        </Inner>
      </Section>
    </>
  );
}

const InlineRed = styled.span`
  color: var(--placeholder-red);
  font-weight: 700;
`;

const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.article`
  background: #ffffff;
  border-radius: 24px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const PhotoBox = styled.div`
  background: var(--navy-50);
  border-bottom: 2px dashed var(--placeholder-red);
  min-height: 190px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: var(--placeholder-red);
`;

const CardBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  color: var(--navy);
  padding: 0;
  margin: 0;
`;

const CardLinkWrap = styled.div`
  margin-top: auto;
  padding-top: 8px;
`;

const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 48px;
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const LeftCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const BodyCopy = styled.p`
  font-size: 18px;
  line-height: 28px;
  color: var(--body-grey);
  margin: 0;
`;

const HelperLine = styled.p`
  font-size: 16px;
  font-weight: 700;
  color: var(--navy);
  margin: 8px 0 0;
`;

const FormCard = styled.form`
  background: #ffffff;
  border-radius: 28px;
  padding: 32px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  gap: 18px;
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

const sharedField = `
  width: 100%;
  background: #ffffff;
  border: 2px solid var(--border-input);
  border-radius: 12px;
  padding: 12px 14px;
  font-family: inherit;
  font-size: 16px;
  color: var(--navy);
  outline: none;

  &:focus {
    border-color: var(--green);
  }
`;

const Input = styled.input`
  ${sharedField}
  min-height: 48px;
`;

const Select = styled.select`
  ${sharedField}
  min-height: 48px;
`;

const Textarea = styled.textarea`
  ${sharedField}
  resize: vertical;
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
