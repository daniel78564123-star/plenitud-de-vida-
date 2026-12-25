import { Injectable, signal, OnDestroy } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChurchScheduleService implements OnDestroy {
  readonly isLiveNow = signal<boolean>(false);
  readonly nextServiceLabel = signal<string>('Domingos · 10:30 AM');
  readonly nextSundayDateLabel = signal<string>('este domingo');

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.refresh();
    if (typeof window !== 'undefined') {
      this.intervalId = setInterval(() => this.refresh(), 60_000);
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  getNextSundayStart(): Date {
    const now = new Date();
    const target = new Date(now);
    const day = now.getDay();
    const daysUntil = (7 - day) % 7;

    target.setDate(now.getDate() + daysUntil);
    target.setHours(10, 30, 0, 0);

    const endOfTodayService = new Date(target);
    endOfTodayService.setHours(12, 0, 0, 0);
    if (daysUntil === 0 && now.getTime() > endOfTodayService.getTime()) {
      target.setDate(target.getDate() + 7);
    }

    return target;
  }

  getGoogleCalendarUrl(): string {
    const start = this.getNextSundayStart();
    const end = new Date(start.getTime() + 90 * 60 * 1000);

    const fmt = (d: Date) =>
      d.getFullYear().toString() +
      String(d.getMonth() + 1).padStart(2, '0') +
      String(d.getDate()).padStart(2, '0') +
      'T' +
      String(d.getHours()).padStart(2, '0') +
      String(d.getMinutes()).padStart(2, '0') +
      '00';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Reunión Dominical · IDD Plenitud de Vida',
      dates: `${fmt(start)}/${fmt(end)}`,
      ctz: 'America/Bogota',
      location: 'Calle 22 #30-42, Barrio Las Américas, Armenia, Quindío',
      details: 'Te esperamos en IDD Plenitud de Vida. Ambiente familiar, alabanza y enseñanza bíblica. Contamos con espacio PleniKids para niños.'
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  downloadIcsFile(): void {
    const start = this.getNextSundayStart();
    const end = new Date(start.getTime() + 90 * 60 * 1000);

    const fmt = (d: Date) =>
      d.getFullYear().toString() +
      String(d.getMonth() + 1).padStart(2, '0') +
      String(d.getDate()).padStart(2, '0') +
      'T' +
      String(d.getHours()).padStart(2, '0') +
      String(d.getMinutes()).padStart(2, '0') +
      '00';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//IDD Plenitud de Vida//Visita Dominical//ES',
      'BEGIN:VEVENT',
      `DTSTART;TZID=America/Bogota:${fmt(start)}`,
      `DTEND;TZID=America/Bogota:${fmt(end)}`,
      'SUMMARY:Reunión Dominical · IDD Plenitud de Vida',
      'LOCATION:Calle 22 #30-42\\, Barrio Las Américas\\, Armenia\\, Quindío',
      'DESCRIPTION:Te esperamos en IDD Plenitud de Vida. Ambiente familiar y PleniKids disponible.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'visita-idd-plenitud-de-vida.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  private refresh(): void {
    const now = new Date();
    const isSunday = now.getDay() === 0;
    const minutesOfDay = now.getHours() * 60 + now.getMinutes();
    const live = isSunday && minutesOfDay >= 10 * 60 + 30 && minutesOfDay <= 12 * 60;

    this.isLiveNow.set(live);

    const nextStart = this.getNextSundayStart();
    try {
      const formattedDate = nextStart.toLocaleDateString('es-CO', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      });
      this.nextSundayDateLabel.set(formattedDate);
    } catch {
      this.nextSundayDateLabel.set('este domingo');
    }

    if (live) {
      this.nextServiceLabel.set('Reunión en curso ahora · 10:30 AM');
      return;
    }

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfTarget = new Date(nextStart.getFullYear(), nextStart.getMonth(), nextStart.getDate());
    const calendarDays = Math.round((startOfTarget.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24));

    if (calendarDays === 0) {
      this.nextServiceLabel.set('Hoy · 10:30 AM');
    } else if (calendarDays === 1) {
      this.nextServiceLabel.set('Mañana · 10:30 AM');
    } else {
      this.nextServiceLabel.set(`Este domingo · 10:30 AM (en ${calendarDays} días)`);
    }
  }
}
