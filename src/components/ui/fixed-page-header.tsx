import * as stylex from "@stylexjs/stylex";
import type { ComponentProps, ReactNode } from "react";

import {
	colors,
	fontSize,
	fontWeight,
	size,
	spacing,
} from "@/app/global-tokens.stylex";
import { BackLink } from "./back-link";

const styles = stylex.create({
	root: {
		position: "sticky",
		top: 0,
		left: 0,
		right: 0,
		width: "100%",
		backgroundColor: colors.bgPrimary,
		borderBottomWidth: 1,
		borderBottomStyle: "solid",
		borderBottomColor: colors.borderPrimary,
		zIndex: 501,
	},
	content: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: spacing.sm,
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		// 오른쪽 버튼이 있든 없든 상단 바 높이가 같게 한다
		minHeight: `calc(${size.touchTarget} + ${spacing.xs} * 2)`,
	},
	// 뒤로 가기가 있는 하위 화면. 버튼 자체에 여백이 있어 바깥 여백을 줄인다
	contentSub: {
		gap: spacing.xxs,
		paddingTop: spacing.xxs,
		paddingBottom: spacing.xxs,
		paddingLeft: spacing.xxs,
		paddingRight: spacing.xs,
		minHeight: `calc(${size.touchTarget} + ${spacing.xxs} * 2)`,
	},
	leading: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xxxs,
		flex: 1,
		minWidth: 0,
	},
	title: {
		margin: 0,
		minWidth: 0,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
		fontSize: fontSize.xl,
		fontWeight: fontWeight.extrabold,
		color: colors.textPrimary,
	},
	titleSub: {
		fontSize: fontSize.lg,
		fontWeight: fontWeight.semibold,
		color: colors.textSecondary,
	},
	trailing: {
		display: "flex",
		alignItems: "center",
		flexShrink: 0,
		gap: spacing.xs,
	},
});

interface FixedPageHeaderProps {
	title: string;
	trailing?: ReactNode;
}

/** 하단 메뉴에서 바로 여는 화면(마켓, 채팅, 커뮤니티, 마이페이지)의 상단 바. 스크롤해도 위에 고정된다 */
export function FixedPageHeader({ title, trailing }: FixedPageHeaderProps) {
	return (
		<header {...stylex.props(styles.root)}>
			<div {...stylex.props(styles.content)}>
				<div {...stylex.props(styles.leading)}>
					<h1 {...stylex.props(styles.title)}>{title}</h1>
				</div>
				{trailing ? (
					<div {...stylex.props(styles.trailing)}>{trailing}</div>
				) : null}
			</div>
		</header>
	);
}

interface SubPageHeaderProps extends FixedPageHeaderProps {
	/** 앱 안에서 보던 이전 화면이 없을 때 뒤로 가기가 갈 상위 화면 */
	backHref: ComponentProps<typeof BackLink>["href"];
}

/** 뒤로 가기 버튼이 있는 하위 화면(상세, 작성, 설정 등)의 상단 바. 스크롤해도 위에 고정된다 */
export function SubPageHeader({
	title,
	backHref,
	trailing,
}: SubPageHeaderProps) {
	return (
		<header {...stylex.props(styles.root)}>
			<div {...stylex.props(styles.content, styles.contentSub)}>
				<div {...stylex.props(styles.leading)}>
					<BackLink href={backHref} />
					<h1 {...stylex.props(styles.title, styles.titleSub)}>{title}</h1>
				</div>
				{trailing ? (
					<div {...stylex.props(styles.trailing)}>{trailing}</div>
				) : null}
			</div>
		</header>
	);
}
