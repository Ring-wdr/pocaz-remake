"use client";

import * as stylex from "@stylexjs/stylex";
import { Loader2, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { colors, radius, size } from "@/app/global-tokens.stylex";
import { api } from "@/utils/eden";

interface ChatImageUploadButtonProps {
	onUploaded: (url: string) => Promise<void>;
	disabled?: boolean;
}

const spin = stylex.keyframes({
	"0%": { transform: "rotate(0deg)" },
	"100%": { transform: "rotate(360deg)" },
});

const styles = stylex.create({
	spinner: {
		animationName: spin,
		animationDuration: "1s",
		animationIterationCount: "infinite",
		animationTimingFunction: "linear",
	},
	button: {
		flexShrink: 0,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: size.touchTarget,
		height: size.touchTarget,
		backgroundColor: colors.bgTertiary,
		borderRadius: radius.lg,
		borderWidth: 0,
		cursor: "pointer",
		color: colors.textMuted,
	},
});

export function ChatImageUploadButton({
	onUploaded,
	disabled = false,
}: ChatImageUploadButtonProps) {
	const fileInputRef = useRef<HTMLInputElement | null>(null);
	const [isUploading, setIsUploading] = useState(false);

	const handlePickImage = () => {
		if (disabled || isUploading) return;
		fileInputRef.current?.click();
	};

	const handleFileChange = async (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		const file = event.target.files?.[0];
		if (!file) return;

		if (!file.type.startsWith("image/")) {
			toast.error("이미지 파일만 업로드할 수 있어요.");
			event.target.value = "";
			return;
		}

		if (file.size > 20 * 1024 * 1024) {
			toast.error("최대 20MB까지 업로드할 수 있어요.");
			event.target.value = "";
			return;
		}

		setIsUploading(true);
		try {
			const { data, error } = await api.storage.upload.file.post({
				bucket: "images",
				file,
			});

			if (error || !data || !("uploaded" in data) || !data.uploaded?.[0]) {
				toast.error("이미지 업로드에 실패했어요.");
				return;
			}

			const imageUrl = data.uploaded[0].publicUrl;
			await onUploaded(imageUrl);
		} catch (err) {
			console.error("Image upload error:", err);
			toast.error("이미지 업로드에 실패했어요.");
		} finally {
			setIsUploading(false);
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		}
	};

	return (
		<>
			<button
				type="button"
				aria-label={isUploading ? "이미지 올리는 중" : "이미지 첨부"}
				aria-busy={isUploading}
				onClick={handlePickImage}
				disabled={disabled || isUploading}
				{...stylex.props(styles.button)}
			>
				{isUploading ? (
					<Loader2
						size={20}
						aria-hidden="true"
						{...stylex.props(styles.spinner)}
					/>
				) : (
					<Plus size={20} aria-hidden="true" />
				)}
			</button>
			<input
				ref={fileInputRef}
				type="file"
				accept="image/*"
				onChange={handleFileChange}
				hidden
			/>
		</>
	);
}
