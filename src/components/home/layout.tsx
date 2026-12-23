import * as stylex from "@stylexjs/stylex";
import { ChevronRight, Star } from "lucide-react";
import Link from "next/link";
import {
	colors,
	fontSize,
	fontWeight,
	radius,
	spacing,
} from "@/app/global-tokens.stylex";
import BackgroundImage from "./background-image";
import BottomMenu from "./bottom-menu";
import Header from "./header";
import ScrollTopButton from "./scroll-top-button";

const TABLET = "@media (max-width: 1023px)" as const;
// 100vh는 모바일에서 주소창 높이까지 포함해, 내용이 짧은 화면도 조금 스크롤된다
const FULL_HEIGHT = "100dvh";

const styles = stylex.create({
	wrapper: {
		position: "relative",
		minHeight: FULL_HEIGHT,
		backgroundColor: colors.accentPrimary,
	},
	contentLayer: {
		position: "relative",
		zIndex: 1,
		minHeight: FULL_HEIGHT,
		isolation: "isolate",
	},
	txtBox: {
		position: "fixed",
		top: "50%",
		left: "50%",
		textAlign: "center",
		marginTop: "-120px",
		marginLeft: "-450px",
		display: {
			default: "block",
			[TABLET]: "none",
		},
	},
	txtBoxInner: {
		marginBottom: spacing.sm,
	},
	starText: {
		display: "flex",
		justifyContent: "center",
		fontSize: fontSize.md,
		fontWeight: fontWeight.bold,
		color: "#ffffff",
	},
	starIcon: {
		color: "#fef08a",
	},
	atozWrapper: {
		position: "relative",
		display: "inline-block",
		marginLeft: "6px",
	},
	atozBg: {
		position: "absolute",
		inset: "-4px",
		backgroundColor: "#000",
		transform: "skewY(-3deg)",
	},
	atozText: {
		position: "relative",
		padding: spacing.xxs,
		fontStyle: "italic",
		color: "#ffffff",
	},
	pocazTitle: {
		marginTop: spacing.md,
		marginBottom: spacing.md,
		color: "#ffffff",
		fontStyle: "italic",
		fontSize: "72px",
		fontWeight: fontWeight.black,
		letterSpacing: "-2px",
	},
	ctaButton: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		marginTop: spacing.sm,
		marginBottom: spacing.sm,
		paddingTop: spacing.sm,
		paddingBottom: spacing.sm,
		paddingLeft: spacing.md,
		paddingRight: spacing.md,
		backgroundColor: "#27272a",
		color: "#ffffff",
		borderRadius: radius.sm,
		borderWidth: 0,
		cursor: "pointer",
		transition: "background-color 0.2s ease-in",
		":hover": {
			backgroundColor: "#18181b",
		},
	},
	ctaLink: {
		display: "inline-flex",
		alignItems: "center",
		gap: "4px",
		color: "#ffffff",
		textDecoration: "none",
	},
	mobileWrap: {
		position: {
			default: "absolute",
			[TABLET]: "static",
		},
		top: 0,
		right: 0,
		width: {
			default: "480px",
			[TABLET]: "100%",
		},
		marginRight: {
			default: "160px",
			[TABLET]: 0,
		},
		minHeight: FULL_HEIGHT,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
	mainContent: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		// 바로가기 링크로 옮겨 온 포커스는 화면 전체를 감싸므로 테두리를 그리지 않는다
		outline: "none",
	},
	// 키보드로 처음 Tab을 눌렀을 때만 보인다
	skipLink: {
		position: "fixed",
		top: spacing.xs,
		left: spacing.xs,
		zIndex: 1000,
		paddingTop: spacing.xs,
		paddingBottom: spacing.xs,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		borderRadius: radius.sm,
		fontSize: fontSize.md,
		fontWeight: fontWeight.semibold,
		color: colors.textInverse,
		backgroundColor: colors.bgInverse,
		transform: {
			default: "translateY(-200%)",
			":focus": "translateY(0)",
		},
	},
});

/** "본문으로 바로가기" 링크가 가리키는 본문의 id */
const MAIN_CONTENT_ID = "main-content";

interface LayoutProps {
	children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
	return (
		<div {...stylex.props(styles.wrapper)}>
			<a href={`#${MAIN_CONTENT_ID}`} {...stylex.props(styles.skipLink)}>
				본문으로 바로가기
			</a>
			<BackgroundImage />
			<div {...stylex.props(styles.contentLayer)}>
				<aside aria-label="포카즈 소개" {...stylex.props(styles.txtBox)}>
					<div {...stylex.props(styles.txtBoxInner)}>
						<p {...stylex.props(styles.starText)}>
							<Star
								size={14}
								fill="currentColor"
								{...stylex.props(styles.starIcon)}
							/>
							IDOL PHOTO CARD
							<span {...stylex.props(styles.atozWrapper)}>
								<span {...stylex.props(styles.atozBg)} />
								<span {...stylex.props(styles.atozText)}>A to Z.</span>
							</span>
						</p>
					</div>
					<p {...stylex.props(styles.pocazTitle)}>POCAZ.</p>
					<Link
						href="/market"
						{...stylex.props(styles.ctaButton, styles.ctaLink)}
					>
						내 최애 포카 찾으러 가기
						<ChevronRight size={18} />
					</Link>
				</aside>
				<div {...stylex.props(styles.mobileWrap)}>
					<Header />
					<main
						id={MAIN_CONTENT_ID}
						tabIndex={-1}
						{...stylex.props(styles.mainContent)}
					>
						{children}
					</main>
					<ScrollTopButton />
					<BottomMenu />
				</div>
			</div>
		</div>
	);
}
