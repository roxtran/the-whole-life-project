import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Menu from "./Menu";

export default function Burger() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <BurgerContainer ref={containerRef}>
      <StyledBurger
        type="button"
        open={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <div />
        <div />
        <div />
      </StyledBurger>
      <Menu open={open} setOpen={setOpen} />
    </BurgerContainer>
  );
}

const BurgerContainer = styled.div`
  display: flex;
  align-items: center;
`;

const StyledBurger = styled.button<{ open: boolean }>`
  display: none;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  z-index: 35;
  width: 2rem;
  height: 2rem;
  justify-content: space-around;
  flex-flow: column nowrap;

  div {
    width: 2rem;
    height: 0.25rem;
    border-radius: 1rem;
    background: ${({ open }) => (open ? "var(--navy)" : "var(--text-color)")};
    transform-origin: 0.0625rem;
    transition: all 0.3s ease-out;

    &:nth-child(1) {
      transform: ${({ open }) => (open ? "rotate(45deg)" : "rotate(0)")};
    }
    &:nth-child(2) {
      transform: ${({ open }) => (open ? "translateX(100%)" : "rotate(0)")};
      opacity: ${({ open }) => (open ? 0 : 1)};
    }
    &:nth-child(3) {
      transform: ${({ open }) => (open ? "rotate(-45deg)" : "rotate(0)")};
    }
  }

  @media screen and (max-width: 64rem) {
    display: flex;
    position: ${({ open }) => (open ? "fixed" : "absolute")};
    top: ${({ open }) => (open ? "1.75rem" : "50%")};
    right: 16px;
    transform: ${({ open }) => (open ? "none" : "translateY(-50%)")};
  }
`;
