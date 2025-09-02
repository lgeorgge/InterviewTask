import StepFactory from "../stepFactory/stepFactory";
import type {
	PipelineConfiguration,
	ProcessingStatistics,
	ProcessingStep,
	TextData,
} from "../types/types";

export default class TextPipeline {
	private configurations: PipelineConfiguration;
	private processingSteps: ProcessingStep[] = [];
	private statistics: ProcessingStatistics = {
		changesMade: {},
		executionTimes: {},
		stepsExecuted: [],
	};

	private initializeSteps = () => {
		this.configurations.steps.forEach((step) => {
			try {
				const createdStep = StepFactory.createStep(step);
				this.processingSteps.push(createdStep);
			} catch (error) {
				console.warn(`can't find step with name ${step}`);
			}
		});
	};

	private processSingleText(text: string): TextData {
		let data: TextData = {
			currentText: text,
			originalText: text,
			metadata: {},
		};

		this.processingSteps.forEach((step) => {
			const startTime = Date.now();
			data = step.process(data);
			const time = Date.now() - startTime;

			// updating the stats
			this.statistics.executionTimes[step.name] =
				(this.statistics.executionTimes[step.name] || 0) + time;

			this.statistics.stepsExecuted.push(step.name);
			this.statistics.changesMade[`${data.currentText[0]}....`] =
				data.metadata;
		});

		return data;
	}

	/**
	 *
	 * @param configurations configuration object that has steps within
	 */

	constructor(configurations: PipelineConfiguration) {
		this.configurations = configurations;
		this.initializeSteps();
	}

	process(text: string | string[]): TextData | TextData[] {
		if (Array.isArray(text)) {
			return text.map((s) => this.processSingleText(s));
		}

		return this.processSingleText(text);
	}

	getStats() {
		return { ...this.statistics };
	}

	resetConfigurations() {
		this.configurations.steps = [];
	}

	resetStatistics(): void {
		this.statistics = {
			stepsExecuted: [],
			executionTimes: {},
			changesMade: {},
		};
	}

	getCurrentConfig() {
		return { ...this.configurations };
	}

	static getAvailableSteps(): string[] {
		return StepFactory.getAvailableSteps();
	}
}
