import { Dated, ongoingFirstThenRecent } from './sort-by-date';

describe('ongoingFirstThenRecent', () => {
  it('should put ongoing items first, then sort by most recent start date', () => {
    const items: (Dated & { id: string })[] = [
      { id: 'old-finished', startDate: '2020-01-01', endDate: '2020-06-01' },
      { id: 'new-ongoing', startDate: '2025-01-01', endDate: null },
      { id: 'new-finished', startDate: '2024-01-01', endDate: '2024-06-01' },
      { id: 'old-ongoing', startDate: '2021-01-01' },
    ];

    expect([...items].sort(ongoingFirstThenRecent).map((i) => i.id)).toEqual([
      'new-ongoing',
      'old-ongoing',
      'new-finished',
      'old-finished',
    ]);
  });
});
