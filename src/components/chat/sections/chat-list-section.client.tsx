"use client";

import * as stylex from "@stylexjs/stylex";
import { Loader2, MessageCircleHeart } from "lucide-react";
import { useEffect, useRef } from "react";
import {
	colors,
	fontSize,
	fontWeight,
	spacing,
} from "@/app/global-tokens.stylex";
import { ChatListItem } from "@/components/chat/chat-list-item";
import type { ChatRoomListItem } from "@/types/entities";

const styles = stylex.create({
	container: {
		display: "flex",
		flexDirection: "column",
		gap: spacing.sm,
	},
	emptyState: {
		textAlign: "center",
		paddingTop: spacing.xxl,
		paddingBottom: spacing.xxl,
		color: colors.textPlaceholder,
	},
	emptyIcon: {
		marginBottom: spacing.sm,
	},
	emptyTitle: {
		fontSize: fontSize.base,
		fontWeight: fontWeight.semibold,
		color: colors.textTertiary,
		margin: 0,
		marginBottom: spacing.xxs,
	},
	emptyText: {
		fontSize: fontSize.md,
		margin: 0,
	},
	loadingMore: {
		display: "flex",
		justifyContent: "center",
		paddingTop: spacing.md,
		paddingBottom: spacing.md,
	},
});

const spinKeyframes = stylex.keyframes({
	"0%": { transform: "rotate(0deg)" },
	"100%": { transform: "rotate(360deg)" },
});

const spinnerStyle = stylex.create({
	spinner: {
		animationName: spinKeyframes,
		animationDuration: "1s",
		animationIterationCount: "infinite",
		animationTimingFunction: "linear",
	},
});

export interface ChatListClientViewProps {
	rooms: ChatRoomListItem[];
	isLoadingMore: boolean;
	hasMore: boolean;
	onLoadMore?: () => void;
	loadMoreRef?: React.RefObject<HTMLDivElement | null>;
	/** 검색어나 필터를 건 목록인지. 비었을 때 안내 문구가 달라진다 */
	isFiltered?: boolean;
}

export function ChatListClientView({
	rooms,
	isLoadingMore,
	hasMore,
	onLoadMore,
	loadMoreRef: externalRef,
	isFiltered = false,
}: ChatListClientViewProps) {
	const internalRef = useRef<HTMLDivElement>(null);
	const loadMoreRef = externalRef || internalRef;
	// 무한 스크롤 관찰
	useEffect(() => {
		if (!hasMore || isLoadingMore || !onLoadMore) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
					onLoadMore();
				}
			},
			{ threshold: 0.1 },
		);

		if (loadMoreRef.current) {
			observer.observe(loadMoreRef.current);
		}

		return () => observer.disconnect();
	}, [hasMore, isLoadingMore, onLoadMore, loadMoreRef]);

	if (rooms.length === 0) {
		return (
			<div {...stylex.props(styles.container)}>
				<div {...stylex.props(styles.emptyState)}>
					<MessageCircleHeart
						size={56}
						aria-hidden="true"
						{...stylex.props(styles.emptyIcon)}
					/>
					<h2 {...stylex.props(styles.emptyTitle)}>
						{isFiltered ? "조건에 맞는 채팅방이 없습니다" : "채팅방이 없습니다"}
					</h2>
					<p {...stylex.props(styles.emptyText)}>
						{isFiltered
							? "검색어나 필터를 바꿔 보세요"
							: "마켓에서 상품을 둘러보고 대화를 시작해보세요"}
					</p>
				</div>
			</div>
		);
	}

	return (
		<div {...stylex.props(styles.container)}>
			<div>
				{rooms.map((room) => (
					<ChatListItem key={room.id} room={room} />
				))}
			</div>

			<div ref={loadMoreRef} {...stylex.props(styles.loadingMore)}>
				{isLoadingMore && (
					<Loader2 size={24} {...stylex.props(spinnerStyle.spinner)} />
				)}
			</div>
		</div>
	);
}
