/**
 * transform step
 * Transform: Convert to lowercase, remove punctuation
 */

import type { TextData, ProcessingStep } from "../types/types";

class TransformStep implements ProcessingStep {
	name = "TRANSFORM";

	description = "Transform: Convert to lowercase, remove punctuation";

	process(textInput: TextData): TextData {
		const startTime = Date.now();
		let processedText = textInput.currentText
			.replace(/[^\w\s]|_/g, "")
			.toLowerCase();

		return {
			...textInput,
			currentText: processedText,
			metadata: {
				...textInput.metadata,
				[this.name]: {
					executionTime: Date.now() - startTime,
					changes: textInput.currentText !== processedText,
				},
			},
		};
	}
}
export default TransformStep;
