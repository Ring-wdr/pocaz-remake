"use client";

import * as stylex from "@stylexjs/stylex";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";

const styles = stylex.create({
	faqItem: {
		backgroundColor: colors.bgSecondary,
		borderRadius: radius.md,
		overflow: "hidden",
	},
	faqQuestion: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: spacing.xs,
		width: "100%",
		minHeight: "44px",
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		fontSize: fontSize.md,
		fontWeight: fontWeight.medium,
		color: colors.textSecondary,
		backgroundColor: "transparent",
		borderWidth: 0,
		cursor: "pointer",
		textAlign: "left",
		// 항목이 바깥을 잘라 내므로 포커스 테두리를 안쪽에 그린다
		outlineOffset: "-2px",
	},
	faqIcon: {
		flexShrink: 0,
		color: colors.textMuted,
		transition: "transform 0.2s ease",
	},
	faqIconOpen: {
		transform: "rotate(180deg)",
	},
	faqAnswer: {
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		fontSize: fontSize.md,
		color: colors.textMuted,
		lineHeight: 1.6,
		whiteSpace: "pre-line",
		borderTopWidth: 1,
		borderTopStyle: "solid",
		borderTopColor: colors.borderPrimary,
	},
});

interface FAQ {
	id: number;
	question: string;
	answer: string;
}

export function FAQItem({ item }: { item: FAQ }) {
	const [isOpen, setIsOpen] = useState(false);
	const answerId = useId();

	return (
		<div {...stylex.props(styles.faqItem)}>
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				aria-expanded={isOpen}
				aria-controls={isOpen ? answerId : undefined}
				{...stylex.props(styles.faqQuestion)}
			>
				<span>{item.question}</span>
				<ChevronDown
					size={18}
					aria-hidden="true"
					{...stylex.props(styles.faqIcon, isOpen && styles.faqIconOpen)}
				/>
			</button>
			{isOpen && (
				<div id={answerId} {...stylex.props(styles.faqAnswer)}>
					{item.answer}
				</div>
			)}
		</div>
	);
}
