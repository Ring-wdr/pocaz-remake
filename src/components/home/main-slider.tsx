"use client";

import * as stylex from "@stylexjs/stylex";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import {
	fontSize,
	fontWeight,
	radius,
	size,
	spacing,
} from "@/app/global-tokens.stylex";
import { useMediaQuery } from "@/hooks";

const VisualMotion = stylex.keyframes({
	"0%": {
		opacity: 0,
		transform: "translate3d(8%, 0, 0)",
	},
	"100%": {
		opacity: 1,
		transform: "translateZ(0)",
	},
});

const styles = stylex.create({
	mainSlide: {
		position: "relative",
	},
	viewport: {
		height: "288px",
		overflow: "hidden",
	},
	container: {
		display: "flex",
		height: "100%",
	},
	slide: {
		position: "relative",
		flexGrow: 0,
		flexShrink: 0,
		flexBasis: "100%",
		minWidth: 0,
		height: "100%",
	},
	slideImage: {
		width: "100%",
		height: "100%",
		objectFit: "cover",
	},
	// 사진 밝기와 관계없이 글씨가 읽히도록 아래쪽을 어둡게 덮는다
	slideShade: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
		height: "70%",
		backgroundImage: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
	},
	slideTxt: {
		position: "absolute",
		bottom: "56px",
		left: 0,
		right: 0,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
		color: "#fff",
		textShadow: "0 1px 4px rgba(0,0,0,0.6)",
		fontWeight: fontWeight.bold,
		fontSize: fontSize.xl,
		letterSpacing: "-0.05em",
		cursor: "default",
		opacity: 0,
	},
	slideTxtActive: {
		opacity: 1,
		animationName: VisualMotion,
		animationDuration: "1s",
		animationTimingFunction: "ease-in-out",
		animationFillMode: "both",
		animationDelay: "0.3s",
	},
	slideTxtLine: {
		margin: 0,
		fontSize: fontSize.xl,
		fontWeight: fontWeight.bold,
	},
	navigationButton: {
		position: "absolute",
		top: "50%",
		transform: "translateY(-50%)",
		zIndex: 1,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: size.touchTarget,
		height: size.touchTarget,
		color: "#fff",
		backgroundColor: "rgba(0,0,0,0.5)",
		borderWidth: 0,
		borderRadius: radius.full,
		cursor: {
			default: "pointer",
			":disabled": "default",
		},
		opacity: {
			default: 1,
			":disabled": 0.4,
		},
	},
	navButtonPrev: {
		left: spacing.xs,
	},
	navButtonNext: {
		right: spacing.xs,
	},
	// 자동 넘김 버튼과 몇 번째 배너인지 보여 주는 숫자
	controls: {
		position: "absolute",
		bottom: spacing.xxs,
		right: spacing.xs,
		zIndex: 1,
		display: "flex",
		alignItems: "center",
		paddingRight: spacing.xs,
		borderRadius: radius.lg,
		backgroundColor: "rgba(0,0,0,0.6)",
		color: "#fff",
	},
	autoplayButton: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: size.touchTarget,
		height: size.touchTarget,
		color: "inherit",
		backgroundColor: "transparent",
		borderWidth: 0,
		borderRadius: radius.lg,
		cursor: "pointer",
	},
	pagination: {
		margin: 0,
		fontSize: fontSize.sm,
		fontWeight: fontWeight.medium,
	},
});

const slides = [
	{
		id: 1,
		image: "/main_slide_bn1.png",
		title: "포~카즈! 런칭 기념",
		subtitle: "더보이즈 포카 구경하러 가기 🥰",
	},
	{
		id: 2,
		image: "/main_slide_bn2.jpeg",
		title: "르세라핌 컴백",
		subtitle: "랜덤 포토카드 5종 출시❗️",
	},
	{
		id: 3,
		image: "/main_slide_bn3.jpeg",
		title: "MZ 세대들의 중심",
		subtitle: "뉴진스 본격 분석 💙",
	},
];

/** 홈 맨 위의 배너. 6초마다 저절로 넘어가고, 버튼으로 멈출 수 있다 */
export default function MainSlider() {
	const prefersReducedMotion = useMediaQuery(
		"(prefers-reduced-motion: reduce)",
	);
	// 사용자가 버튼으로 고르기 전에는 "움직임 줄이기" 설정을 따른다
	const [autoplayChoice, setAutoplayChoice] = useState<boolean | null>(null);
	const isAutoplaying = autoplayChoice ?? !prefersReducedMotion;

	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false }, [
		Autoplay({ delay: 6000, stopOnInteraction: false, active: isAutoplaying }),
	]);
	const selectedIndex = useSyncExternalStore(
		(onChange) => {
			emblaApi?.on("select", onChange).on("reInit", onChange);
			return () => {
				emblaApi?.off("select", onChange).off("reInit", onChange);
			};
		},
		() => emblaApi?.selectedScrollSnap() ?? 0,
		() => 0,
	);
	// 루프를 켜거나 한 화면에 여러 장을 보여 주면 이 계산이 맞지 않는다
	const canScrollPrev = selectedIndex > 0;
	const canScrollNext = selectedIndex < slides.length - 1;

	const scrollBy = (direction: "prev" | "next") => {
		if (!emblaApi) return;
		if (direction === "prev") emblaApi.scrollPrev();
		else emblaApi.scrollNext();
		emblaApi.plugins().autoplay?.reset();
	};

	return (
		<section
			{...stylex.props(styles.mainSlide)}
			aria-roledescription="carousel"
			aria-label="메인 배너"
		>
			<div ref={emblaRef} {...stylex.props(styles.viewport)}>
				<div {...stylex.props(styles.container)}>
					{slides.map((slide, index) => (
						// biome-ignore lint/a11y/useSemanticElements: 배너 한 장을 묶는 이름이라 fieldset이 맞지 않는다
						<div
							key={slide.id}
							role="group"
							aria-roledescription="slide"
							aria-label={`${slides.length}개 중 ${index + 1}번째 배너`}
							{...stylex.props(styles.slide)}
						>
							<img
								{...stylex.props(styles.slideImage)}
								src={slide.image}
								alt=""
							/>
							<div aria-hidden="true" {...stylex.props(styles.slideShade)} />
							<div
								{...stylex.props(
									styles.slideTxt,
									index === selectedIndex && styles.slideTxtActive,
								)}
							>
								<p {...stylex.props(styles.slideTxtLine)}>{slide.title}</p>
								<p {...stylex.props(styles.slideTxtLine)}>{slide.subtitle}</p>
							</div>
						</div>
					))}
				</div>
			</div>
			<button
				type="button"
				aria-label="이전 슬라이드"
				disabled={!canScrollPrev}
				onClick={() => scrollBy("prev")}
				{...stylex.props(styles.navigationButton, styles.navButtonPrev)}
			>
				<ChevronLeft size={24} aria-hidden="true" />
			</button>
			<button
				type="button"
				aria-label="다음 슬라이드"
				disabled={!canScrollNext}
				onClick={() => scrollBy("next")}
				{...stylex.props(styles.navigationButton, styles.navButtonNext)}
			>
				<ChevronRight size={24} aria-hidden="true" />
			</button>
			<div {...stylex.props(styles.controls)}>
				<button
					type="button"
					aria-label={isAutoplaying ? "자동 넘김 멈추기" : "자동 넘김 시작"}
					onClick={() => setAutoplayChoice(!isAutoplaying)}
					{...stylex.props(styles.autoplayButton)}
				>
					{isAutoplaying ? (
						<Pause size={16} aria-hidden="true" />
					) : (
						<Play size={16} aria-hidden="true" />
					)}
				</button>
				{/* 저절로 넘어가는 동안에는 읽지 않고, 직접 넘길 때만 읽어 준다 */}
				<p
					aria-live={isAutoplaying ? "off" : "polite"}
					{...stylex.props(styles.pagination)}
				>
					{selectedIndex + 1} / {slides.length}
				</p>
			</div>
		</section>
	);
}
