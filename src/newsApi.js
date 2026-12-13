// The NewsAPI key comes from the .env file (REACT_APP_NEWS_API_KEY), never from the code.
// Create React App copies it into the built JavaScript, so anyone using a live copy of the site
// can still read it: only ever use a free NewsAPI developer key here.
export const NEWS_API_KEY = process.env.REACT_APP_NEWS_API_KEY;

if (!NEWS_API_KEY) {
    console.warn('WittyNewsWire: REACT_APP_NEWS_API_KEY is not set. Copy .env.example to .env and add your NewsAPI key.');
}
