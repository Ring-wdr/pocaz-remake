import * as stylex from "@stylexjs/stylex";

import {
	colors,
	fontSize,
	lineHeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import { layoutStyles } from "../layout-constants.stylex";

const shimmer = stylex.keyframes({
	"0%": { backgroundPosition: "-200% 0" },
	"100%": { backgroundPosition: "200% 0" },
});

const styles = stylex.create({
	container: {
		marginBottom: spacing.md,
	},
	titleSkeleton: {
		width: "42%",
		height: `calc(${fontSize.xl} * ${lineHeight.snug})`,
		marginBottom: spacing.xs,
		borderRadius: radius.xs,
		backgroundColor: colors.skeletonBase,
		backgroundImage: `linear-gradient(90deg, ${colors.skeletonBase} 25%, ${colors.skeletonHighlight} 50%, ${colors.skeletonBase} 75%)`,
		backgroundSize: "200% 100%",
		animationName: shimmer,
		animationDuration: "1.5s",
		animationTimingFunction: "ease-in-out",
		animationIterationCount: "infinite",
	},
	list: {
		listStyle: "none",
		margin: 0,
		padding: 0,
	},
	listItem: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		minHeight: "36px",
	},
	titleLine: {
		flex: 1,
		height: `calc(${fontSize.md} * ${lineHeight.normal})`,
		marginRight: spacing.sm,
		borderRadius: radius.xs,
		backgroundColor: colors.skeletonBase,
		backgroundImage: `linear-gradient(90deg, ${colors.skeletonBase} 25%, ${colors.skeletonHighlight} 50%, ${colors.skeletonBase} 75%)`,
		backgroundSize: "200% 100%",
		animationName: shimmer,
		animationDuration: "1.5s",
		animationTimingFunction: "ease-in-out",
		animationIterationCount: "infinite",
	},
	dateLine: {
		width: "28%",
		height: `calc(${fontSize.md} * ${lineHeight.normal})`,
		borderRadius: radius.xs,
		backgroundColor: colors.skeletonBase,
		backgroundImage: `linear-gradient(90deg, ${colors.skeletonBase} 25%, ${colors.skeletonHighlight} 50%, ${colors.skeletonBase} 75%)`,
		backgroundSize: "200% 100%",
		animationName: shimmer,
		animationDuration: "1.5s",
		animationTimingFunction: "ease-in-out",
		animationIterationCount: "infinite",
	},
});

export default function RecentPostsSkeleton() {
	return (
		<div {...stylex.props(styles.container, layoutStyles.recentPostsMinHeight)}>
			<div {...stylex.props(styles.titleSkeleton)} />
			<ul {...stylex.props(styles.list)}>
				{Array.from({ length: 5 }).map((_, index) => (
					<li key={index} {...stylex.props(styles.listItem)}>
						<div {...stylex.props(styles.titleLine)} />
						<div {...stylex.props(styles.dateLine)} />
					</li>
				))}
			</ul>
		</div>
	);
}
