"use client";

import { type RefObject, useEffect, useRef } from "react";

interface UseFocusManagementOptions {
	/**
	 * 모달 컨테이너의 ref. 주면 Tab 이동이 컨테이너 안에서만 돈다
	 */
	containerRef?: RefObject<HTMLElement | null>;
	/**
	 * 모달이 열릴 때 포커스할 요소의 ref
	 * 제공하지 않으면 컨테이너로 이동한다 (컨테이너에 tabIndex={-1} 필요)
	 */
	initialFocusRef?: RefObject<HTMLElement | null>;
	/**
	 * 모달이 닫힐 때 포커스를 복원할지 여부
	 * @default true
	 */
	restoreFocus?: boolean;
}

const FOCUSABLE_SELECTOR = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	'[tabindex]:not([tabindex="-1"])',
].join(",");

/** Tab이 모달 밖으로 나가려 하면 반대쪽 끝으로 돌린다 */
function keepTabInside(container: HTMLElement, event: KeyboardEvent) {
	const active = document.activeElement;
	// 이 모달 위에 다른 모달이 떠 있으면 그쪽에 맡긴다
	const activeModal = active?.closest('[aria-modal="true"]');
	if (activeModal && !activeModal.contains(container)) return;

	const focusable = Array.from(
		container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
	);
	const first = focusable[0];
	const last = focusable[focusable.length - 1];
	if (!first || !last) {
		event.preventDefault();
		return;
	}

	const isInside = active !== container && container.contains(active);
	if (event.shiftKey) {
		// 제목처럼 Tab 순서에 없는 첫 요소에서 뒤로 가는 경우도 첫 요소와 같게 본다
		const isBeforeFirst =
			!isInside ||
			active === first ||
			Boolean(
				active &&
					active.compareDocumentPosition(first) &
						Node.DOCUMENT_POSITION_FOLLOWING,
			);
		if (isBeforeFirst) {
			event.preventDefault();
			last.focus();
		}
	} else if (!isInside || active === last) {
		event.preventDefault();
		first.focus();
	}
}

/**
 * 모달의 포커스 관리를 처리하는 훅
 * - 모달이 열리면 지정된 요소(없으면 컨테이너)로 포커스 이동
 * - 모달이 열려 있는 동안 Tab 이동을 컨테이너 안에 가둔다
 * - 모달이 닫히면 이전에 포커스되어 있던 요소로 복원
 *
 * @param isActive - 포커스 관리가 활성화되었는지 여부
 * @param options - 포커스 관리 옵션
 *
 * @example
 * ```tsx
 * function Modal({ isOpen }: { isOpen: boolean }) {
 *   const dialogRef = useRef<HTMLDivElement>(null);
 *   const titleRef = useRef<HTMLHeadingElement>(null);
 *
 *   useFocusManagement(isOpen, {
 *     containerRef: dialogRef,
 *     initialFocusRef: titleRef,
 *   });
 *
 *   return isOpen ? (
 *     <div ref={dialogRef} role="dialog" aria-modal="true">
 *       <h2 ref={titleRef} tabIndex={-1}>Title</h2>
 *     </div>
 *   ) : null;
 * }
 * ```
 */
export function useFocusManagement(
	isActive = true,
	options: UseFocusManagementOptions = {},
) {
	const { containerRef, initialFocusRef, restoreFocus = true } = options;
	const previousActiveElement = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isActive) return;

		// 현재 포커스된 요소 저장
		previousActiveElement.current = document.activeElement as HTMLElement;

		// 초기 포커스 설정
		const initialTarget = initialFocusRef?.current ?? containerRef?.current;
		initialTarget?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Tab" && containerRef?.current) {
				keepTabInside(containerRef.current, event);
			}
		};
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			// 포커스 복원
			if (restoreFocus && previousActiveElement.current) {
				previousActiveElement.current.focus();
			}
		};
	}, [isActive, containerRef, initialFocusRef, restoreFocus]);
}
