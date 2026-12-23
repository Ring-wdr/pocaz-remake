import { describe, expect, test } from "bun:test";
import { getBackSteps, type NavigationLike } from "@/utils/history";

function navigation(paths: string[], currentIndex: number): NavigationLike {
	const entries = paths.map((path, index) => ({
		index,
		url: `https://pocaz.test${path}`,
	}));
	return { currentEntry: entries[currentIndex], entries: () => entries };
}

describe("getBackSteps", () => {
	test("바로 앞에 보던 화면까지 한 칸 돌아간다", () => {
		expect(getBackSteps(navigation(["/", "/market/1"], 1), "/market/1")).toBe(
			1,
		);
	});

	test("쿼리스트링만 바뀐 칸은 같은 화면으로 보고 건너뛴다", () => {
		const history = navigation(
			["/market", "/mypage/trades", "/mypage/trades?tab=sales"],
			2,
		);
		expect(getBackSteps(history, "/mypage/trades")).toBe(2);
	});

	test("앞으로 갈 수 있는 기록은 세지 않는다", () => {
		const history = navigation(["/market/1", "/users/1"], 0);
		expect(getBackSteps(history, "/market/1")).toBeNull();
	});

	test("링크로 바로 들어왔거나 Navigation API가 없으면 null", () => {
		expect(getBackSteps(navigation(["/market/1"], 0), "/market/1")).toBeNull();
		expect(getBackSteps(undefined, "/market/1")).toBeNull();
	});
});
