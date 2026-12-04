import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import Typewriter from 'typewriter-effect/dist/core';

const Container = styled.div`
	font-family: var(--font-code);
	font-size: 0.8rem;
	text-align: left;
	color: var(--color-text);
	line-height: 15px;
`;

const Typing = () => {
	const typeRef = useRef(null);

	useEffect(() => {
		const typeWriter = new Typewriter(typeRef.current, {
			autoStart: true,
			loop: true,
		});

		typeWriter
			.start()
			.pauseFor(6500)
			.typeString('Hi there,<br/>')
			.pauseFor(500)
			.typeString("I'm Abdallah.<br/>")
			.pauseFor(1000)
			.typeString('Based in Chiang Mai, Thailand.<br/>')
			.pauseFor(1000)
			.typeString('Senior TypeScript Engineer.<br/><br/>')
			.pauseFor(500)
			.typeString('I work with Cloudflare.')
			.deleteChars(11)
			.pauseFor(500)
			.typeString('PostgreSQL.')
			.deleteChars(11)
			.pauseFor(500)
			.typeString('Sanity.')
			.deleteChars(7)
			.pauseFor(500)
			.typeString('TypeScript.<br/><br/><br/>')
			.pauseFor(1000)
			.typeString('Taking on new contract work, remote.<br/><br/>')
			.pauseFor(1000)
			.typeString(
				"<span style='color: var(--color-main);'><strong>Get in touch.</strong></span>"
			)
			.pauseFor(5000)
			.deleteAll(0);
	});

	return (
		<Container>
			<div ref={typeRef}></div>
		</Container>
	);
};

export default Typing;
