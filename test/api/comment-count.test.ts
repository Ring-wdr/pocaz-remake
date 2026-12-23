import { beforeEach, describe, expect, test } from "bun:test";
import { prisma } from "@/lib/prisma";
import { callApi } from "../helpers/api";
import { createUser, hasTestDb, resetDb } from "../helpers/db";

describe.skipIf(!hasTestDb)("글의 댓글 수", () => {
	beforeEach(resetDb);

	test("목록·상세·댓글 영역이 모두 삭제된 댓글을 뺀 같은 수를 보여 준다", async () => {
		const { user, auth } = await createUser("writer");
		const post = await prisma.post.create({
			data: { content: "포카 보관법", category: "free", userId: user.id },
		});
		await prisma.comment.createMany({
			data: [
				{ postId: post.id, userId: user.id, content: "남은 댓글" },
				{
					postId: post.id,
					userId: user.id,
					content: "지운 댓글",
					deletedAt: new Date(),
				},
			],
		});

		const list = await callApi("GET", "/posts", { user: auth });
		const detail = await callApi("GET", `/posts/${post.id}`, { user: auth });
		const comments = await callApi("GET", `/posts/${post.id}/comments`, {
			user: auth,
		});

		expect((list.body.items as { replyCount: number }[])[0].replyCount).toBe(1);
		expect(detail.body.commentCount).toBe(1);
		expect(comments.body.totalCount).toBe(1);
	});
});
