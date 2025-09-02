/**
 * this will follow factory design pattern to create processing steps classes
 */

import AnalysisStep from "../processingSteps/analysisStep.js";
import CleanStep from "../processingSteps/cleanStep.js";
import TransformStep from "../processingSteps/transformStep.js";
import type { ProcessingStep } from "../types/types";

const STEPS_NAMES = {
	TRANSFORM: "TRANSFORM",
	CLEAN: "CLEAN",
	ANALYSIS: "ANALYSIS",
};

export default class StepFactory {
	static createStep(stepName: string): ProcessingStep {
		switch (stepName.toUpperCase()) {
			case STEPS_NAMES.CLEAN:
				return new CleanStep();
			case STEPS_NAMES.TRANSFORM:
				return new TransformStep();
			case STEPS_NAMES.ANALYSIS:
				return new AnalysisStep();
			default:
				throw new Error(`Unknown processing step: ${stepName}`);
		}
	}

	static getAvailableSteps = (): string[] => {
		return ["TRANSFORM", "CLEAN", "ANALYSIS"];
	};
}
