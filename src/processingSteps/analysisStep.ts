/**
 * Analysis Step
 * Count words, characters, sentences
 */

// I will consider the sentence as everything before ',' or '.'
// all the analysis result will be saved to the metaDataof the text object

import type { TextData, ProcessingStep } from "../types/types";

class AnalysisStep implements ProcessingStep {
	name = "ANALYSIS";
	description = "Count words, characters, sentences";
	process(textInput: TextData): TextData {
		const startTime = Date.now();
		let sentencesCount = textInput.currentText.split(/[.azw,?\n]/).length;
		let words = textInput.currentText.split(/[\s\n]+/);
		let wordsCount = words.length;
		let charsCount = words.reduce((total: number, current) => {
			return (total += current.length);
		}, 0);

		return {
			...textInput,
			metadata: {
				...textInput.metadata,
				executionTime: Date.now() - startTime,
				numberOfSentences: sentencesCount,
				numberOfWords: wordsCount,
				numberOfCharacters: charsCount,
			},
		};
	}
}

export default AnalysisStep;
