/**
 * Analysis Step
 * Count words, characters, sentences
 */
import type { TextData, ProcessingStep } from "../types/types";
declare class AnalysisStep implements ProcessingStep {
    name: string;
    description: string;
    process(textInput: TextData): TextData;
}
export default AnalysisStep;
//# sourceMappingURL=analysisStep.d.ts.map