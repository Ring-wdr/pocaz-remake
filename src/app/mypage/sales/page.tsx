import * as stylex from "@stylexjs/stylex";
import { colors } from "@/app/global-tokens.stylex";
import { Footer } from "@/components/home";
import { SubPageHeader } from "@/components/ui";
import { createMetadata } from "@/lib/metadata";
import { api } from "@/utils/eden";
import SalesListClient from "./page.client";

export const metadata = createMetadata({
	title: "판매 내역 | POCAZ",
	description: "등록한 포토카드 판매 기록을 확인하세요.",
	path: "/mypage/sales",
	ogTitle: "Sales",
});

const styles = stylex.create({
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
});

export default async function SalesPage() {
	const { data, error } = await api.users.me.sales.get();
	const saleProducts = !error && data ? data.items : [];

	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="판매 내역" backHref="/mypage" />

			<SalesListClient products={saleProducts} />

			<Footer />
		</div>
	);
}
