/**
 * transform step
 * Transform: Convert to lowercase, remove punctuation
 */
class TransformStep {
    constructor() {
        this.name = "TRANSFORM";
        this.description = "Transform: Convert to lowercase, remove punctuation";
    }
    process(textInput) {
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
//# sourceMappingURL=transformStep.js.map