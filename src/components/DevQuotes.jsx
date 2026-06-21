const quotes = [
  { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
  { text: 'Imagination is more important than knowledge.', author: 'Albert Einstein' },
  { text: 'Be water, my friend.', author: 'Bruce Lee' },
  { text: 'What you seek is seeking you.', author: 'Rumi' },
  { text: 'The obstacle is the way.', author: 'Marcus Aurelius' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb' },
  { text: 'Do what you can, with what you have, where you are.', author: 'Theodore Roosevelt' },
  { text: 'Everything you can imagine is real.', author: 'Pablo Picasso' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'Perfection is not attainable, but if we chase perfection we can catch excellence.', author: 'Vince Lombardi' },
  { text: 'Your time is limited. Don\'t waste it living someone else\'s life.', author: 'Steve Jobs' },
  { text: 'The mind is everything. What you think, you become.', author: 'Buddha' },
  { text: 'Discipline is the bridge between goals and accomplishment.', author: 'Jim Rohn' },
  { text: 'Knowing is not enough, we must apply. Willing is not enough, we must do.', author: 'Bruce Lee' },
];

const randomIndex = Math.floor(Math.random() * quotes.length);

function DevQuotes() {
  const quote = quotes[randomIndex];

  return (
    <div className="sm-quotes-wrap">
      <div className="sm-quotes-content">
        <p className="sm-quotes-text">
          &ldquo;{quote.text}&rdquo;
        </p>
        <span className="sm-quotes-author">
          &mdash; {quote.author}
        </span>
      </div>
    </div>
  );
}

export default DevQuotes;
