"use client";

import * as stylex from "@stylexjs/stylex";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { colors, radius, size, spacing } from "@/app/global-tokens.stylex";

/** 이만큼(px) 내려오면 버튼을 보여 준다 */
const SHOW_AFTER = 400;

const styles = stylex.create({
	wrapper: {
		position: "sticky",
		bottom: "25%",
		height: 0,
		zIndex: 50,
	},
	button: {
		position: "absolute",
		right: spacing.xs,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: size.touchTarget,
		height: size.touchTarget,
		borderWidth: 0,
		borderRadius: radius.full,
		color: colors.textInverse,
		backgroundColor: colors.bgInverse,
		cursor: "pointer",
		opacity: 0,
		transition: "opacity 0.4s, visibility 0.4s",
		// 숨긴 동안에는 키보드와 스크린 리더로도 닿지 않게 한다
		visibility: "hidden",
	},
	buttonActive: {
		opacity: 0.85,
		visibility: "visible",
	},
});

export default function ScrollTopButton() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const updateVisibility = () => setIsVisible(window.scrollY > SHOW_AFTER);

		updateVisibility();
		window.addEventListener("scroll", updateVisibility, { passive: true });
		return () => window.removeEventListener("scroll", updateVisibility);
	}, []);

	const handleTop = () => {
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
	};

	return (
		<div {...stylex.props(styles.wrapper)}>
			<button
				aria-label="맨 위로"
				type="button"
				{...stylex.props(styles.button, isVisible && styles.buttonActive)}
				onClick={handleTop}
			>
				<ChevronUp size={24} aria-hidden="true" />
			</button>
		</div>
	);
}
