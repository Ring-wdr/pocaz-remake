import { type Dispatch, type SetStateAction, useEffect, useState } from "react";

const snapshots = new WeakMap<object, unknown>();

/**
 * 목록에서 상세로 갔다가 뒤로 오면, 떠날 때의 상태(건 필터, "더 보기"로 불러온 항목)로 다시 시작하는 `useState`.
 *
 * 뒤로 가기로 돌아온 화면은 서버가 처음 준 props를 그대로 다시 쓰므로 `useState(initial)`은 처음 상태로 돌아간다.
 * 그때는 `initial`이 떠나기 전과 같은 객체이고, 새로 연 화면이면 서버에서 새로 받은 객체라 이전 상태가 섞이지 않는다.
 *
 * @param initial 서버 컴포넌트가 props로 넘긴 객체. 컴포넌트 안에서 새로 만든 객체를 넘기면 복원되지 않는다
 */
export function useRestoredState<T extends object>(
	initial: T,
): [T, Dispatch<SetStateAction<T>>] {
	const [state, setState] = useState<T>(
		() => (snapshots.get(initial) as T | undefined) ?? initial,
	);

	useEffect(() => {
		snapshots.set(initial, state);
	}, [initial, state]);

	return [state, setState];
}
