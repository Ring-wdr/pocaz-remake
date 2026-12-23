"use client";

import * as stylex from "@stylexjs/stylex";
import { useRef, useState, useTransition } from "react";

import { colors, fontSize, spacing } from "@/app/global-tokens.stylex";
import { useRestoredState } from "@/hooks";
import type { ArtistTag } from "@/types/entities";
import { getMarketList } from "../data/get-market-list";
import type {
	InitialGroupArtists,
	MarketConditionFilterValue,
	MarketFilterValue,
	MarketListFilters,
	MarketListItem,
	MarketListState,
	MarketSortValue,
} from "../types";
import EmptyState from "./empty-state";
import FilterBar from "./filter-bar";
import LoadMoreForm from "./load-more-form";
import MarketGrid from "./market-grid";
import { updateMarketQueryString } from "./update-query-string";

const styles = stylex.create({
	errorText: {
		marginTop: spacing.sm,
		textAlign: "center",
		color: colors.statusError,
		fontSize: fontSize.sm,
	},
});

type MarketListClientProps = {
	initialState: MarketListState;
	initialFilters: MarketListFilters;
	/** 그룹 칩 줄에 놓을 그룹 전체 목록. 비어 있으면 그룹 칩 줄을 그리지 않는다 */
	groups: ArtistTag[];
	/** 주소창에 그룹이 있을 때 서버가 미리 가져온 그 그룹의 멤버 목록 */
	initialGroupArtists: InitialGroupArtists | null;
	limit: number;
};

const mergeItems = (existing: MarketListItem[], incoming: MarketListItem[]) => {
	const map = new Map<string, MarketListItem>();
	existing.forEach((item) => {
		map.set(item.id, item);
	});
	incoming.forEach((item) => {
		map.set(item.id, item);
	});
	return Array.from(map.values());
};

export default function MarketListClient({
	initialState,
	initialFilters,
	groups,
	initialGroupArtists,
	limit,
}: MarketListClientProps) {
	const [state, setState] = useRestoredState(initialState);
	const [appliedFilters, setAppliedFilters] = useRestoredState(initialFilters);
	const { status, condition, negotiable, groupId, artistId, sort } =
		appliedFilters;
	const [keywordInput, setKeywordInput] = useState(appliedFilters.keyword);
	const [isPending, startTransition] = useTransition();
	// 필터를 빠르게 바꾸면 요청이 겹친다. 마지막에 보낸 요청의 응답만 반영한다.
	const latestRequestRef = useRef(0);

	const replaceList = (nextFilters: MarketListFilters) => {
		setAppliedFilters(nextFilters);
		updateMarketQueryString(nextFilters);
		const requestId = ++latestRequestRef.current;
		startTransition(async () => {
			const { data, error } = await getMarketList({
				...nextFilters,
				cursor: null,
				limit,
			});
			if (requestId !== latestRequestRef.current) return;

			if (error || !data) {
				setState((prev) => ({ ...prev, error: "상품을 불러올 수 없습니다" }));
				return;
			}

			setState({
				items: data.items,
				nextCursor: data.nextCursor,
				hasMore: data.hasMore,
				error: null,
			});
		});
	};

	const appendList = () => {
		if (!state.nextCursor || isPending) return;

		const requestId = ++latestRequestRef.current;
		startTransition(async () => {
			const { data, error } = await getMarketList({
				...appliedFilters,
				cursor: state.nextCursor,
				limit,
			});
			// 그사이 필터가 바뀌었으면 이전 조건의 다음 페이지를 붙이지 않는다
			if (requestId !== latestRequestRef.current) return;

			if (error || !data) {
				setState((prev) => ({
					...prev,
					error: "상품을 더 불러오지 못했습니다. 다시 시도해 주세요.",
				}));
				return;
			}

			setState((prev) => ({
				items: mergeItems(prev.items, data.items),
				nextCursor: data.nextCursor,
				hasMore: data.hasMore,
				error: null,
			}));
		});
	};

	// 입력창에 적어 둔 검색어까지 포함한, 지금 화면에 보이는 필터 값
	const currentFilters: MarketListFilters = {
		...appliedFilters,
		keyword: keywordInput.trim(),
	};

	const handleKeywordSubmit = (value: string) => {
		const nextKeyword = value.trim();
		setKeywordInput(nextKeyword);
		replaceList({ ...currentFilters, keyword: nextKeyword });
	};

	const handleKeywordClear = () => {
		// 검색 결과를 보던 중이면 검색어 없는 목록으로 되돌린다. 입력만 하고 아직 검색하지 않았으면 목록은 그대로다
		if (appliedFilters.keyword) replaceList({ ...currentFilters, keyword: "" });
	};

	const handleStatusChange = (value: MarketFilterValue) => {
		replaceList({ ...currentFilters, status: value });
	};

	const handleConditionChange = (value: MarketConditionFilterValue) => {
		replaceList({ ...currentFilters, condition: value });
	};

	const handleNegotiableChange = (value: boolean) => {
		replaceList({ ...currentFilters, negotiable: value });
	};

	const handleGroupChange = (value: string | null) => {
		// 멤버는 그룹에 딸려 있으므로 그룹을 바꾸면 멤버 선택은 풀린다
		replaceList({ ...currentFilters, groupId: value, artistId: null });
	};

	const handleArtistChange = (value: string | null) => {
		replaceList({ ...currentFilters, artistId: value });
	};

	const handleSortChange = (value: MarketSortValue) => {
		replaceList({ ...currentFilters, sort: value });
	};

	const hasItems = state.items.length > 0;
	const loadMoreDisabled = isPending || !state.nextCursor;

	const filterBar = (
		<FilterBar
			keyword={keywordInput}
			status={status}
			condition={condition}
			negotiable={negotiable}
			groups={groups}
			groupId={groupId}
			artistId={artistId}
			initialGroupArtists={initialGroupArtists}
			sort={sort}
			onKeywordChange={setKeywordInput}
			onKeywordSubmit={handleKeywordSubmit}
			onKeywordClear={handleKeywordClear}
			onStatusChange={handleStatusChange}
			onConditionChange={handleConditionChange}
			onNegotiableChange={handleNegotiableChange}
			onGroupChange={handleGroupChange}
			onArtistChange={handleArtistChange}
			onSortChange={handleSortChange}
		/>
	);

	if (!hasItems) {
		return (
			<>
				{filterBar}
				<EmptyState error={state.error} />
			</>
		);
	}

	return (
		<>
			{filterBar}

			<MarketGrid items={state.items} pending={isPending} />

			{state.error && (
				<output aria-live="polite" {...stylex.props(styles.errorText)}>
					{state.error}
				</output>
			)}

			{state.hasMore && (
				<LoadMoreForm
					onLoadMore={appendList}
					pending={isPending}
					disabled={loadMoreDisabled}
				/>
			)}
		</>
	);
}
