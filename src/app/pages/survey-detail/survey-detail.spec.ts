import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Survey } from '../../models/survey';
import { SurveyService } from '../../services/survey';
import { SurveyDetail } from './survey-detail';

describe('SurveyDetail', () => {
  const survey: Survey = {
    id: 1,
    title: 'Test survey',
    description: '',
    deadline: '',
    category: 'Test',
    questions: [
      {
        text: 'Choose any',
        allowMultipleAnswers: true,
        answers: [
          { text: 'First', votes: 0 },
          { text: 'Second', votes: 0 },
        ],
      },
      {
        text: 'Choose one',
        allowMultipleAnswers: false,
        answers: [
          { text: 'First', votes: 0 },
          { text: 'Second', votes: 0 },
        ],
      },
    ],
    isPast: false,
  };

  let fixture: ComponentFixture<SurveyDetail>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [SurveyDetail],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } },
        },
        {
          provide: SurveyService,
          useValue: {
            getSurveyById: () => survey,
            saveSurveys: vi.fn(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyDetail);
  });

  it('keeps multiple selections unique and allows removing one', () => {
    const component = fixture.componentInstance;

    component.voteForQuestion(0, 0, createChangeEvent(true));
    component.voteForQuestion(0, 1, createChangeEvent(true));
    component.voteForQuestion(0, 0, createChangeEvent(true));

    expect(component.selectedAnswersByQuestion[0]).toEqual([0, 1]);

    component.voteForQuestion(0, 0, createChangeEvent(false));

    expect(component.selectedAnswersByQuestion[0]).toEqual([1]);
  });

  it('keeps single-choice questions limited to one selection', () => {
    const component = fixture.componentInstance;

    component.voteForQuestion(1, 0, createChangeEvent(true));
    component.voteForQuestion(1, 1, createChangeEvent(true));

    expect(component.selectedAnswersByQuestion[1]).toEqual([1]);
  });

  function createChangeEvent(checked: boolean): Event {
    const event = new Event('change');
    Object.defineProperty(event, 'target', { value: { checked } });
    return event;
  }
});
