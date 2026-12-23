"use client";

import * as stylex from "@stylexjs/stylex";
import { ImagePlus, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import { colors, size } from "@/app/global-tokens.stylex";
import { SubPageHeader } from "@/components/ui";
import { api } from "@/utils/eden";

interface ExistingImage {
	id: string;
	imageUrl: string;
}

interface NewImageFile {
	file: File;
	preview: string;
}

interface EditPostClientProps {
	postId: string;
	initialContent: string;
	initialImages: ExistingImage[];
}

const spin = stylex.keyframes({
	"0%": { transform: "rotate(0deg)" },
	"100%": { transform: "rotate(360deg)" },
});

const styles = stylex.create({
	spinner: {
		animationName: spin,
		animationDuration: "1s",
		animationTimingFunction: "linear",
		animationIterationCount: "infinite",
	},
	container: {
		flex: 1,
		display: "flex",
		flexDirection: "column",
		backgroundColor: colors.bgPrimary,
	},
	content: {
		flex: 1,
		paddingTop: "20px",
		paddingBottom: "24px",
		paddingLeft: "14px",
		paddingRight: "14px",
	},
	formGroup: {
		marginBottom: "24px",
	},
	fieldset: {
		marginBottom: "24px",
		borderWidth: 0,
		paddingTop: 0,
		paddingBottom: 0,
		paddingLeft: 0,
		paddingRight: 0,
	},
	label: {
		display: "block",
		fontSize: "14px",
		fontWeight: 600,
		color: colors.textTertiary,
		marginBottom: "8px",
	},
	required: {
		color: colors.statusErrorLight,
		marginLeft: "2px",
	},
	textarea: {
		width: "100%",
		minHeight: "300px",
		paddingTop: "14px",
		paddingBottom: "14px",
		paddingLeft: "16px",
		paddingRight: "16px",
		fontSize: "16px",
		lineHeight: "1.6",
		color: colors.textPrimary,
		backgroundColor: colors.bgSecondary,
		borderWidth: 1,
		borderStyle: "solid",
		borderColor: colors.borderPrimary,
		borderRadius: "12px",
		resize: "vertical",
		fontFamily: "inherit",
		transition: "border-color 0.2s ease",
	},
	imageUploadArea: {
		display: "flex",
		alignItems: "center",
		gap: "12px",
		overflowX: "auto",
		paddingBottom: "8px",
	},
	imageUploadButton: {
		position: "relative",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		width: "100px",
		height: "100px",
		backgroundColor: colors.bgSecondary,
		borderWidth: 2,
		borderStyle: "dashed",
		borderColor: {
			default: colors.borderPrimary,
			":focus-within": colors.accentPrimary,
		},
		borderRadius: "12px",
		cursor: "pointer",
		flexShrink: 0,
		transition: "border-color 0.2s ease",
	},
	uploadIcon: {
		fontSize: "28px",
		color: colors.textPlaceholder,
		marginBottom: "4px",
	},
	uploadText: {
		fontSize: "12px",
		color: colors.textPlaceholder,
	},
	imagePreviewContainer: {
		position: "relative",
		width: "100px",
		height: "100px",
		flexShrink: 0,
	},
	imagePreview: {
		width: "100%",
		height: "100%",
		objectFit: "cover",
		borderRadius: "12px",
	},
	// 가로로 스크롤되는 영역은 바깥으로 나온 부분을 잘라 내므로 사진 안쪽에 둔다
	removeImageButton: {
		position: "absolute",
		top: "4px",
		right: "4px",
		width: "32px",
		height: "32px",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "rgba(0,0,0,0.6)",
		color: "#fff",
		borderWidth: 0,
		borderRadius: "50%",
		cursor: "pointer",
		fontSize: "14px",
	},
	// 보이지만 않게 버튼 위에 덮는다. display: none이면 키보드로 갈 수 없다
	hiddenInput: {
		position: "absolute",
		top: 0,
		left: 0,
		width: "100%",
		height: "100%",
		opacity: 0,
		cursor: "pointer",
	},
	charCount: {
		fontSize: "12px",
		color: colors.textPlaceholder,
		textAlign: "right",
		marginTop: "8px",
	},
	bottomButtonContainer: {
		position: "sticky",
		bottom: size.bottomMenuHeight,
		left: 0,
		right: 0,
		paddingTop: "12px",
		paddingBottom: "12px",
		paddingLeft: "14px",
		paddingRight: "14px",
		backgroundColor: colors.bgPrimary,
		borderTopWidth: 1,
		borderTopStyle: "solid",
		borderTopColor: colors.borderPrimary,
		zIndex: 10,
	},
	bottomButton: {
		width: "100%",
		paddingTop: "16px",
		paddingBottom: "16px",
		fontSize: "16px",
		fontWeight: 600,
		color: colors.textInverse,
		backgroundColor: colors.bgInverse,
		borderWidth: 0,
		borderRadius: "12px",
		cursor: "pointer",
		transition: "opacity 0.2s ease",
	},
	bottomButtonDisabled: {
		opacity: 0.5,
		cursor: "not-allowed",
	},
});

export default function EditPostClient({
	postId,
	initialContent,
	initialImages,
}: EditPostClientProps) {
	const router = useRouter();
	const [isPending, startTransition] = useTransition();
	const [content, setContent] = useState(initialContent);
	const [existingImages, setExistingImages] =
		useState<ExistingImage[]>(initialImages);
	const [newImages, setNewImages] = useState<NewImageFile[]>([]);
	const [deletedImageIds, setDeletedImageIds] = useState<string[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const totalImageCount = existingImages.length + newImages.length;
	const isFormValid = content.trim().length > 0;
	const isDisabled = !isFormValid || isPending;

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files) return;

		const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
		const newImagesArr: NewImageFile[] = [];

		Array.from(files).forEach((file) => {
			if (totalImageCount + newImagesArr.length >= 10) {
				toast.error("이미지는 최대 10장까지 첨부할 수 있습니다");
				return;
			}
			if (file.size > MAX_FILE_SIZE) {
				toast.error(`${file.name}의 용량이 10MB를 초과합니다`);
				return;
			}
			const preview = URL.createObjectURL(file);
			newImagesArr.push({ file, preview });
		});

		setNewImages((prev) => [...prev, ...newImagesArr]);

		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	const handleRemoveExistingImage = (imageId: string) => {
		setExistingImages((prev) => prev.filter((img) => img.id !== imageId));
		setDeletedImageIds((prev) => [...prev, imageId]);
	};

	const handleRemoveNewImage = (index: number) => {
		setNewImages((prev) => {
			const removed = prev[index];
			if (removed) {
				URL.revokeObjectURL(removed.preview);
			}
			return prev.filter((_, i) => i !== index);
		});
	};

	const uploadNewImages = async (
		imageFiles: NewImageFile[],
	): Promise<string[] | null> => {
		if (imageFiles.length === 0) return [];

		const { data, error } = await api.storage.upload.files.post({
			bucket: "posts",
			files: imageFiles.map((img) => img.file),
		});

		if (error || !data || !("uploaded" in data) || !data.uploaded) {
			console.error("Failed to upload images:", error);
			return null;
		}

		return data.uploaded.map((item) => item.publicUrl);
	};

	const handleSubmit = () => {
		if (isDisabled) return;

		startTransition(async () => {
			// 1. 새 이미지를 먼저 올린다. 실패하면 게시글은 그대로다.
			const uploadedUrls = await uploadNewImages(newImages);
			if (uploadedUrls === null) {
				toast.error("이미지 업로드에 실패했습니다. 다시 시도해주세요.");
				return;
			}

			// 2. 본문·이미지 추가·삭제를 한 요청으로 저장한다(서버가 한 트랜잭션으로 반영)
			const { error } = await api.posts({ id: postId }).put({
				content: content.trim(),
				addImageUrls: uploadedUrls,
				removeImageIds: deletedImageIds,
			});

			if (error) {
				toast.error("게시글 수정에 실패했습니다. 다시 시도해주세요.");
				return;
			}

			toast.success("게시글이 수정되었습니다");
			// 뒤로 가기로 저장하기 전 폼에 돌아오지 않게 폼 자리를 상세로 바꾼다
			router.replace(`/community/posts/${postId}`);
			router.refresh();
		});
	};

	return (
		<div {...stylex.props(styles.container)}>
			<SubPageHeader
				title="게시글 수정"
				backHref={`/community/posts/${postId}`}
			/>

			<div {...stylex.props(styles.content)}>
				<div {...stylex.props(styles.formGroup)}>
					<label htmlFor="content" {...stylex.props(styles.label)}>
						내용
						<span {...stylex.props(styles.required)}>*</span>
					</label>
					<textarea
						id="content"
						placeholder="내용을 입력해주세요"
						value={content}
						onChange={(e) => setContent(e.target.value)}
						maxLength={5000}
						{...stylex.props(styles.textarea)}
					/>
					<div {...stylex.props(styles.charCount)}>{content.length}/5000</div>
				</div>

				<fieldset {...stylex.props(styles.fieldset)}>
					<legend {...stylex.props(styles.label)}>이미지 첨부</legend>
					<div {...stylex.props(styles.imageUploadArea)}>
						<label {...stylex.props(styles.imageUploadButton)}>
							<ImagePlus size={28} {...stylex.props(styles.uploadIcon)} />
							<span {...stylex.props(styles.uploadText)}>
								{totalImageCount}/10
							</span>
							<input
								ref={fileInputRef}
								type="file"
								accept="image/*"
								multiple
								aria-label="이미지 첨부 업로드"
								onChange={handleImageUpload}
								{...stylex.props(styles.hiddenInput)}
							/>
						</label>
						{existingImages.map((image, index) => (
							<div
								key={image.id}
								{...stylex.props(styles.imagePreviewContainer)}
							>
								<img
									src={image.imageUrl}
									alt={`첨부 이미지 ${index + 1}`}
									{...stylex.props(styles.imagePreview)}
								/>
								<button
									aria-label={`첨부 이미지 ${index + 1} 삭제`}
									type="button"
									onClick={() => handleRemoveExistingImage(image.id)}
									{...stylex.props(styles.removeImageButton)}
								>
									<X size={16} />
								</button>
							</div>
						))}
						{newImages.map((image, index) => (
							<div
								key={`new-${index}`}
								{...stylex.props(styles.imagePreviewContainer)}
							>
								<img
									src={image.preview}
									alt={`새 첨부 이미지 ${index + 1}`}
									{...stylex.props(styles.imagePreview)}
								/>
								<button
									aria-label={`새 첨부 이미지 ${index + 1} 삭제`}
									type="button"
									onClick={() => handleRemoveNewImage(index)}
									{...stylex.props(styles.removeImageButton)}
								>
									<X size={16} />
								</button>
							</div>
						))}
					</div>
				</fieldset>
			</div>

			<div {...stylex.props(styles.bottomButtonContainer)}>
				<button
					type="button"
					onClick={handleSubmit}
					disabled={isDisabled}
					aria-label="수정하기"
					aria-busy={isPending}
					{...stylex.props(
						styles.bottomButton,
						isDisabled && styles.bottomButtonDisabled,
					)}
				>
					{isPending ? (
						<Loader2 size={20} {...stylex.props(styles.spinner)} />
					) : (
						"수정하기"
					)}
				</button>
			</div>
		</div>
	);
}
