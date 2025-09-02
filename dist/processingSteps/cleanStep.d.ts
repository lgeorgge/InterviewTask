/**
 * Clean step
 * Clean the text of the input data from extra spaces , whether from the front or the back or extra spaces between words
 */
import type { ProcessingStep, TextData } from "../types/types";
declare class CleanStep implements ProcessingStep {
    name: string;
    description: string;
    process(textInput: TextData): TextData;
}
export default CleanStep;
//# sourceMappingURL=cleanStep.d.ts.map