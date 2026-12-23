"use client";

import type { MarketFilterValue } from "../types";
import ChipGroup from "./chip-group";
import FilterChip from "./filter-chip";

const filters: { id: MarketFilterValue; name: string }[] = [
	{ id: "all", name: "전체" },
	{ id: "available", name: "판매중" },
	{ id: "reserved", name: "예약중" },
	{ id: "sold", name: "판매완료" },
];

type FilterTabsProps = {
	value: MarketFilterValue;
	onFilterChange: (filter: MarketFilterValue) => void;
};

/** 판매 상태(판매중~판매완료)로 거르는 칩 줄 */
export default function FilterTabs({ value, onFilterChange }: FilterTabsProps) {
	return (
		<ChipGroup label="판매 상태">
			{filters.map((filter) => (
				<FilterChip
					key={filter.id}
					active={value === filter.id}
					onClick={() => onFilterChange(filter.id)}
				>
					{filter.name}
				</FilterChip>
			))}
		</ChipGroup>
	);
}
