import React, { useContext } from 'react';
import styled, { css } from 'styled-components';
import { AnimationsContext } from '../contexts/animationsContext';
import {
	bubblesBottom,
	bubblesTop,
	slideInBottom,
	tiltInBottomRight,
} from '../lib/animations';
import device from '../theme/media';
import { siteTitle } from '../lib/site';
import CustomButton from './custom/button';
import Headline from './custom/headline';
import Paragraph from './custom/paragraph';
import Computer from './inner-components/computer';

// Styles Start
const Container = styled.section`
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: calc(100vh - var(--nav));

	/* Desktop: centre the hero in the space below the nav */
	@media ${device.xLarge} {
		padding-top: 0;
	}
`;
const InnerContainer = styled.div`
	height: 100%;
	padding-top: 5rem;
	@media ${device.large} {
		max-width: 62rem;
	}
	@media ${device.xLarge} {
		display: grid;
		grid-template-columns: 1.5fr 1fr;
		grid-gap: 3rem;
		align-content: center;
		align-items: center;
		min-height: calc(100vh - var(--nav));
		padding-top: 0;
		max-width: 1025px;
	}
	@media ${device.xxLarge} {
		grid-template-columns: 1fr 1fr;
		max-width: 1280px;
	}
	@media ${device.huge} {
		max-width: 1441px;
	}
	@media ${device.xHuge} {
		max-width: 1921px;
	}
`;
const ContentContainer = styled.div`
	@media ${device.xxLarge} {
		grid-column: 1;
	}
`;
const Title = styled(Headline)`
	animation: both;
	animation: ${slideInBottom} 0.5s 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)
		both;

	@media ${device.xxLarge} {
		animation-delay: ${({ noAnimations }) => (noAnimations ? '0s' : ' 2.7s')};
		width: 85%;
	}
`;
const Description = styled(Paragraph)`
	animation: ${slideInBottom} 0.5s 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)
		both;
	font-family: var(--font-body);
	margin: 0 auto 6rem;

	@media ${device.xxLarge} {
		animation-delay: ${({ noAnimations }) => (noAnimations ? '0.2s' : '3s')};
		margin-left: 0;
	}
`;
const ComputerContainer = styled.div`
	display: none;

	@media ${device.xLarge} {
		display: block;
		animation: ${tiltInBottomRight} 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)
			both;

		animation-delay: ${({ noAnimations }) => (noAnimations ? '0.4s' : '3.3s')};
	}
`;
const Button = styled(CustomButton)`
	padding: 2rem 2.5rem;
	font-size: 1.5rem;
	line-height: 0.8;
	letter-spacing: 0.5px;
	text-transform: uppercase;
	animation: ${slideInBottom} 0.5s 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)
		both;

	@media (hover: hover) {
		overflow: visible;

		.before,
		.after {
			position: absolute;
			display: block;
			width: 140%;
			height: 100%;
			left: -20%;
			z-index: -1000;
			transition: all ease-in-out 0.5s;
			background-repeat: no-repeat;
		}

		.before {
			display: none;
			top: -75%;
			background-image: radial-gradient(
					circle,
					var(--color-main-darker) 20%,
					transparent 20%
				),
				radial-gradient(
					circle,
					transparent 20%,
					var(--color-main-darker) 20%,
					transparent 30%
				),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(
					circle,
					transparent 10%,
					var(--color-main-darker) 15%,
					transparent 20%
				),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%);
			background-size: 10% 10%, 20% 20%, 15% 15%, 20% 20%, 18% 18%, 10% 10%,
				15% 15%, 10% 10%, 18% 18%;
		}
		.after {
			display: none;
			bottom: -75%;
			background-image: radial-gradient(
					circle,
					var(--color-main-darker) 20%,
					transparent 20%
				),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(
					circle,
					transparent 10%,
					var(--color-main-darker) 15%,
					transparent 20%
				),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%),
				radial-gradient(circle, var(--color-main-darker) 20%, transparent 20%);
			background-size: 15% 15%, 20% 20%, 18% 18%, 20% 20%, 15% 15%, 10% 10%,
				20% 20%;
		}

		&:before {
			display: none;
			animation: none;
		}

		.before:hover,
		.after:hover {
			height: 0px;
		}
		&:hover {
			background-color: var(--color-main-darker);
			&:after {
				animation: none;
				transform: none;
			}
			.before,
			.after {
				display: block;
				cursor: default;
			}
			.before {
				animation: ${bubblesTop} ease-in-out 0.75s forwards;
			}
			.after {
				animation: ${bubblesBottom} ease-in-out 0.75s forwards;
			}
		}
	}
	@media ${device.xxLarge} {
		margin: 0;
		animation-delay: ${({ noAnimations }) => (noAnimations ? '0.4s' : '3.3s')};
	}
	${({ $secondary }) =>
		$secondary &&
		css`
			color: var(--color-main);
			background: transparent;
			border: 1px solid var(--color-main);
			&:after {
				background: transparent;
			}
			@media (hover: hover) {
				&:hover {
					color: var(--color-primary);
					background-color: var(--color-text);
					border-color: var(--color-text);
					.before,
					.after {
						display: none;
					}
				}
			}
		`}
`;
const Buttons = styled.div`
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 2rem;

	& > * {
		margin: 0;
	}

	/* Left-align with the title and intro, which switch at xLarge */
	@media ${device.xLarge} {
		justify-content: flex-start;
	}
`;
// Styles End

const Header = ({ data: { summary, paragraph, buttons } }) => {
	const [noAnimations] = useContext(AnimationsContext);
	return (
		<Container id='home'>
			<InnerContainer>
				<ContentContainer>
					{/* Trailing dot takes the accent color, like the other section titles */}
					<Title aria-label={siteTitle} noAnimations={noAnimations}>
						{`${siteTitle}.`}
					</Title>
					<Description noAnimations={noAnimations}>
						{summary} {paragraph}
					</Description>
					<Buttons>
						{buttons?.map(({ text, link, variant }) => (
							<Button
								key={link}
								href={link}
								noAnimations={noAnimations}
								$secondary={variant === 'secondary'}
							>
								<span className='before'></span> {text}
								<span className='after'></span>
							</Button>
						))}
					</Buttons>
				</ContentContainer>
				<ComputerContainer noAnimations={noAnimations}>
					<Computer />
				</ComputerContainer>
			</InnerContainer>
		</Container>
	);
};

export default Header;
