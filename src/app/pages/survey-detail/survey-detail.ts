import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Survey } from '../../models/survey';
import { SurveyService } from '../../services/survey';

@Component({
  selector: 'app-survey-detail',
  imports: [RouterLink],
  templateUrl: './survey-detail.html',
  styleUrl: './survey-detail.scss',
})
export class SurveyDetail {
  survey?: Survey;
  selectedAnswersByQuestion: number[][] = [];
  surveyCompleted = false;
  hasVoted = false;
  showVoteToast = false;
  showMobileResults = true;
  private surveyId = 0;
  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private route: ActivatedRoute,
    private surveyService: SurveyService,
  ) {
    this.surveyId = Number(this.route.snapshot.paramMap.get('id'));
    this.survey = this.surveyService.getSurveyById(this.surveyId);
    this.hasVoted = localStorage.getItem(this.getVoteKey()) === 'true';
    this.surveyCompleted = this.hasVoted;
  }

  private getVoteKey(): string {
    return `survey-voted-${this.surveyId}`;
  }

  getAnswerLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }

  completeSurvey(): void {
    if (!this.survey || this.hasVoted || this.isExpired || !this.hasSelectedAnswers()) {
      return;
    }

    this.selectedAnswersByQuestion.forEach((answerIndexes, questionIndex) => {
      const question = this.survey?.questions[questionIndex];

      answerIndexes.forEach((answerIndex) => {
        const answer = question?.answers[answerIndex];

        if (answer) {
          answer.votes++;
        }
      });
    });

    this.surveyService.saveSurveys();
    this.hasVoted = true;
    this.surveyCompleted = true;
    localStorage.setItem(this.getVoteKey(), 'true');
    this.showVoteToast = true;

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.showVoteToast = false;
    }, 5000);
  }

  toggleMobileResults(): void {
    this.showMobileResults = !this.showMobileResults;
  }

  formatDeadline(deadline: string): string {
    const parts = deadline.split('-');
    if (parts.length !== 3) {
      return deadline;
    }
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }

  hasSelectedAnswers(): boolean {
    return this.selectedAnswersByQuestion.some((answerIndexes) => answerIndexes.length > 0);
  }

  getLivePercentage(questionIndex: number, answerIndex: number): number {
    const question = this.survey?.questions[questionIndex];
    if (!question) {
      return 0;
    }

    const getEffectiveVotes = (idx: number): number => {
      const baseVotes = question.answers[idx]?.votes ?? 0;
      if (this.hasVoted || this.isExpired) {
        return baseVotes;
      }
      return baseVotes + (this.isAnswerSelected(questionIndex, idx) ? 1 : 0);
    };

    const totalVotes = question.answers.reduce((sum, _, idx) => sum + getEffectiveVotes(idx), 0);

    if (totalVotes === 0) {
      return 0;
    }

    return Math.round((getEffectiveVotes(answerIndex) / totalVotes) * 100);
  }

  get isExpired(): boolean {
    if (!this.survey?.deadline) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(`${this.survey.deadline}T00:00:00`);

    return deadline < today;
  }

  voteForQuestion(questionIndex: number, answerIndex: number, event: Event): void {
    if (!this.survey || this.hasVoted || this.isExpired) {
      return;
    }

    const input = event.target as HTMLInputElement;
    const question = this.survey.questions[questionIndex];

    if (!question || !Number.isInteger(answerIndex) || !question.answers[answerIndex]) {
      return;
    }

    const selectedAnswers = this.selectedAnswersByQuestion[questionIndex] ?? [];

    if (question.allowMultipleAnswers) {
      this.selectedAnswersByQuestion[questionIndex] = input.checked
        ? [...new Set([...selectedAnswers, answerIndex])]
        : selectedAnswers.filter((selectedIndex) => selectedIndex !== answerIndex);
      return;
    }

    this.selectedAnswersByQuestion[questionIndex] = input.checked ? [answerIndex] : [];
  }

  closeVoteToast(): void {
    this.showVoteToast = false;
  }

  isAnswerSelected(questionIndex: number, answerIndex: number): boolean {
    return this.selectedAnswersByQuestion[questionIndex]?.includes(answerIndex) ?? false;
  }
}
