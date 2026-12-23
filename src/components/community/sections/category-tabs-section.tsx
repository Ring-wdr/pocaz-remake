"use client";

import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
	colors,
	fontSize,
	fontWeight,
	lineHeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";

const categories = [
	{ id: 0, name: "전체", slug: "" },
	{ id: 1, name: "자유게시판", slug: "free" },
	{ id: 2, name: "포카 자랑", slug: "boast" },
	{ id: 3, name: "정보 공유", slug: "info" },
];

const styles = stylex.create({
	container: {
		display: "flex",
		gap: spacing.xxs,
		marginBottom: spacing.sm,
		// 스크롤 영역은 바깥을 잘라 내므로, 탭의 포커스 테두리가 들어갈 여백을 두고 같은 만큼 바깥으로 당긴다
		marginTop: "-4px",
		marginLeft: "-4px",
		marginRight: "-4px",
		paddingTop: "4px",
		paddingLeft: "4px",
		paddingRight: "4px",
		paddingBottom: spacing.xs,
		borderBottomWidth: 1,
		borderBottomStyle: "solid",
		borderBottomColor: colors.borderPrimary,
		overflowX: "auto",
	},
	tab: {
		display: "inline-flex",
		alignItems: "center",
		flexShrink: 0,
		minHeight: "36px",
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		borderRadius: radius.lg,
		fontSize: fontSize.md,
		lineHeight: lineHeight.snug,
		fontWeight: fontWeight.medium,
		textDecoration: "none",
		whiteSpace: "nowrap",
		backgroundColor: colors.bgTertiary,
		color: colors.textMuted,
		transition: "all 0.2s ease",
	},
	tabActive: {
		backgroundColor: colors.bgInverse,
		color: colors.textInverse,
	},
});

export default function CategoryTabsSection() {
	const pathname = usePathname();

	return (
		<nav aria-label="게시판" {...stylex.props(styles.container)}>
			{categories.map((category) => {
				const href = category.slug
					? `/community/${category.slug}`
					: "/community";
				const isActive =
					pathname === href ||
					(category.slug === "" && pathname === "/community");
				return (
					<Link
						key={category.id}
						href={href}
						aria-current={isActive ? "page" : undefined}
						{...stylex.props(styles.tab, isActive && styles.tabActive)}
					>
						{category.name}
					</Link>
				);
			})}
		</nav>
	);
}
