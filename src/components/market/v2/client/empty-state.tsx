"use client";

import * as stylex from "@stylexjs/stylex";
import { Store } from "lucide-react";

import { colors, fontSize, spacing } from "@/app/global-tokens.stylex";

const styles = stylex.create({
	container: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		textAlign: "center",
		paddingTop: spacing.xl,
		paddingBottom: spacing.xl,
		color: colors.textPlaceholder,
	},
	icon: {
		fontSize: "48px",
		marginBottom: spacing.xs,
	},
	text: {
		fontSize: fontSize.md,
		margin: 0,
	},
	error: {
		color: colors.statusError,
	},
});

type EmptyStateProps = {
	error?: string | null;
};

export default function EmptyState({ error }: EmptyStateProps) {
	return (
		<output aria-live="polite" {...stylex.props(styles.container)}>
			<Store size={48} {...stylex.props(styles.icon)} />
			{error ? (
				// 불러오지 못한 것을 결과가 없는 것처럼 보여 주지 않는다
				<p {...stylex.props(styles.text, styles.error)}>{error}</p>
			) : (
				<p {...stylex.props(styles.text)}>조건에 맞는 상품이 없습니다</p>
			)}
		</output>
	);
}
