import type { PipelineConfiguration, TextData } from "../types/types";
export default class TextPipeline {
    private configurations;
    private processingSteps;
    private statistics;
    private initializeSteps;
    private processSingleText;
    /**
     *
     * @param configurations configuration object that has steps within
     */
    constructor(configurations: PipelineConfiguration);
    process(text: string | string[]): TextData | TextData[];
    getStats(): {
        stepsExecuted: string[];
        executionTimes: Record<string, number>;
        changesMade: Record<string, any>;
    };
    resetConfigurations(): void;
    resetStatistics(): void;
    getCurrentConfig(): {
        steps: string[];
    };
    static getAvailableSteps(): string[];
}
//# sourceMappingURL=text-pipeline.d.ts.map