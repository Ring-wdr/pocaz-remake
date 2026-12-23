"use client";

import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
	colors,
	fontSize,
	fontWeight,
	spacing,
} from "@/app/global-tokens.stylex";
import { NotificationBell } from "@/components/notifications/notification-bell";

const styles = stylex.create({
	header: {
		position: "sticky",
		top: 0,
		left: 0,
		width: "100%",
		color: colors.textPrimary,
		backgroundColor: colors.bgPrimary,
		borderBottomWidth: 1,
		borderBottomStyle: "solid",
		borderBottomColor: colors.borderPrimary,
		zIndex: 501,
	},
	logo: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
	logoText: {
		fontStyle: "italic",
		fontSize: fontSize.xxl,
		fontWeight: fontWeight.black,
		letterSpacing: "-2px",
	},
	logoLink: {
		color: "inherit",
		textDecoration: "none",
	},
	logoDot: {
		color: colors.brandPrimary,
	},
});

/** 홈의 상단 바. 다른 화면은 각자 FixedPageHeader나 SubPageHeader를 그린다 */
export default function Header() {
	const pathname = usePathname();

	if (pathname !== "/") return null;

	return (
		<header {...stylex.props(styles.header)}>
			<div {...stylex.props(styles.logo)}>
				<h1 {...stylex.props(styles.logoText)}>
					<Link href="/" {...stylex.props(styles.logoLink)}>
						POCAZ<span {...stylex.props(styles.logoDot)}>.</span>
					</Link>
				</h1>
				<NotificationBell />
			</div>
		</header>
	);
}
