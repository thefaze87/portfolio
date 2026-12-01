/**
 * CompetencyArticle — the body of one competency, shared by the dialog and
 * the styleguide specimen so the open state can be reviewed without opening
 * the modal.
 *
 * Server Component. The dialog that frames it is the client island.
 */

export interface Competency {
  title: string;
  summary: string;
  engagement: string;
  proof: string;
}

export function CompetencyArticle({ item }: { item: Competency }) {
  return (
    <div className="flex flex-col">
      <p className="type-body-lg" style={{ color: 'var(--color-text)', margin: 0 }}>
        {item.summary}
      </p>

      <div className="dialog-record">
        <span className="type-mono-label" style={{ color: 'var(--color-text-muted)' }}>
          In an engagement
        </span>
        <p
          className="type-body"
          style={{ margin: 0, marginTop: 'var(--space-3)', color: 'var(--color-text-muted)' }}
        >
          {item.engagement}
        </p>
      </div>

      <div className="dialog-record">
        <span className="type-mono-label" style={{ color: 'var(--color-text-muted)' }}>
          On the record
        </span>
        <p
          className="type-body"
          style={{ margin: 0, marginTop: 'var(--space-3)', color: 'var(--color-text-muted)' }}
        >
          {item.proof}
        </p>
      </div>
    </div>
  );
}
