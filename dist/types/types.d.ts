export interface TextData {
    originalText: string;
    currentText: string;
    metadata: Record<string, any>;
}
export interface ProcessingStep {
    name: string;
    description?: string;
    process(textInput: TextData): TextData;
}
export interface ProcessingStatistics {
    stepsExecuted: string[];
    executionTimes: Record<string, number>;
    changesMade: Record<string, any>;
}
export interface PipelineConfiguration {
    steps: string[];
}
//# sourceMappingURL=types.d.ts.map