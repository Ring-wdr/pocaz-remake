import * as stylex from "@stylexjs/stylex";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import {
	colors,
	fontSize,
	fontWeight,
	spacing,
} from "@/app/global-tokens.stylex";
import { api } from "@/utils/eden";
import { layoutStyles } from "../layout-constants.stylex";

const styles = stylex.create({
	boardBoast: {
		marginBottom: spacing.md,
	},
	subject: {
		marginBottom: spacing.sm,
	},
	subjectTitle: {
		margin: 0,
		fontSize: fontSize.xl,
		fontWeight: fontWeight.extrabold,
		color: colors.textPrimary,
	},
	// 아래 "최근 게시물"과 같이 화살표를 붙여, 제목을 누르면 목록으로 간다는 것을 보여 준다
	subjectLink: {
		display: "inline-flex",
		alignItems: "center",
		color: "inherit",
		textDecoration: "none",
	},
	subjectDesc: {
		color: colors.textMuted,
		fontSize: fontSize.md,
		margin: 0,
	},
	boastGrid: {
		display: "grid",
		gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
		listStyle: "none",
		margin: 0,
		padding: 0,
	},
	boastItem: {
		height: "144px",
	},
	boastButton: {
		display: "block",
		width: "100%",
		height: "100%",
		// 사진끼리 붙어 있어 옆 사진에 가리지 않도록 포커스 테두리를 안쪽에 그린다
		outlineOffset: "-2px",
	},
	boastImage: {
		width: "100%",
		height: "100%",
		objectFit: "cover",
	},
	placeholderImage: {
		width: "100%",
		height: "100%",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.bgSecondary,
		color: colors.textMuted,
		fontSize: fontSize.xs,
	},
	emptyState: {
		height: "432px", // 144px * 3 rows
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.bgSecondary,
		color: colors.textMuted,
		fontSize: fontSize.md,
		borderRadius: "8px",
	},
});

interface BoastPost {
	id: string;
	/** 사진 대신 읽어 줄 글의 내용 */
	label: string;
	imageUrl: string | null;
}

async function getBoastPosts(): Promise<BoastPost[]> {
	const { data, error } = await api.posts.get({
		query: { limit: 9, category: "boast" },
	});

	if (error || !data) {
		return [];
	}

	return data.items.map((post) => ({
		id: post.id,
		label: post.content.slice(0, 40),
		imageUrl: post.images[0]?.imageUrl ?? null,
	}));
}

export default async function BoastGallerySection() {
	const posts = await getBoastPosts();

	return (
		<div {...stylex.props(styles.boardBoast)}>
			<div {...stylex.props(styles.subject)}>
				<h2 {...stylex.props(styles.subjectTitle)}>
					<Link href="/community/boast" {...stylex.props(styles.subjectLink)}>
						포꾸 자랑
						<ChevronRight size={24} aria-hidden="true" />
					</Link>
				</h2>
				<p {...stylex.props(styles.subjectDesc)}>
					하늘 아래 똑같은 포카는 없다 🤩
				</p>
			</div>
			<div>
				{posts.length === 0 ? (
					<div
						{...stylex.props(
							styles.emptyState,
							layoutStyles.boastGridMinHeight,
						)}
					>
						아직 자랑 게시물이 없어요
					</div>
				) : (
					<ul {...stylex.props(styles.boastGrid)}>
						{posts.map((post) => (
							<li key={post.id} {...stylex.props(styles.boastItem)}>
								<Link
									href={`/community/posts/${post.id}`}
									{...stylex.props(styles.boastButton)}
								>
									{post.imageUrl ? (
										<img
											src={post.imageUrl}
											{...stylex.props(styles.boastImage)}
											alt={post.label}
										/>
									) : (
										<div {...stylex.props(styles.placeholderImage)}>
											{post.label}
										</div>
									)}
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}
