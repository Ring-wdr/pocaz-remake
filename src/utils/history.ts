/** 방문 기록 한 칸. Navigation API의 `NavigationHistoryEntry` 가운데 쓰는 값만 추린 모양이다 */
interface HistoryEntry {
	index: number;
	url: string | null;
}

/** `window.navigation` 가운데 쓰는 값만 추린 모양 */
export interface NavigationLike {
	currentEntry: HistoryEntry | null;
	entries(): HistoryEntry[];
}

/**
 * 화면의 뒤로 가기 버튼을 눌렀을 때 방문 기록에서 몇 칸 돌아갈지 구한다.
 * 필터·탭처럼 쿼리스트링만 바뀐 칸은 같은 화면으로 보고 건너뛰어, 바로 앞에 보던 "다른 화면"을 찾는다.
 *
 * `entries()`에는 이 사이트에서 연속으로 본 화면만 들어 있으므로 다른 사이트로 나가지 않는다.
 * 돌아갈 화면이 없거나(링크로 바로 들어옴) Navigation API가 없는 브라우저면 null이다.
 */
export function getBackSteps(
	navigation: NavigationLike | undefined,
	currentPathname: string,
): number | null {
	const current = navigation?.currentEntry;
	if (!navigation || !current || current.index < 0) return null;

	const previous = navigation
		.entries()
		.filter(
			(entry) =>
				entry.index < current.index &&
				entry.url !== null &&
				new URL(entry.url).pathname !== currentPathname,
		)
		.at(-1);

	return previous ? current.index - previous.index : null;
}
