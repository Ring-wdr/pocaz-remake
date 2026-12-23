"use client";

import * as stylex from "@stylexjs/stylex";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Store } from "lucide-react";
import { useSyncExternalStore } from "react";

import {
	colors,
	fontSize,
	fontWeight,
	radius,
	size,
	spacing,
} from "@/app/global-tokens.stylex";

interface MarketImageCarouselProps {
	images: { id: string; imageUrl: string }[];
	title: string;
}

const styles = stylex.create({
	root: {
		position: "relative",
		width: "100%",
		height: "100%",
	},
	viewport: {
		width: "100%",
		height: "100%",
		overflow: "hidden",
	},
	container: {
		display: "flex",
		height: "100%",
		// 세로 스크롤은 브라우저에 맡기고 가로로 밀 때만 사진을 넘긴다
		touchAction: "pan-y pinch-zoom",
	},
	slide: {
		flexGrow: 0,
		flexShrink: 0,
		flexBasis: "100%",
		minWidth: 0,
		height: "100%",
	},
	image: {
		display: "block",
		width: "100%",
		height: "100%",
		objectFit: "cover",
	},
	placeholder: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "100%",
		height: "100%",
		color: colors.textPlaceholder,
	},
	// 사진 위에 놓이므로 화면 모드와 관계없이 어두운 바탕에 흰 글씨로 둔다
	imageNav: {
		position: "absolute",
		top: "50%",
		transform: "translateY(-50%)",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: size.touchTarget,
		height: size.touchTarget,
		backgroundColor: "rgba(0,0,0,0.5)",
		borderWidth: 0,
		borderRadius: radius.full,
		color: "#fff",
		cursor: {
			default: "pointer",
			":disabled": "default",
		},
		opacity: {
			default: 1,
			":disabled": 0.4,
		},
	},
	imageNavLeft: {
		left: spacing.xs,
	},
	imageNavRight: {
		right: spacing.xs,
	},
	counter: {
		position: "absolute",
		bottom: spacing.xs,
		right: spacing.xs,
		margin: 0,
		paddingTop: spacing.xxxs,
		paddingBottom: spacing.xxxs,
		paddingLeft: spacing.xs,
		paddingRight: spacing.xs,
		borderRadius: radius.lg,
		backgroundColor: "rgba(0,0,0,0.6)",
		color: "#fff",
		fontSize: fontSize.sm,
		fontWeight: fontWeight.medium,
	},
});

/** 상품 사진. 여러 장이면 밀거나 좌우 버튼으로 넘기고, 몇 번째 사진인지 숫자로 보여 준다 */
export default function MarketImageCarousel({
	images,
	title,
}: MarketImageCarouselProps) {
	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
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

	if (images.length === 0) {
		return (
			<div
				role="img"
				aria-label="등록된 사진이 없어요"
				{...stylex.props(styles.placeholder)}
			>
				<Store size={48} />
			</div>
		);
	}

	if (images.length === 1) {
		return (
			<img
				src={images[0].imageUrl}
				alt={title}
				{...stylex.props(styles.image)}
			/>
		);
	}

	return (
		<section
			aria-roledescription="carousel"
			aria-label="상품 사진"
			{...stylex.props(styles.root)}
		>
			<div ref={emblaRef} {...stylex.props(styles.viewport)}>
				<div {...stylex.props(styles.container)}>
					{images.map((image, index) => (
						<div
							key={image.id}
							aria-hidden={index !== selectedIndex}
							{...stylex.props(styles.slide)}
						>
							<img
								src={image.imageUrl}
								alt={`${title} 사진 ${index + 1}`}
								{...stylex.props(styles.image)}
							/>
						</div>
					))}
				</div>
			</div>

			<button
				aria-label="이전 사진"
				type="button"
				disabled={selectedIndex === 0}
				onClick={() => emblaApi?.scrollPrev()}
				{...stylex.props(styles.imageNav, styles.imageNavLeft)}
			>
				<ChevronLeft size={20} />
			</button>
			<button
				aria-label="다음 사진"
				type="button"
				disabled={selectedIndex === images.length - 1}
				onClick={() => emblaApi?.scrollNext()}
				{...stylex.props(styles.imageNav, styles.imageNavRight)}
			>
				<ChevronRight size={20} />
			</button>
			<p aria-live="polite" {...stylex.props(styles.counter)}>
				{selectedIndex + 1} / {images.length}
			</p>
		</section>
	);
}
