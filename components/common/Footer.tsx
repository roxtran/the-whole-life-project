import styled from "styled-components";

export default function Footer() {
  return (
    <StyledFooter>
      <FooterInner>
        <TopGrid>
          <BrandCol>
            <LogoBox>[WLP_Horizontal_White logo]</LogoBox>
            <Tagline>Supporting Every Season of Life</Tagline>
            <SubTagline>Person. Family. Community.</SubTagline>
          </BrandCol>

          <FooterCol>
            <ColHeading>EXPLORE</ColHeading>
            <LinkList>
              <li>
                <a href="/#about">About</a>
              </li>
              <li>
                <a href="/#life-journey">Life Journey</a>
              </li>
              <li>
                <a href="/#initiatives">Programs &amp; Initiatives</a>
              </li>
              <li>
                <a href="/#get-involved">Get Involved</a>
              </li>
            </LinkList>
          </FooterCol>

          <FooterCol>
            <ColHeading>CONTACT</ColHeading>
            <PlaceholderList>
              <li>[WLP phone number]</li>
              <li>[WLP email]</li>
              <li>[Office address and hours]</li>
            </PlaceholderList>
          </FooterCol>

          <FooterCol>
            <ColHeading>FOLLOW</ColHeading>
            <PlaceholderList>
              <li>[Confirm social channels]</li>
            </PlaceholderList>
          </FooterCol>
        </TopGrid>

        <BottomBar>
          <p>
            An initiative of{" "}
            <a href="https://rhemaonline.ca" target="_blank" rel="noopener noreferrer" className="rcm-link">
              Rhema Christian Ministries
            </a>
          </p>
          <LegalLinks>
            <a href="#contact">Privacy policy</a>
            <a href="#contact">Terms of use</a>
            <a href="#contact">Accessibility statement</a>
          </LegalLinks>
        </BottomBar>
      </FooterInner>
    </StyledFooter>
  );
}

const StyledFooter = styled.footer`
  background: var(--navy);
  color: #ffffff;
  padding: 56px max(24px, 5.5%) 32px;
`;

const FooterInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 40px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const BrandCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LogoBox = styled.div`
  width: 200px;
  height: 56px;
  border: 2px dashed var(--placeholder-red-light);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  color: var(--placeholder-red-light);
`;

const Tagline = styled.p`
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 4px 0 0;
`;

const SubTagline = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: var(--border);
  margin: 0;
`;

const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ColHeading = styled.h4`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold);
  padding: 0;
  margin: 0;
`;

const LinkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0;
  margin: 0;

  a {
    color: #ffffff;
    font-size: 15px;
    font-weight: 500;
    text-decoration: none;

    &:hover {
      color: var(--gold);
      text-decoration: underline;
    }
  }
`;

const PlaceholderList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0;
  margin: 0;
  color: var(--placeholder-red-light);
  font-size: 15px;
  font-weight: 600;
`;

const BottomBar = styled.div`
  border-top: 1px solid var(--footer-divider);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 14px;
  color: var(--border);

  p {
    margin: 0;
  }

  .rcm-link {
    color: #ffffff;
    font-weight: 700;
    text-decoration: underline;

    &:hover {
      color: var(--gold);
    }
  }
`;

const LegalLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;

  a {
    color: var(--border);
    font-weight: 500;
    font-size: 14px;
    text-decoration: none;

    &:hover {
      color: #ffffff;
      text-decoration: underline;
    }
  }
`;
