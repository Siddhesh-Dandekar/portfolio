const structures = ['Array', 'LinkedList', 'Stack', 'Queue', 'Trees', 'Recursion'];
const sorting    = ['Insertion Sort', 'Bubble Sort', 'Selection Sort'];
const searching  = ['Linear Search', 'Binary Search'];

const LEETCODE_USERNAME = 'siddhesh0129';

function Section3() {
  return (
    <section className="sm-section fade-up-5">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Problem Solving</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Data Structures &amp; Algorithms
        </h2>
      </div>

      <div className="sm-dsa-grid">

        {/* LeetCode stat */}
        <div className="sm-dsa-stat" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '28px 48px 28px 0', borderRight: '1px solid var(--color-border)' }}>
          <span className="font-display" style={{ fontSize: '64px', fontWeight: 300, color: 'var(--color-accent)', lineHeight: 1 }}>50+</span>
          <span style={{ fontSize: '11px', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-subtle)' }}>
            Problems Solved
          </span>
          <a
            href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View LeetCode profile"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--color-muted)', textDecoration: 'none', fontSize: '12px', fontWeight: 300, marginTop: '10px' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 01.066-.523 2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0013.483 0zm-2.866 12.815a1.38 1.38 0 00-1.38 1.382 1.38 1.38 0 001.38 1.382H20.79a1.38 1.38 0 001.38-1.382 1.38 1.38 0 00-1.38-1.382z" fill="#FFA116"/>
            </svg>
            <span>LeetCode</span>
          </a>
        </div>

        {/* Topics */}
        <div className="sm-dsa-topics" style={{ padding: '28px 0', display: 'flex', flexDirection: 'column', gap: '24px' }}>

          <div>
            <p className="sm-skill-label" style={{ marginBottom: '12px' }}>Data Structures</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {structures.map(s => <span key={s} className="sm-pill">{s}</span>)}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '24px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            <div>
              <p className="sm-skill-label" style={{ marginBottom: '12px' }}>Sorting</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {sorting.map(s => <span key={s} className="sm-pill">{s}</span>)}
              </div>
            </div>
            <div>
              <p className="sm-skill-label" style={{ marginBottom: '12px' }}>Searching</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {searching.map(s => <span key={s} className="sm-pill">{s}</span>)}
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Section3;
