"use client";

import * as stylex from "@stylexjs/stylex";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

import { colors, radius, size } from "@/app/global-tokens.stylex";
import { getBackSteps } from "@/utils/history";

const styles = stylex.create({
	link: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		flexShrink: 0,
		width: size.touchTarget,
		height: size.touchTarget,
		color: colors.textSecondary,
		borderRadius: radius.sm,
		textDecoration: "none",
	},
});

interface BackLinkProps {
	/** 앱 안에서 보던 이전 화면이 없을 때(링크로 바로 들어온 경우) 갈 상위 화면 */
	href: ComponentProps<typeof Link>["href"];
}

/**
 * 상단 바의 뒤로 가기 버튼. 앱 안에서 보던 이전 화면이 있으면 그 화면으로 돌아가고, 없으면 `href`로 간다.
 * 상위 화면으로만 보내면 홈이나 찜 목록에서 연 상품에서 뒤로 갔을 때 마켓으로 가고, 목록의 필터와 스크롤 위치도 잃는다.
 */
export function BackLink({ href }: BackLinkProps) {
	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		// 새 탭으로 열기(Ctrl/⌘/Shift 클릭)는 링크 그대로 둔다
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
			return;
		}

		const steps = getBackSteps(window.navigation, window.location.pathname);
		if (steps === null) return;

		event.preventDefault();
		window.history.go(-steps);
	};

	return (
		<Link
			aria-label="뒤로 가기"
			href={href}
			onClick={handleClick}
			{...stylex.props(styles.link)}
		>
			<ArrowLeft size={24} aria-hidden="true" />
		</Link>
	);
}
