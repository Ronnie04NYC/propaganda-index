import { Option, Question, AnalysisResult } from "../types";
export const analyzeResults = async (answers: {question: Question; option: Option}[], totalScore: number, maxScore: number): Promise<AnalysisResult> => {
 const correct = answers.filter(a => a.option.score === 0).length;
 return {title: "Reasoning Profile", description: `You selected the strongest evidence-based answer on ${correct} of ${answers.length} items. Review the explanations to practice verification and calibrated uncertainty. This score is educational, not a psychological diagnosis.`, traits: [`${correct} supported answers`, `${answers.length-correct} items to review`, `Missed-item points: ${totalScore}/${maxScore}`]};
};