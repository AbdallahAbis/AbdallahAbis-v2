import { useContext, useEffect } from "react";
import styled from "styled-components";
import { AnimationsContext } from "../../contexts/animationsContext";
import { rollInBottom } from "../../lib/animations";
import socialLinks from "../../lib/socialLinks";
import Github from "../../public/icons/github.svg";
import LinkedIn from "../../public/icons/linkedin.svg";
import UpWork from "../../public/icons/upwork.svg";
import Instagram from "../../public/icons/instagram.svg";
import device from "../../theme/media";

export const SocialContainer = styled.div`
  display: none;
  position: fixed;
  right: 5rem;
  bottom: 20%;
  animation: ${rollInBottom} 0.5s ease-in both;
  animation-delay: ${({ noAnimations }) => (noAnimations ? ".5s" : "3s")};

  &::after {
    content: "";
    position: absolute;
    bottom: -30rem;
    left: 50%;
    width: 0.5px;
    height: 30rem;
    transition: all 0.5s;
    transform: translate(-50%);
    pointer-events: none;
    background: var(--color-text);
    opacity: 0.5;
  }
  &:hover {
    color: var(--color-secondary);
    &::after {
      background: var(--color-text);
    }
  }

  @media ${device.xLarge} {
    display: block;
  }
`;
export const Icon = styled.a`
  display: block;
  width: 1.8rem;
  height: 1.8rem;
  margin-bottom: 3rem;
  cursor: pointer;
  transition: all 0.2s;
  fill: var(--color-text);
  &:hover {
    fill: var(--color-main);
    transform: scale(1.3);
  }
`;

const icons = {
  upwork: UpWork,
  linkedin: LinkedIn,
  github: Github,
  instagram: Instagram,
};

const SocialMedia = (props) => {
  const [noAnimations] = useContext(AnimationsContext);

  return (
    <SocialContainer noAnimations={noAnimations} {...props}>
      {socialLinks.map(({ id, label, url }) => {
        const SvgIcon = icons[id];
        return (
          <Icon
            key={id}
            aria-label={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SvgIcon && <SvgIcon />}
          </Icon>
        );
      })}
    </SocialContainer>
  );
};

export default SocialMedia;
