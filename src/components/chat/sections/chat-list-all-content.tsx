"use client";

import * as stylex from "@stylexjs/stylex";
import { Suspense } from "@suspensive/react";
import { SuspenseInfiniteQuery } from "@suspensive/react-query-5";
import {
	Filter,
	type LucideIcon,
	MessageCircleHeart,
	Search,
	ShoppingBag,
	X,
} from "lucide-react";
import { useDeferredValue, useRef, useState } from "react";
import { useDebounceValue } from "usehooks-ts";

import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import { ChatListSkeleton } from "@/components/chat/skeletons";
import { QueryErrorBoundary } from "@/components/providers/query-error-boundary";
import { chatListAllInfiniteQueryOptions } from "@/lib/queries/markets";
import { ChatListClientView } from "./chat-list-section.client";

const styles = stylex.create({
	errorContainer: {
		marginBottom: spacing.sm,
		paddingTop: spacing.md,
		paddingBottom: spacing.md,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		backgroundColor: colors.bgSecondary,
		borderRadius: radius.md,
		borderLeftWidth: 4,
		borderLeftStyle: "solid",
		borderLeftColor: colors.statusError,
	},
	errorTitle: {
		margin: 0,
		marginBottom: spacing.xxxs,
		fontSize: fontSize.md,
		fontWeight: fontWeight.semibold,
		color: colors.textSecondary,
	},
	errorDesc: {
		margin: 0,
		fontSize: fontSize.sm,
		color: colors.textMuted,
	},
	searchBar: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xxs,
		minHeight: "44px",
		paddingLeft: spacing.sm,
		paddingRight: spacing.xxxs,
		backgroundColor: colors.bgTertiary,
		borderRadius: radius.md,
		// 입력칸 대신 검색창 전체에 포커스 테두리를 그린다
		outlineWidth: 2,
		outlineStyle: {
			default: "none",
			":focus-within": "solid",
		},
		outlineColor: colors.accentPrimary,
	},
	searchIcon: {
		color: colors.textPlaceholder,
		flexShrink: 0,
	},
	searchInput: {
		flex: 1,
		minWidth: 0,
		fontSize: fontSize.md,
		backgroundColor: "transparent",
		borderWidth: 0,
		outlineWidth: 0,
		color: colors.textSecondary,
		"::placeholder": {
			color: colors.textPlaceholder,
		},
	},
	clearButton: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		flexShrink: 0,
		width: "36px",
		height: "36px",
		backgroundColor: "transparent",
		borderRadius: radius.full,
		borderWidth: 0,
		cursor: "pointer",
		color: colors.textMuted,
	},
	// fieldset의 기본 테두리·여백을 없앤 버튼 묶음
	filterTabs: {
		display: "flex",
		gap: spacing.xxs,
		minWidth: 0,
		margin: 0,
		padding: 0,
		borderWidth: 0,
	},
	srOnly: {
		position: "absolute",
		width: "1px",
		height: "1px",
		padding: 0,
		margin: "-1px",
		overflow: "hidden",
		clip: "rect(0, 0, 0, 0)",
		whiteSpace: "nowrap",
		borderWidth: 0,
	},
	filterTab: {
		display: "flex",
		alignItems: "center",
		gap: spacing.xxxs,
		minHeight: "36px",
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		fontSize: fontSize.sm,
		fontWeight: fontWeight.medium,
		color: colors.textMuted,
		backgroundColor: colors.bgTertiary,
		borderRadius: radius.md,
		borderWidth: 0,
		cursor: "pointer",
	},
	filterTabActive: {
		color: colors.accentPrimary,
		backgroundColor: colors.accentPrimaryBg,
	},
	container: {
		display: "flex",
		flexDirection: "column",
		gap: spacing.sm,
	},
});

interface ErrorFallbackProps {
	title: string;
	description?: string;
}

function ErrorFallback({ title, description }: ErrorFallbackProps) {
	return (
		<div role="alert" {...stylex.props(styles.errorContainer)}>
			<p {...stylex.props(styles.errorTitle)}>{title}</p>
			{description && <p {...stylex.props(styles.errorDesc)}>{description}</p>}
		</div>
	);
}

type FilterType = "all" | "trading" | "general";

const FILTERS: { value: FilterType; label: string; icon: LucideIcon }[] = [
	{ value: "all", label: "전체", icon: Filter },
	{ value: "trading", label: "거래", icon: ShoppingBag },
	{ value: "general", label: "일반", icon: MessageCircleHeart },
];

interface ChatListAllContentInnerProps {
	keyword: string;
	filter: FilterType;
}

function ChatListAllContentInner({
	keyword,
	filter,
}: ChatListAllContentInnerProps) {
	const loadMoreRef = useRef<HTMLDivElement>(null);

	return (
		<QueryErrorBoundary
			fallback={() => (
				<ErrorFallback
					title="채팅방을 불러오지 못했습니다"
					description="잠시 후 다시 시도해주세요"
				/>
			)}
		>
			<Suspense clientOnly fallback={<ChatListSkeleton showFilters />}>
				<SuspenseInfiniteQuery
					{...chatListAllInfiniteQueryOptions(
						keyword,
						filter !== "all" ? filter : undefined,
					)}
				>
					{({
						data: { pages },
						fetchNextPage,
						hasNextPage,
						isFetchingNextPage,
					}) => {
						const allRooms = pages.flatMap((page) => page.rooms);

						return (
							<ChatListClientView
								rooms={allRooms}
								isLoadingMore={isFetchingNextPage}
								hasMore={hasNextPage}
								loadMoreRef={loadMoreRef}
								isFiltered={keyword !== "" || filter !== "all"}
								onLoadMore={fetchNextPage}
							/>
						);
					}}
				</SuspenseInfiniteQuery>
			</Suspense>
		</QueryErrorBoundary>
	);
}

export function ChatListAllContent() {
	const [keyword, setKeyword] = useState("");
	const [filter, setFilter] = useState<FilterType>("all");
	const [debouncedKeyword] = useDebounceValue(keyword, 300);
	const deferredKeyword = useDeferredValue(debouncedKeyword);

	return (
		<div {...stylex.props(styles.container)}>
			<div {...stylex.props(styles.searchBar)}>
				<Search
					size={18}
					aria-hidden="true"
					{...stylex.props(styles.searchIcon)}
				/>
				<input
					type="search"
					aria-label="채팅방 검색"
					placeholder="채팅방 검색"
					value={keyword}
					onChange={(e) => setKeyword(e.target.value)}
					{...stylex.props(styles.searchInput)}
				/>
				{keyword && (
					<button
						aria-label="검색어 지우기"
						type="button"
						onClick={() => setKeyword("")}
						{...stylex.props(styles.clearButton)}
					>
						<X size={16} aria-hidden="true" />
					</button>
				)}
			</div>

			<fieldset {...stylex.props(styles.filterTabs)}>
				<legend {...stylex.props(styles.srOnly)}>채팅방 종류</legend>
				{FILTERS.map(({ value, label, icon: Icon }) => (
					<button
						key={value}
						type="button"
						aria-pressed={filter === value}
						onClick={() => setFilter(value)}
						{...stylex.props(
							styles.filterTab,
							filter === value && styles.filterTabActive,
						)}
					>
						<Icon size={14} aria-hidden="true" />
						{label}
					</button>
				))}
			</fieldset>
			<ChatListAllContentInner keyword={deferredKeyword} filter={filter} />
		</div>
	);
}
