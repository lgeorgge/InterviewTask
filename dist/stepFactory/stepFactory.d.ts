/**
 * this will follow factory design pattern to create processing steps classes
 */
import type { ProcessingStep } from "../types/types";
export default class StepFactory {
    static createStep(stepName: string): ProcessingStep;
    static getAvailableSteps: () => string[];
}
//# sourceMappingURL=stepFactory.d.ts.map