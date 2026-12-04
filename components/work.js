import styled from "styled-components";
import device from "../theme/media";
import { slideInBottom } from "../lib/animations";
import Headline from "./custom/headline";

// Styles Start
const Container = styled.section``;
const Title = styled(Headline)`
  &.animate {
    animation: ${slideInBottom} var(--animation-duration)
      cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }
`;
const List = styled.ol`
  max-width: 80rem;
  margin: 0 auto;
  text-align: left;
`;
const Row = styled.li`
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: 1.5rem;
  padding: 3rem 0;
  border-bottom: 0.5px solid rgba(222, 222, 222, 0.2);

  &:first-child {
    border-top: 0.5px solid rgba(222, 222, 222, 0.2);
  }

  &.animate {
    animation: ${slideInBottom} var(--animation-duration)
      cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }

  @media ${device.large} {
    grid-template-columns: 6rem minmax(0, 1fr);
  }
`;
const Index = styled.span`
  font-family: var(--font-code);
  font-size: 1.4rem;
  color: var(--color-main);
  line-height: 1.6;
`;
const ProjectTitle = styled.h3`
  font-family: var(--font-body);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.4;
  opacity: ${({ $muted }) => ($muted ? 0.75 : 1)};
`;
const Meta = styled.p`
  font-family: var(--font-code);
  font-size: 1.2rem;
  line-height: 1.6;
  opacity: 0.6;
  margin-top: 0.5rem;
`;
const Description = styled.p`
  font-family: var(--font-circular);
  font-size: 1.5rem;
  line-height: 1.7;
  margin-top: 1.5rem;
  opacity: ${({ $muted }) => ($muted ? 0.65 : 0.85)};
`;
const Role = styled.p`
  font-family: var(--font-code);
  font-size: 1.2rem;
  line-height: 1.6;
  color: var(--color-main);
  margin-top: 0.5rem;
`;
const EarlierHeading = styled.h2`
  max-width: 80rem;
  margin: 8rem auto 2rem;
  text-align: left;
  font-family: var(--font-code);
  font-size: 1.2rem;
  font-weight: 400;
  color: var(--color-main);

  &.animate {
    animation: ${slideInBottom} var(--animation-duration)
      cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }
`;
// Styles End

const ProjectList = ({ projects, start = 1, muted = false }) => (
  <List start={start}>
    {projects.map(({ title, meta, role, description }, i) => (
      <Row key={title} data-animate>
        <Index>{String(start + i).padStart(2, "0")}</Index>
        <div>
          <ProjectTitle $muted={muted}>{title}</ProjectTitle>
          {meta && <Meta>{meta}</Meta>}
          {role && <Role>{role}</Role>}
          <Description $muted={muted}>{description}</Description>
        </div>
      </Row>
    ))}
  </List>
);

const Work = ({ data: { selected = [], earlier = [] } }) => {
  return (
    <Container id="work">
      <Title data-animate forwardedAs="h2">
        Selected work.
      </Title>
      <ProjectList projects={selected} />

      {earlier.length > 0 && (
        <>
          <EarlierHeading data-animate>Earlier work</EarlierHeading>
          <ProjectList projects={earlier} start={selected.length + 1} muted />
        </>
      )}
    </Container>
  );
};

export default Work;
