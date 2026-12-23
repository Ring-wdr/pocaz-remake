import * as stylex from "@stylexjs/stylex";
import { notFound } from "next/navigation";

import { colors, spacing } from "@/app/global-tokens.stylex";
import { Footer } from "@/components/home";
import { SubPageHeader } from "@/components/ui";
import { createMetadata } from "@/lib/metadata";
import { api } from "@/utils/eden";
import EditProfileForm from "./profile-form";

export const metadata = createMetadata({
	title: "프로필 수정 | POCAZ",
	description: "닉네임과 프로필 이미지를 변경하세요.",
	path: "/mypage/edit",
	ogTitle: "Edit Profile",
});

const styles = stylex.create({
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
	content: {
		flex: 1,
		paddingTop: spacing.lg,
		paddingBottom: spacing.md,
		paddingLeft: spacing.sm,
		paddingRight: spacing.sm,
	},
});

export default async function EditProfilePage() {
	const { data: profile, error } = await api.users.me.get();

	if (error || !profile) {
		notFound();
	}

	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader title="프로필 수정" backHref="/mypage" />

			<div {...stylex.props(styles.content)}>
				<EditProfileForm
					initialEmail={profile.email ?? ""}
					initialNickname={profile.nickname}
					initialAvatar={profile.profileImage}
				/>
			</div>

			<Footer />
		</div>
	);
}
