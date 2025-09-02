/**
 * Analysis Step
 * Count words, characters, sentences
 */
class AnalysisStep {
    constructor() {
        this.name = "ANALYSIS";
        this.description = "Count words, characters, sentences";
    }
    process(textInput) {
        const startTime = Date.now();
        let sentencesCount = textInput.currentText.split(/[.,]/).length;
        let words = textInput.currentText.split(/[\s\n]+/);
        let wordsCount = words.length;
        let charsCount = words.reduce((total, current) => {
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
//# sourceMappingURL=analysisStep.js.map