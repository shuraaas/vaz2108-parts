import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { BellIcon, CalendarPlusIcon, CheckIcon, DownloadIcon, Trash2Icon, UploadIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { fmt, fmtDate } from '../data';
import { catHref } from '../route';
import { WORKS, WORK_BY_ID, current, expectedDate, isLog, perDay, statuses, toIcs, today, useLog, type Level, type Log, type Status } from '../service';

const LEVEL: Record<Level, { label: string; cls: string }> = {
  overdue: { label: 'Пора', cls: 'bg-destructive text-white' },
  soon: { label: 'Скоро', cls: 'bg-warn text-white' },
  ok: { label: 'В норме', cls: 'bg-good-bg text-good' },
  none: { label: 'Нет записей', cls: 'bg-muted text-muted-foreground' },
};

const ORDER: Level[] = ['overdue', 'soon', 'ok', 'none'];
const km = (n: number) => `${fmt(n)} км`;
const num = (s: string) => Number(s.replace(/\s/g, '')) || 0;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function dueCount(log: Log) {
  return statuses(log).filter(s => s.level === 'overdue' || s.level === 'soon').length;
}

const NOTIFIED = 'vaz2108-log-notified';

export function useLogReminder() {
  const { log } = useLog();
  useEffect(() => {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const due = statuses(log).filter(s => s.level === 'overdue' || s.level === 'soon');
    if (!due.length || localStorage.getItem(NOTIFIED) === today()) return;
    localStorage.setItem(NOTIFIED, today());
    new Notification('ВАЗ 2108: пора на обслуживание', { body: due.map(s => s.work.title).join(', '), tag: 'vaz2108-log' });
  }, [log]);
}

function Left({ s, log }: { s: Status; log: Log }) {
  if (s.level === 'none') return <span className="text-muted-foreground">Отметьте, когда делали последний раз</span>;
  if (s.level === 'overdue') {
    const why: string[] = [];
    if (s.leftKm !== null && s.leftKm <= 0) why.push(`пробег превышен на ${km(-s.leftKm)}`);
    if (s.dueDate && s.leftDays! <= 0) why.push(`срок вышел ${fmtDate(s.dueDate)}`);
    return <span className="font-medium text-destructive">Просрочено: {why.join(', ')}</span>;
  }
  const parts: string[] = [];
  if (s.leftKm !== null) parts.push(`через ${km(s.leftKm)}`);
  if (s.dueDate) parts.push(`до ${fmtDate(s.dueDate)}`);
  const when = expectedDate(s, log);
  return (
    <span>
      {parts.join(' или ')}
      {when && s.leftKm !== null && perDay(log) && when !== s.dueDate && <span className="text-muted-foreground"> · по пробегу примерно {fmtDate(when)}</span>}
    </span>
  );
}

function WorkCard({ s, log, onDone }: { s: Status; log: Log; onDone: () => void }) {
  const lv = LEVEL[s.level];
  const every = [s.work.km && `${fmt(s.work.km)} км`, s.work.months && `${s.work.months} мес.`].filter(Boolean).join(' или ');
  return (
    <Card size="sm" className={cn('px-(--card-spacing)', s.level === 'overdue' && 'ring-destructive/50', s.level === 'soon' && 'ring-warn/50')}>
      <div className="flex items-start justify-between gap-2">
        <b className="leading-snug">{s.work.title}</b>
        <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-xs font-medium', lv.cls)}>{lv.label}</span>
      </div>
      <p className="text-sm"><Left s={s} log={log} /></p>
      <p className="text-xs text-muted-foreground">
        Каждые {every}
        {s.last && <> · последний раз {fmtDate(s.last.date)}, {km(s.last.km)}</>}
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <Button variant="outline" size="sm" onClick={onDone}><CheckIcon />Сделано сегодня</Button>
        {s.work.buy && <Button variant="ghost" size="sm" nativeButton={false} render={<Link to={catHref(...s.work.buy)} />}>Запчасти</Button>}
      </div>
    </Card>
  );
}

export function LogView({ hidden }: { hidden: boolean }) {
  const { log, save } = useLog();
  const cur = current(log);
  const rate = perDay(log);
  const list = useMemo(() => statuses(log).sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level)), [log]);
  const [odo, setOdo] = useState('');
  const [form, setForm] = useState({ date: today(), km: '', works: [] as string[], note: '', cost: '' });
  const [msg, setMsg] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const [perm, setPerm] = useState(typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);

  const addOdo = () => {
    const v = num(odo);
    if (!v) return;
    save(l => ({ ...l, odo: [...l.odo, { date: today(), km: v }] }));
    setOdo('');
  };

  const done = (id: string) => {
    const v = cur?.km ?? 0;
    if (!v) {
      setMsg('Сначала укажите текущий пробег — от него считаются сроки.');
      return;
    }
    save(l => ({ ...l, records: [...l.records, { id: uid(), date: today(), km: v, works: [id], note: '', cost: 0 }] }));
    setMsg(`Записано: ${WORK_BY_ID.get(id)!.title}, ${km(v)}.`);
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const v = num(form.km);
    if (!v || !form.works.length) {
      setMsg('Нужны пробег и хотя бы одна работа.');
      return;
    }
    save(l => ({ ...l, records: [...l.records, { id: uid(), date: form.date, km: v, works: form.works, note: form.note.trim(), cost: num(form.cost) }] }));
    setForm({ date: today(), km: '', works: [], note: '', cost: '' });
    setMsg('Запись добавлена.');
  };

  const remove = (id: string) => {
    if (confirm('Удалить запись из журнала?')) save(l => ({ ...l, records: l.records.filter(r => r.id !== id) }));
  };

  const restore = async (f: File) => {
    try {
      const v = JSON.parse(await f.text());
      if (!isLog(v)) throw new Error();
      save(() => v);
      setMsg(`Журнал восстановлен: ${v.records.length} записей.`);
    } catch {
      setMsg('Это не файл журнала: восстановить не получилось.');
    }
  };

  const ask = async () => {
    if (typeof Notification === 'undefined') return;
    setPerm(await Notification.requestPermission());
  };

  const history = [...log.records].sort((a, b) => b.date.localeCompare(a.date) || b.km - a.km);
  const spent = log.records.reduce((s, r) => s + r.cost, 0);

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-7 pb-16" hidden={hidden}>
      <h2 className="mb-1.5 font-heading text-2xl font-semibold md:text-[28px]">Журнал обслуживания</h2>
      <p className="mb-5 max-w-[75ch] text-muted-foreground">
        Отмечайте пробег и сделанные работы — журнал посчитает, когда следующая замена. Интервалы — ориентир для
        ВАЗ 2108, сверяйтесь с сервисной книжкой и состоянием машины. Записи хранятся только в этом браузере: для
        переноса на другое устройство сохраните копию.
      </p>

      <div className="mb-6 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Пробег</CardTitle>
            <CardDescription>
              {cur ? <>Сейчас {km(cur.km)} на {fmtDate(cur.date)}{rate ? <>, в среднем {fmt(Math.round(rate * 30))} км в месяц</> : null}</> : 'Пробег ещё не указан'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex gap-2" onSubmit={e => { e.preventDefault(); addOdo(); }}>
              <Input inputMode="numeric" value={odo} onChange={e => setOdo(e.target.value.replace(/[^\d\s]/g, ''))} placeholder="Пробег сегодня, км" aria-label="Пробег сегодня" className="h-10 max-w-56" />
              <Button type="submit" className="h-10">Записать</Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Напоминания</CardTitle>
            <CardDescription>Сроки можно добавить в календарь телефона: он напомнит за 3 дня, даже если сайт закрыт.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={!log.records.length} onClick={() => download('vaz2108-to.ics', toIcs(log), 'text/calendar')}><CalendarPlusIcon />В календарь</Button>
            {perm !== 'unsupported' && (
              <Button variant="outline" disabled={perm !== 'default'} onClick={ask}>
                <BellIcon />{perm === 'granted' ? 'Уведомления включены' : perm === 'denied' ? 'Уведомления запрещены' : 'Уведомлять при открытии'}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {msg && <p role="status" className="mb-4 rounded-lg bg-muted px-3 py-2 text-sm">{msg}</p>}

      <div className="mb-8 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
        {list.map(s => <WorkCard key={s.work.id} s={s} log={log} onDone={() => done(s.work.id)} />)}
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Добавить запись</CardTitle>
          <CardDescription>Например, работы из сервисной книжки или сделанные раньше.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={add}>
            <div className="flex flex-wrap gap-3">
              <label className="grid gap-1 text-sm">Дата<Input type="date" value={form.date} max={today()} onChange={e => setForm({ ...form, date: e.target.value })} className="h-10 w-44" required /></label>
              <label className="grid gap-1 text-sm">Пробег, км<Input inputMode="numeric" value={form.km} onChange={e => setForm({ ...form, km: e.target.value.replace(/[^\d\s]/g, '') })} className="h-10 w-40" required /></label>
              <label className="grid gap-1 text-sm">Стоимость, ₽<Input inputMode="numeric" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value.replace(/[^\d\s]/g, '') })} className="h-10 w-36" /></label>
              <label className="grid flex-1 basis-60 gap-1 text-sm">Заметка<Input value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder="Масло 10W-40, фильтр Лада" className="h-10" /></label>
            </div>
            <fieldset className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-x-4 gap-y-1">
              <legend className="mb-1.5 text-sm">Что сделано</legend>
              {WORKS.map(w => (
                <label key={w.id} className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                  <Checkbox
                    checked={form.works.includes(w.id)}
                    onCheckedChange={v => setForm(f => ({ ...f, works: v ? [...f.works, w.id] : f.works.filter(x => x !== w.id) }))}
                  />
                  {w.title}
                </label>
              ))}
            </fieldset>
            <Button type="submit" className="h-10 justify-self-start">Добавить</Button>
          </form>
        </CardContent>
      </Card>

      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-heading text-xl font-semibold">История{spent > 0 && <span className="ml-2 text-base font-normal text-muted-foreground">потрачено {fmt(spent)} ₽</span>}</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" size="sm" disabled={!log.records.length && !log.odo.length} onClick={() => download(`vaz2108-log-${today()}.json`, JSON.stringify(log, null, 1), 'application/json')}><DownloadIcon />Сохранить копию</Button>
          <Button variant="ghost" size="sm" onClick={() => file.current?.click()}><UploadIcon />Восстановить</Button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={e => { const f = e.target.files?.[0]; if (f) restore(f); e.target.value = ''; }} />
        </div>
      </div>
      {history.length ? (
        <div className="rounded-xl bg-card ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Дата</TableHead>
                <TableHead className="text-right">Пробег</TableHead>
                <TableHead>Работы</TableHead>
                <TableHead className="text-right">Стоимость</TableHead>
                <TableHead className="w-10"><span className="sr-only">Удалить</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map(r => (
                <TableRow key={r.id}>
                  <TableCell className="tabular-nums">{fmtDate(r.date)}</TableCell>
                  <TableCell className="text-right tabular-nums">{fmt(r.km)}</TableCell>
                  <TableCell className="whitespace-normal">
                    <span className="flex flex-wrap gap-1">{r.works.map(w => <Badge key={w} variant="secondary">{WORK_BY_ID.get(w)?.title ?? w}</Badge>)}</span>
                    {r.note && <span className="mt-1 block text-xs text-muted-foreground">{r.note}</span>}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{r.cost ? `${fmt(r.cost)} ₽` : '—'}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" aria-label="Удалить запись" onClick={() => remove(r.id)}><Trash2Icon /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="text-muted-foreground">Записей пока нет.</p>
      )}
    </section>
  );
}
