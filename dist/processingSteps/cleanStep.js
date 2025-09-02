/**
 * Clean step
 * Clean the text of the input data from extra spaces , whether from the front or the back or extra spaces between words
 */
class CleanStep {
    constructor() {
        this.name = "CLEAN";
        this.description = "Clean the text of extra spaces from front, back, and between words";
    }
    process(textInput) {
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
//# sourceMappingURL=cleanStep.js.map