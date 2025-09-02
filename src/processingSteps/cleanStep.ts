/**
 * Clean step
 * Clean the text of the input data from extra spaces , whether from the front or the back or extra spaces between words
 */

import type { ProcessingStep, TextData } from "../types/types";

class CleanStep implements ProcessingStep {
	name = "CLEAN";
	description =
		"Clean the text of extra spaces from front, back, and between words";

	process(textInput: TextData): TextData {
		const startTime = Date.now();
		let processed = textInput.currentText
			.replace(/\s+/g, " ") // Replace multiple spaces with single space
			.replace(/\s+$/g, "") // Remove ending spaces
			.replace(/^\s+/g, "") // Remove starting spaces
			.trim();

		return {
			...textInput,
			currentText: processed,
			metadata: {
				...textInput.metadata,
				[this.name]: {
					executionTime: Date.now() - startTime,
					changes: processed !== textInput.currentText,
				},
			},
		};
	}
}

export default CleanStep;
