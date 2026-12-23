"use client";

import * as stylex from "@stylexjs/stylex";
import { useId } from "react";

import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import type { MarketSortValue } from "../types";

const styles = stylex.create({
	container: {
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: spacing.xxs,
	},
	label: {
		fontSize: fontSize.sm,
		color: colors.textMuted,
		margin: 0,
	},
	select: {
		minHeight: "36px",
		paddingLeft: spacing.xs,
		paddingRight: spacing.xs,
		fontSize: fontSize.sm,
		fontWeight: fontWeight.medium,
		color: colors.textSecondary,
		backgroundColor: colors.bgTertiary,
		borderWidth: 1,
		borderStyle: "solid",
		borderColor: colors.borderPrimary,
		borderRadius: radius.sm,
	},
});

type SortSelectProps = {
	value: MarketSortValue;
	onChange: (value: MarketSortValue) => void;
};

/**
 * 정렬 선택. 목록을 새로 받는 동안에도 잠그지 않는다. 잠그면 키보드로 고른 직후 포커스가 사라지고,
 * 겹친 요청은 목록 쪽에서 마지막 것만 반영한다.
 */
export default function SortSelect({ value, onChange }: SortSelectProps) {
	const id = useId();

	return (
		<div {...stylex.props(styles.container)}>
			<label htmlFor={id} {...stylex.props(styles.label)}>
				정렬
			</label>
			<select
				id={id}
				value={value}
				onChange={(event) => onChange(event.target.value as MarketSortValue)}
				{...stylex.props(styles.select)}
			>
				<option value="latest">최신순</option>
				<option value="priceAsc">낮은 가격순</option>
				<option value="priceDesc">높은 가격순</option>
			</select>
		</div>
	);
}
