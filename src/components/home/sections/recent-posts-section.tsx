import * as stylex from "@stylexjs/stylex";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import {
	colors,
	fontSize,
	fontWeight,
	spacing,
} from "@/app/global-tokens.stylex";
import { formatDate, toIsoDateTime } from "@/utils/date";
import { api } from "@/utils/eden";
import { layoutStyles } from "../layout-constants.stylex";

const styles = stylex.create({
	boardWrap: {
		marginBottom: spacing.md,
	},
	sectionTitle: {
		margin: 0,
		marginBottom: spacing.xs,
		fontSize: fontSize.xl,
		fontWeight: fontWeight.extrabold,
		color: colors.textPrimary,
	},
	sectionLink: {
		display: "inline-flex",
		alignItems: "center",
		color: "inherit",
		textDecoration: "none",
	},
	boardList: {
		minHeight: "180px", // 5줄 × 36px
	},
	boardListUl: {
		listStyle: "none",
		margin: 0,
		padding: 0,
	},
	boardItemLink: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: spacing.sm,
		minHeight: "36px",
		textDecoration: "none",
	},
	boardItemTitle: {
		minWidth: 0,
		fontSize: fontSize.md,
		fontWeight: fontWeight.normal,
		whiteSpace: "nowrap",
		textOverflow: "ellipsis",
		overflow: "hidden",
		color: colors.textPrimary,
	},
	boardItemTime: {
		flexShrink: 0,
		fontSize: fontSize.sm,
		color: colors.textMuted,
	},
	emptyState: {
		height: "180px",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.bgSecondary,
		color: colors.textMuted,
		fontSize: fontSize.md,
		borderRadius: "8px",
	},
});

interface Post {
	id: string;
	content: string;
	createdAt: string;
}

async function getRecentPosts(): Promise<Post[]> {
	const { data, error } = await api.posts.get({
		query: { limit: 5 },
		fetch: { next: { revalidate: 120 } },
	});

	if (error || !data) {
		return [];
	}

	return data.items;
}

export default async function RecentPostsSection() {
	const posts = await getRecentPosts();

	return (
		<div {...stylex.props(styles.boardWrap, layoutStyles.recentPostsMinHeight)}>
			<h2 {...stylex.props(styles.sectionTitle)}>
				<Link href="/community" {...stylex.props(styles.sectionLink)}>
					최근 게시물
					<ChevronRight size={24} aria-hidden="true" />
				</Link>
			</h2>
			<div {...stylex.props(styles.boardList)}>
				{posts.length === 0 ? (
					<div {...stylex.props(styles.emptyState)}>아직 게시물이 없어요</div>
				) : (
					<ul {...stylex.props(styles.boardListUl)}>
						{posts.map((post) => {
							return (
								<li key={post.id}>
									<Link
										href={`/community/posts/${post.id}`}
										{...stylex.props(styles.boardItemLink)}
									>
										<span {...stylex.props(styles.boardItemTitle)}>
											{post.content}
										</span>
										<time
											dateTime={toIsoDateTime(post.createdAt)}
											{...stylex.props(styles.boardItemTime)}
										>
											{formatDate(post.createdAt)}
										</time>
									</Link>
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</div>
	);
}
