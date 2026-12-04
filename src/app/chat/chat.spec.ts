import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Chat } from './chat';

describe('Chat', () => {
  let component: Chat;
  let fixture: ComponentFixture<Chat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chat],
    }).compileComponents();

    fixture = TestBed.createComponent(Chat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and show header and empty state', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(component).toBeTruthy();
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Technyks AI Chat');
    expect(el.textContent).toContain('Your AI assistant');
    expect(el.textContent).toContain('Start the conversation');
  });

  it('should render user messages on the right and bot messages on the left', async () => {
    component.history.set([
      { id: '1', role: 'user', content: 'Hello there' },
      { id: '2', role: 'bot', content: 'Hi! How can I help?' },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).not.toContain('Start the conversation');
    expect(el.querySelector('.justify-end .bg-teal-700')?.textContent).toContain('Hello there');
    expect(el.querySelector('.justify-start .bg-zinc-800')?.textContent).toContain(
      'Hi! How can I help?',
    );
  });

  it('should show typing indicator and disable form when loading is true', async () => {
    component.message.set('Test prompt');
    component.sendMessage();
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    const input = el.querySelector<HTMLInputElement>('#chat-message-input');
    const button = el.querySelector<HTMLButtonElement>('button[type="submit"]');

    expect(component.history().length).toBe(1);
    expect(component.message()).toBe('');
    expect(component.loading()).toBe(true);
    expect(el.textContent).toContain('Bot is typing...');
    expect(input?.disabled).toBe(true);
    expect(button?.disabled).toBe(true);
  });

  it('should display and dismiss error messages', async () => {
    component.error.set('Something went wrong');
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('[role="alert"]')?.textContent).toContain('Something went wrong');

    component.dismissError();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.querySelector('[role="alert"]')).toBeNull();
  });
});
