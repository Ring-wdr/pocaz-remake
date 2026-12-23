import * as stylex from "@stylexjs/stylex";
import Link from "next/link";

import { colors, fontSize, spacing } from "@/app/global-tokens.stylex";
import { SubPageHeader } from "@/components/ui";

const styles = stylex.create({
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
	content: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		paddingTop: spacing.xxxl,
		paddingBottom: spacing.xxxl,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
	message: {
		fontSize: fontSize.base,
		color: colors.textPlaceholder,
		margin: 0,
		marginBottom: spacing.xs,
	},
	link: {
		display: "inline-flex",
		alignItems: "center",
		minHeight: "40px",
		fontSize: fontSize.md,
		color: colors.accentPrimary,
		textDecoration: "none",
	},
});

export default function PostNotFound() {
	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="게시글" backHref="/community" />

			<div {...stylex.props(styles.content)}>
				<p {...stylex.props(styles.message)}>게시글을 찾을 수 없습니다</p>
				<Link href="/community" {...stylex.props(styles.link)}>
					커뮤니티로 돌아가기
				</Link>
			</div>
		</div>
	);
}
