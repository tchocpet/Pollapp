import { Injectable } from '@angular/core';
import { Survey } from '../models/survey';

@Injectable({
  providedIn: 'root',
})
export class SurveyService {
  private readonly storageVersionKey = 'surveysVersion';
  private readonly currentStorageVersion = 'figma-defaults-v5';

  private surveys: Survey[] = this.createDefaultSurveys();

  constructor() {
    const savedSurveys = localStorage.getItem('surveys');
    const savedVersion = localStorage.getItem(this.storageVersionKey);

    if (savedSurveys && savedVersion === this.currentStorageVersion) {
      this.surveys = JSON.parse(savedSurveys);
      return;
    }

    const customSurveys: Survey[] = savedSurveys
      ? (JSON.parse(savedSurveys) as Survey[]).filter((survey) => survey.id >= 8)
      : [];

    this.surveys = [...this.createDefaultSurveys(), ...customSurveys];
    this.saveSurveys();
    localStorage.setItem(this.storageVersionKey, this.currentStorageVersion);
  }

  private createDefaultSurveys(): Survey[] {
    return [
      {
        id: 1,
        title: "Let's Plan the Next Team Event Together",
        description:
          'We want to create team activities that everyone will enjoy - share your preferences and ideas in our survey to help us plan better experiences together.',
        deadline: this.getDateAfterDays(2),
        category: 'Team activities',
        questions: [
          {
            text: 'Which date would work best for you?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'Friday, next week', votes: 3 },
              { text: 'Friday, in two weeks', votes: 5 },
              { text: 'Saturday afternoon', votes: 1 },
              { text: 'End of the month, Friday', votes: 3 },
            ],
          },
          {
            text: 'Choose the activities you prefer?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'Outdoor adventure like kayaking', votes: 6 },
              { text: 'Office Costume Party', votes: 1 },
              { text: 'Bowling, mini-golf, volleyball', votes: 4 },
              { text: 'Beach party, music & cocktails', votes: 3 },
              { text: 'Escape room', votes: 5 },
            ],
          },
          {
            text: "What's most important to you in a team event?",
            allowMultipleAnswers: true,
            answers: [
              { text: 'Team bonding', votes: 7 },
              { text: 'Food and drinks', votes: 4 },
              { text: 'Trying something new', votes: 3 },
              { text: 'Keeping it low-key and stress-free', votes: 3 },
            ],
          },
          {
            text: 'How long would you prefer the event to last?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'Half a day', votes: 2 },
              { text: 'Full day', votes: 10 },
              { text: 'Evening only', votes: 2 },
            ],
          },
        ],
        isPast: false,
      },
      {
        id: 2,
        title: 'Fit & wellness survey!',
        description: 'Help us choose wellness activities that fit the whole team.',
        deadline: this.getDateAfterDays(5),
        category: 'Health & Wellness',
        questions: [
          {
            text: 'Which wellness activity sounds best?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'Team yoga', votes: 4 },
              { text: 'Healthy cooking workshop', votes: 5 },
              { text: 'Step & walking challenge', votes: 6 },
            ],
          },
          {
            text: 'When would you prefer to join?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'Before work (morning)', votes: 3 },
              { text: 'During lunch break', votes: 7 },
              { text: 'After work', votes: 5 },
            ],
          },
        ],
        isPast: false,
      },
      {
        id: 3,
        title: 'Gaming habits and favorite games!',
        description: 'Tell us which games and play styles your group enjoys most.',
        deadline: this.getDateAfterDays(9),
        category: 'Gaming',
        questions: [
          {
            text: 'Which game night style do you prefer?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'Co-op games', votes: 5 },
              { text: 'Party games', votes: 8 },
              { text: 'Strategy games', votes: 3 },
            ],
          },
          {
            text: 'Which platform do you play on most?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'PC', votes: 7 },
              { text: 'Console (PS5 / Switch / Xbox)', votes: 6 },
              { text: 'Board & card games in person', votes: 4 },
            ],
          },
        ],
        isPast: false,
      },
      {
        id: 4,
        title: 'Healthier future: Fit & wellness survey!',
        description: 'Share your wellness interests and help plan healthy office routines.',
        deadline: this.getDateAfterDays(14),
        category: 'Healthy Lifestyle',
        questions: [
          {
            text: 'What healthy habit would you like to focus on?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'More movement during the workday', votes: 6 },
              { text: 'Balanced meal prep ideas', votes: 5 },
              { text: 'Mindfulness & stress reduction', votes: 4 },
            ],
          },
        ],
        isPast: false,
      },
      {
        id: 5,
        title: 'Summer Team Retreat Feedback',
        description:
          'Thank you for joining our summer retreat! Here are the final results from everyone who participated.',
        deadline: this.getDateAfterDays(-5),
        category: 'Team activities',
        questions: [
          {
            text: 'How satisfied were you with the retreat overall?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'Very satisfied', votes: 11 },
              { text: 'Satisfied', votes: 4 },
              { text: 'Neutral', votes: 1 },
            ],
          },
          {
            text: 'Which part did you enjoy the most?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'Outdoor group games', votes: 9 },
              { text: 'Evening BBQ & music', votes: 12 },
              { text: 'Creative workshops', votes: 5 },
            ],
          },
        ],
        isPast: true,
      },
      {
        id: 6,
        title: 'Office Snack & Lunch Preferences',
        description:
          'We asked the team about healthy snacks and lunch options for the office kitchen.',
        deadline: this.getDateAfterDays(-12),
        category: 'Healthy Lifestyle',
        questions: [
          {
            text: 'Which snacks should we stock regularly?',
            allowMultipleAnswers: true,
            answers: [
              { text: 'Fresh fruit & berries', votes: 10 },
              { text: 'Nuts & trail mix', votes: 7 },
              { text: 'Protein bars & smoothies', votes: 6 },
            ],
          },
          {
            text: 'How often would you join a shared team lunch?',
            allowMultipleAnswers: false,
            answers: [
              { text: 'Once a week', votes: 9 },
              { text: 'Twice a month', votes: 5 },
              { text: 'Once a month', votes: 2 },
            ],
          },
        ],
        isPast: true,
      },
    ];
  }

  private getDateAfterDays(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  getSurveys(): Survey[] {
    return this.surveys;
  }

  getSurveyById(id: number): Survey | undefined {
    return this.surveys.find((survey) => survey.id === id);
  }

  addSurvey(survey: Survey): void {
    this.surveys.push(survey);
    this.saveSurveys();
  }

  deleteSurvey(id: number): void {
    this.surveys = this.surveys.filter((survey) => survey.id !== id);
    this.saveSurveys();
  }

  saveSurveys(): void {
    localStorage.setItem('surveys', JSON.stringify(this.surveys));
  }
}
