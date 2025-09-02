/**
 * this will follow factory design pattern to create processing steps classes
 */
import AnalysisStep from "../processingSteps/analysisStep.js";
import CleanStep from "../processingSteps/cleanStep.js";
import TransformStep from "../processingSteps/transformStep.js";
const STEPS_NAMES = {
    TRANSFORM: "TRANSFORM",
    CLEAN: "CLEAN",
    ANALYSIS: "ANALYSIS",
};
class StepFactory {
    static createStep(stepName) {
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
}
StepFactory.getAvailableSteps = () => {
    return ["TRANSFORM", "CLEAN", "ANALYSIS"];
};
export default StepFactory;
//# sourceMappingURL=stepFactory.js.map