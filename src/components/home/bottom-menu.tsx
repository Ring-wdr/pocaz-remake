"use client";

import * as stylex from "@stylexjs/stylex";
import { Home, MessageCircleHeart, Smile, Store, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";

import { colors, fontSize, fontWeight, size } from "@/app/global-tokens.stylex";
import { ChatTabUnreadBadge } from "@/components/chat/chat-unread-badge";

interface MenuItem {
	id: number;
	title: string;
	icon: ComponentType<{ size?: number }>;
	to: string;
	/** 하위 화면에서도 켜 둘 경로. 없으면 `to`와 정확히 같을 때만 켠다 */
	section?: string;
	/** 아이콘 오른쪽 위에 겹쳐 그리는 뱃지 */
	badge?: ComponentType;
}

const btnList: MenuItem[] = [
	{ id: 0, title: "홈", icon: Home, to: "/" },
	{ id: 1, title: "마켓", icon: Store, to: "/market", section: "/market" },
	{
		id: 2,
		title: "채팅",
		icon: MessageCircleHeart,
		to: "/chat/list",
		section: "/chat",
		badge: ChatTabUnreadBadge,
	},
	{
		id: 3,
		title: "커뮤니티",
		icon: Smile,
		to: "/community",
		section: "/community",
	},
	{
		id: 4,
		title: "마이페이지",
		icon: User,
		to: "/mypage",
		section: "/mypage",
	},
];

const styles = stylex.create({
	btmMenu: {
		position: "sticky",
		bottom: 0,
		left: 0,
		zIndex: 50,
		boxSizing: "border-box",
		height: size.bottomMenuHeight,
		backgroundColor: colors.bgPrimary,
		borderTopWidth: 1,
		borderTopStyle: "solid",
		borderTopColor: colors.borderPrimary,
	},
	menuList: {
		display: "flex",
		height: "100%",
		listStyle: "none",
		margin: 0,
		padding: 0,
	},
	menuItem: {
		flex: 1,
	},
	// 아이콘과 글자만이 아니라 탭 한 칸 전체를 누를 수 있게 한다
	menuLink: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		height: "100%",
		textDecoration: "none",
		color: colors.textMuted,
		":focus-visible": {
			outlineOffset: "-2px",
		},
	},
	menuLinkActive: {
		color: colors.brandPrimary,
	},
	// 아이콘과 뱃지를 한 상자에 담아 뱃지가 아이콘 모서리를 기준으로 놓이게 한다
	menuIconBox: {
		position: "relative",
		display: "block",
		width: size.iconButton,
		marginBottom: "2px",
	},
	menuIcon: {
		display: "block",
	},
	menuTitle: {
		fontSize: fontSize.sm,
	},
	menuTitleActive: {
		fontWeight: fontWeight.semibold,
	},
});

/** 지금 보는 화면이 이 메뉴에 속하는지. 상품 상세처럼 하위 화면도 포함한다 */
function isInMenu({ to, section }: MenuItem, pathname: string): boolean {
	if (pathname === to) return true;
	return (
		section !== undefined &&
		(pathname === section || pathname.startsWith(`${section}/`))
	);
}

export default function BottomMenu() {
	const pathname = usePathname();

	return (
		<nav aria-label="주요 메뉴" {...stylex.props(styles.btmMenu)}>
			<ul {...stylex.props(styles.menuList)}>
				{btnList.map((btn) => {
					const isActive = isInMenu(btn, pathname);
					const IconComponent = btn.icon;
					const BadgeComponent = btn.badge;
					return (
						<li key={btn.id} {...stylex.props(styles.menuItem)}>
							<Link
								href={btn.to}
								// 하위 화면에서는 링크가 지금 화면이 아니라 그 묶음을 가리키므로 true로 알린다
								aria-current={
									pathname === btn.to ? "page" : isActive ? true : undefined
								}
								{...stylex.props(
									styles.menuLink,
									isActive && styles.menuLinkActive,
								)}
							>
								<span {...stylex.props(styles.menuIconBox)}>
									<IconComponent size={24} {...stylex.props(styles.menuIcon)} />
									{BadgeComponent && <BadgeComponent />}
								</span>
								<span
									{...stylex.props(
										styles.menuTitle,
										isActive && styles.menuTitleActive,
									)}
								>
									{btn.title}
								</span>
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
