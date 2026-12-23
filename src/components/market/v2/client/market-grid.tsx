"use client";

import * as stylex from "@stylexjs/stylex";

import { spacing } from "@/app/global-tokens.stylex";
import type { MarketListItem } from "../types";
import MarketGridItem from "./market-grid-item";

const styles = stylex.create({
	grid: {
		display: "grid",
		// 1fr의 최소 폭은 내용 폭이라, 상품명이 길면 줄이지 않고 화면 밖으로 넘친다. 최소 폭을 0으로 둔다
		gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
		columnGap: spacing.xs,
		rowGap: spacing.sm,
		listStyleType: "none",
		margin: 0,
		padding: 0,
		transition: "opacity 0.15s ease",
	},
	// 필터를 바꿔 새 목록을 받는 동안 지금 목록이 이전 결과임을 보여 준다
	gridPending: {
		opacity: 0.5,
	},
});

type MarketGridProps = {
	items: MarketListItem[];
	pending: boolean;
};

export default function MarketGrid({ items, pending }: MarketGridProps) {
	return (
		<ul
			{...stylex.props(styles.grid, pending && styles.gridPending)}
			aria-busy={pending}
		>
			{items.map((item) => (
				<li key={item.id}>
					<MarketGridItem item={item} />
				</li>
			))}
		</ul>
	);
}
