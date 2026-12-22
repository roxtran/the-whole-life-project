import Link from "next/link";
import { useRouter } from "next/router";
import styled from "styled-components";

interface MenuProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const programRoutes = new Set(["/prenatal", "/alzheimers", "/children", "/weddings", "/baby-dedications"]);

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Life Journey", href: "/#life-journey" },
  { label: "Programs", href: "/#initiatives" },
  { label: "Get Involved", href: "/#get-involved" },
  { label: "Contact", href: "/#contact" },
];

export default function Menu({ open, setOpen }: MenuProps) {
  const router = useRouter();
  const isProgramPage = programRoutes.has(router.pathname);

  return (
    <Nav aria-label="Main">
      <StyledMenu open={open}>
        {navItems.map(({ label, href }) => {
          const isActive =
            (label === "Home" && router.pathname === "/") || (label === "Programs" && isProgramPage);

          return (
            <li key={href}>
              <Link href={href} passHref legacyBehavior>
                <NavItemLink $active={isActive} onClick={() => setOpen(false)}>
                  {label}
                </NavItemLink>
              </Link>
            </li>
          );
        })}
        <li>
          <Link href="/#get-involved" passHref legacyBehavior>
            <DonateButton onClick={() => setOpen(false)}>Donate</DonateButton>
          </Link>
        </li>
      </StyledMenu>
    </Nav>
  );
}

const Nav = styled.nav`
  display: flex;
  align-items: center;
`;

const StyledMenu = styled.ul<{ open: boolean }>`
  list-style: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 28px;
  margin: 0;
  padding: 0;

  @media screen and (max-width: 64rem) {
    flex-direction: column;
    align-items: flex-start;
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 18rem;
    padding: 6rem 2rem;
    gap: 20px;
    background: #ffffff;
    box-shadow: var(--card-shadow-hover);
    transform: ${({ open }) => (open ? "translateX(0)" : "translateX(100%)")};
    transition: transform 0.3s ease-out;
    z-index: 25;
  }
`;

const NavItemLink = styled.a<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 8px 0;
  font-size: 17px;
  font-weight: ${({ $active }) => ($active ? 800 : 600)};
  color: ${({ $active }) => ($active ? "var(--navy)" : "var(--body-grey)")};
  text-decoration: none;
  box-shadow: ${({ $active }) => ($active ? "inset 0 -3px 0 var(--green)" : "none")};
  transition: color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    color: var(--green);
  }
`;

const DonateButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 24px;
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
  }
`;
