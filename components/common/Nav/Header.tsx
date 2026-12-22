import { motion } from "framer-motion";
import Link from "next/link";
import styled from "styled-components";
import Burger from "./Burger";

export default function Header() {
  return (
    <HeaderWrapper initial={{ y: -90 }} animate={{ y: 0 }} transition={{ duration: 0.2 }}>
      <UtilityBar>
        <UtilityInner>
          <span>An initiative of Rhema Christian Ministries</span>
          <span>
            Prefer to talk? Call <PlaceholderTag>[WLP phone number]</PlaceholderTag>
          </span>
        </UtilityInner>
      </UtilityBar>
      <MainNavBar>
        <MainNavInner>
          <Link href="/" className="logo-link" aria-label="The WholeLife Project Home">
            <LogoImg src="/img/WLP_Horizontal_Colour.svg" alt="The WholeLife Project" />
          </Link>
          <Burger />
        </MainNavInner>
      </MainNavBar>
    </HeaderWrapper>
  );
}

const HeaderWrapper = styled(motion.header)`
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 30;
  background: #ffffff;
`;

const UtilityBar = styled.div`
  background: var(--navy);
  color: #ffffff;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
`;

const UtilityInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 6px max(24px, 5.5%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 16px;
`;

const PlaceholderTag = styled.span`
  color: var(--placeholder-red-light);
  font-weight: 700;
`;

const MainNavBar = styled.div`
  position: relative;
  background: #ffffff;
  border-bottom: 1px solid var(--border);
`;

const MainNavInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  min-height: 88px;
  padding: 12px max(24px, 5.5%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;

  .logo-link {
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }
`;

const LogoImg = styled.img`
  height: 56px;
  width: auto;
  display: block;
`;
