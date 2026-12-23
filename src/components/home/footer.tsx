import * as stylex from "@stylexjs/stylex";
import Link from "next/link";

import {
	colors,
	fontSize,
	fontWeight,
	size,
	spacing,
} from "@/app/global-tokens.stylex";

const styles = stylex.create({
	footer: {
		padding: spacing.sm,
		backgroundColor: colors.footerBg,
	},
	logoText: {
		fontStyle: "italic",
		fontSize: fontSize.lg,
		fontWeight: fontWeight.extrabold,
	},
	logoLink: {
		display: "inline-block",
		paddingTop: spacing.xxxs,
		paddingBottom: spacing.xxxs,
		color: colors.footerLogo,
		textDecoration: "none",
	},
	infoText: {
		color: colors.footerText,
		fontSize: fontSize.sm,
		letterSpacing: "-0.05em",
	},
	links: {
		display: "flex",
		flexWrap: "wrap",
		gap: spacing.sm,
	},
	linkText: {
		display: "inline-flex",
		alignItems: "center",
		minHeight: size.touchTarget,
		color: colors.footerLink,
		fontSize: fontSize.sm,
		textDecoration: "none",
	},
});

export default function Footer() {
	return (
		<footer {...stylex.props(styles.footer)}>
			<p {...stylex.props(styles.logoText)}>
				<Link href="/" {...stylex.props(styles.logoLink)}>
					POCAZ.
				</Link>
			</p>
			<p {...stylex.props(styles.infoText)}>
				서울특별시 영등포구 선유로9길 30 106동 청년취업사관학교 영등포캠퍼스
			</p>
			<p {...stylex.props(styles.infoText)}>
				Copyright by POCAZ. All rights reserved.
			</p>
			<div {...stylex.props(styles.links)}>
				<Link href="/support/privacy" {...stylex.props(styles.linkText)}>
					개인정보처리방침
				</Link>
				<Link href="/support/terms" {...stylex.props(styles.linkText)}>
					이용약관
				</Link>
				<Link href="/support/faq" {...stylex.props(styles.linkText)}>
					자주 묻는 질문
				</Link>
			</div>
		</footer>
	);
}
