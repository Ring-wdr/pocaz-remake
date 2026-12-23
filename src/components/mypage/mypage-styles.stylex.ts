import * as stylex from "@stylexjs/stylex";
import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";

// Shared by mypage sections and their skeletons so loaded and loading states line up.
export const mypageStyles = stylex.create({
	card: {
		backgroundColor: colors.bgSurface,
		borderWidth: 1,
		borderStyle: "solid",
		borderColor: colors.borderPrimary,
		borderRadius: radius.md,
		overflow: "hidden",
	},
	section: {
		display: "flex",
		flexDirection: "column",
		gap: spacing.xs,
	},
	sectionHeader: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		paddingLeft: spacing.xxxs,
		paddingRight: spacing.xxxs,
	},
	sectionTitle: {
		margin: 0,
		fontSize: fontSize.md,
		fontWeight: fontWeight.semibold,
		color: colors.textMuted,
	},
	moreLink: {
		// 글자보다 넓게 눌리도록 여백을 두고, 그만큼 바깥으로 당겨 줄 높이는 그대로 둔다
		marginTop: "-8px",
		marginBottom: "-8px",
		marginRight: "-8px",
		paddingTop: "8px",
		paddingBottom: "8px",
		paddingLeft: "8px",
		paddingRight: "8px",
		fontSize: fontSize.sm,
		color: colors.textMuted,
		textDecoration: "none",
	},
	row: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xs,
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		textDecoration: "none",
		color: colors.textSecondary,
		borderBottomWidth: {
			default: 1,
			":last-child": 0,
		},
		borderBottomStyle: "solid",
		borderBottomColor: colors.borderPrimary,
	},
	interactive: {
		backgroundColor: {
			default: "transparent",
			":hover": colors.bgTertiary,
		},
		// 카드가 바깥을 잘라 내므로 포커스 테두리를 안쪽에 그린다
		outlineOffset: "-2px",
		transition: "background-color 0.2s ease",
	},
});
