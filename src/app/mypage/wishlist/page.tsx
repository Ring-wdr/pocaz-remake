import * as stylex from "@stylexjs/stylex";
import { colors } from "@/app/global-tokens.stylex";
import { Footer } from "@/components/home";
import { SubPageHeader } from "@/components/ui";
import { createMetadata } from "@/lib/metadata";
import { api } from "@/utils/eden";
import WishlistClient from "./page.client";

export const metadata = createMetadata({
	title: "위시리스트 | POCAZ",
	description: "찜한 포토카드 상품을 한 번에 확인하세요.",
	path: "/mypage/wishlist",
	ogTitle: "Wishlist",
});

const styles = stylex.create({
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
});

export default async function WishlistPage() {
	const { data, error } = await api.users.me.wishlist.get();
	const wishlistProducts = !error && data ? data.items : [];

	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="찜 목록" backHref="/mypage" />

			<WishlistClient products={wishlistProducts} />

			<Footer />
		</div>
	);
}
