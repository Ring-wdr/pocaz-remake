import * as stylex from "@stylexjs/stylex";
import type { Metadata, Viewport } from "next";
import { OverlayProvider } from "overlay-kit";
import { Toaster } from "sonner";
import { Layout } from "@/components/home";
import { QueryProvider } from "@/components/providers/query-client-provider";
import { pretendard } from "@/fonts/pretendard";
import { createMetadata } from "@/lib/metadata";
import { getBaseUrl } from "@/utils/url";
import { colors } from "./global-tokens.stylex";
import "./app.css";

export const metadata: Metadata = {
	...createMetadata({
		title: "POCAZ | 포토카드 마켓 & 커뮤니티",
		description:
			"최애 포토카드를 찾고 거래하고 자랑하는 포토카드 거래 커뮤니티",
		path: "/",
		ogTitle: "Home",
	}),
	metadataBase: new URL(getBaseUrl()),
};

// 모바일 브라우저의 주소창 색을 상단 바(bgPrimary)와 맞춘다
export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	const htmlProps = stylex.props(styles.html, styles.reset);

	return (
		<html
			{...htmlProps}
			className={`${htmlProps.className} ${pretendard.className}`}
			lang="ko"
		>
			<body {...stylex.props(styles.reset, styles.body)}>
				<QueryProvider>
					<OverlayProvider>
						{/* 알림이 떠 있는 동안에도 상단 바의 뒤로 가기를 누를 수 있게 그 아래에 띄운다 */}
						<Toaster
							richColors
							position="top-center"
							offset={{ top: 80 }}
							mobileOffset={{ top: 80 }}
						/>
						<Layout>{children}</Layout>
					</OverlayProvider>
				</QueryProvider>
			</body>
		</html>
	);
}

const styles = stylex.create({
	html: {
		colorScheme: "light dark",
		backgroundColor: colors.bgPrimary,
	},
	reset: {
		minHeight: "100%",
		margin: 0,
		padding: 0,
	},
	body: {
		color: colors.textPrimary,
	},
});
