import * as stylex from "@stylexjs/stylex";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import { MainPocaItem } from "@/components/home";
import type { MarketItem } from "@/types/entities";
import { api } from "@/utils/eden";
import { layoutStyles } from "../layout-constants.stylex";

const styles = stylex.create({
	newPoca: {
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
	emptyState: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.bgSecondary,
		color: colors.textMuted,
		fontSize: fontSize.md,
		borderRadius: radius.md,
	},
});

async function getRecentPocaItems(): Promise<MarketItem[]> {
	const { data, error } = await api.markets.get({
		query: { limit: 5 },
	});

	if (error || !data) {
		return [];
	}

	return data.items;
}

export default async function RecentPocaSection() {
	const items = await getRecentPocaItems();

	return (
		<div {...stylex.props(styles.newPoca, layoutStyles.pocaSectionMinHeight)}>
			<div {...stylex.props(styles.subject)}>
				<h2 {...stylex.props(styles.subjectTitle)}>
					<Link href="/market" {...stylex.props(styles.subjectLink)}>
						최근 올라온 포카
						<ChevronRight size={24} aria-hidden="true" />
					</Link>
				</h2>
				<p {...stylex.props(styles.subjectDesc)}>
					어제 컴백한 내 가수가 이 세계 포카?! ✨
				</p>
			</div>
			{items.length === 0 ? (
				<div {...stylex.props(styles.emptyState, layoutStyles.pocaEmptyHeight)}>
					아직 등록된 상품이 없어요
				</div>
			) : (
				<MainPocaItem items={items} />
			)}
		</div>
	);
}
