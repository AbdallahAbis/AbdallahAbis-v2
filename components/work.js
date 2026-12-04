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
const Number = styled.span`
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
  opacity: 0.85;
`;
const Earlier = styled.div`
  max-width: 80rem;
  margin: 6rem auto 0;
  text-align: left;

  &.animate {
    animation: ${slideInBottom} var(--animation-duration)
      cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
  }

  h3 {
    font-family: var(--font-code);
    font-size: 1.2rem;
    font-weight: 400;
    color: var(--color-main);
    margin-bottom: 2rem;
  }

  li {
    font-family: var(--font-circular);
    font-size: 1.4rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
    opacity: 0.85;
  }

  strong {
    font-weight: 500;
    opacity: 1;
  }
`;
// Styles End

const Work = ({ data: { selected, earlier } }) => {
  return (
    <Container id="work">
      <Title data-animate>Selected work.</Title>

      <List>
        {selected?.map(({ title, meta, description }, i) => (
          <Row key={i} data-animate>
            <Number>{String(i + 1).padStart(2, "0")}</Number>
            <div>
              <ProjectTitle>{title}</ProjectTitle>
              <Meta>{meta}</Meta>
              <Description>{description}</Description>
            </div>
          </Row>
        ))}
      </List>

      {earlier?.length > 0 && (
        <Earlier data-animate>
          <h3>Earlier work</h3>
          <ul>
            {earlier.map(({ title, description }, i) => (
              <li key={i}>
                <strong>{title}.</strong> {description}
              </li>
            ))}
          </ul>
        </Earlier>
      )}
    </Container>
  );
};

export default Work;
