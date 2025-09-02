/**
 * transform step
 * Transform: Convert to lowercase, remove punctuation
 */
import type { TextData, ProcessingStep } from "../types/types";
declare class TransformStep implements ProcessingStep {
    name: string;
    description: string;
    process(textInput: TextData): TextData;
}
export default TransformStep;
//# sourceMappingURL=transformStep.d.ts.map