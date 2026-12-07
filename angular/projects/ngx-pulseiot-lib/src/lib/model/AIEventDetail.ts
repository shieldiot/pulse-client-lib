
import { AIContextReasoning } from './AIContextReasoning';
import { AIAttributionAssessment } from './AIAttributionAssessment';
import { AIHypothesis } from './AIHypothesis';
import { AIRecommendedActions } from './AIRecommendedActions';
import { BaseEntity } from './BaseEntity';
import { AIExecutiveSummary } from './AIExecutiveSummary';
import { AICrossCorrelationAnalysis } from './AICrossCorrelationAnalysis';

import { NewAIExecutiveSummary, NewAICrossCorrelationAnalysis, NewAIContextReasoning, NewAIAttributionAssessment, NewAIRecommendedActions } from '.';

// AIEventDetail represents the structured AI analysis result for a suspicious IP event.
// Embeds BaseEntity so it can be persisted in PostgreSQL (Id = IP address).
export class AIEventDetail extends BaseEntity {

	// Suspicious IP address (also stored as BaseEntity.Id) 
	public ip: string;

	// Analysis origin: "batch" | "realtime" 
	public source: string;

	// High-level classification and risk summary 
	public executiveSummary: AIExecutiveSummary;

	// Source cross-correlation analysis 
	public crossCorrelationAnalysis: AICrossCorrelationAnalysis;

	// Contextual reasoning based on network position and behavioral patterns 
	public contextReasoning: AIContextReasoning;

	// Evidence for and against various attribution hypotheses 
	public attributionAssessment: AIAttributionAssessment;

	// Ranked list of hypotheses with likelihood scores 
	public hypothesisRanking: AIHypothesis[];

	// Tiered recommended actions (immediate, short-term, medium-term) 
	public recommendedActions: AIRecommendedActions;

	// Final conclusion summarizing the analysis 
	public conclusion: string;

}

// New empty instance
export function NewAIEventDetail() : AIEventDetail {
	let result : AIEventDetail = new AIEventDetail();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.ip = '';
	result.source = '';
	result.executiveSummary = NewAIExecutiveSummary();
	result.crossCorrelationAnalysis = NewAICrossCorrelationAnalysis();
	result.contextReasoning = NewAIContextReasoning();
	result.attributionAssessment = NewAIAttributionAssessment();
	result.hypothesisRanking = [];
	result.recommendedActions = NewAIRecommendedActions();
	result.conclusion = '';
	return result;
}


