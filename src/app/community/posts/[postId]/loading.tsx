import * as stylex from "@stylexjs/stylex";

import { colors, radius, size, spacing } from "@/app/global-tokens.stylex";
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
		paddingTop: spacing.md,
		paddingBottom: spacing.lg,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
	skeletonAuthor: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xs,
		marginBottom: spacing.md,
	},
	skeletonAvatar: {
		width: size.avatarMd,
		height: size.avatarMd,
		borderRadius: radius.full,
		backgroundColor: colors.bgTertiary,
	},
	skeletonInfo: {
		display: "flex",
		flexDirection: "column",
		gap: spacing.xxxs,
	},
	skeletonName: {
		width: 80,
		height: 16,
		borderRadius: radius.sm,
		backgroundColor: colors.bgTertiary,
	},
	skeletonDate: {
		width: 120,
		height: 14,
		borderRadius: radius.sm,
		backgroundColor: colors.bgTertiary,
	},
	skeletonContent: {
		display: "flex",
		flexDirection: "column",
		gap: spacing.xs,
		marginBottom: spacing.md,
	},
	skeletonLine: {
		height: 16,
		borderRadius: radius.sm,
		backgroundColor: colors.bgTertiary,
	},
	skeletonLineFull: {
		width: "100%",
	},
	skeletonLineHalf: {
		width: "60%",
	},
});

export default function PostDetailLoading() {
	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="게시글" backHref="/community" />

			<div {...stylex.props(styles.content)}>
				<div {...stylex.props(styles.skeletonAuthor)}>
					<div {...stylex.props(styles.skeletonAvatar)} />
					<div {...stylex.props(styles.skeletonInfo)}>
						<div {...stylex.props(styles.skeletonName)} />
						<div {...stylex.props(styles.skeletonDate)} />
					</div>
				</div>

				<div {...stylex.props(styles.skeletonContent)}>
					<div
						{...stylex.props(styles.skeletonLine, styles.skeletonLineFull)}
					/>
					<div
						{...stylex.props(styles.skeletonLine, styles.skeletonLineFull)}
					/>
					<div
						{...stylex.props(styles.skeletonLine, styles.skeletonLineHalf)}
					/>
				</div>
			</div>
		</div>
	);
}
