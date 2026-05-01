/**
 * Parse a voice command transcript and return an intent + payload.
 */
export function parseVoiceCommand(transcript) {
  const text = transcript.toLowerCase().trim();

  // "show me [category]"
  const categoryMatch = text.match(/show\s+(?:me\s+)?(\w+)/);
  const categories = ['clothing', 'footwear', 'accessories', 'jewelry'];

  if (categoryMatch) {
    const cat = categoryMatch[1];
    const matched = categories.find((c) => c.startsWith(cat) || cat.startsWith(c));
    if (matched) {
      return {
        intent: 'navigate',
        path: `/products?category=${matched.charAt(0).toUpperCase() + matched.slice(1)}`,
        response: `Showing ${matched} products for you.`,
      };
    }
  }

  // "search for [term]"
  const searchMatch = text.match(/search\s+(?:for\s+)?(.+)/);
  if (searchMatch) {
    const term = searchMatch[1].trim();
    return {
      intent: 'navigate',
      path: `/products?search=${encodeURIComponent(term)}`,
      response: `Searching for "${term}".`,
    };
  }

  // "show products under [price]"
  const priceMatch = text.match(/(?:under|below|less\s+than)\s+\$?(\d+)/);
  if (priceMatch) {
    return {
      intent: 'navigate',
      path: `/products?maxPrice=${priceMatch[1]}`,
      response: `Showing products under $${priceMatch[1]}.`,
    };
  }

  // "add to cart"
  if (text.includes('add to cart') || text.includes('add this')) {
    return {
      intent: 'addToCart',
      response: 'Adding this item to your cart.',
    };
  }

  // "go to cart"
  if (text.includes('go to cart') || text.includes('open cart') || text.includes('view cart')) {
    return {
      intent: 'navigate',
      path: '/cart',
      response: 'Opening your cart.',
    };
  }

  // "go to checkout"
  if (text.includes('checkout') || text.includes('check out')) {
    return {
      intent: 'navigate',
      path: '/checkout',
      response: 'Taking you to checkout.',
    };
  }

  // "go home"
  if (text.includes('go home') || text.includes('home page') || text === 'home') {
    return {
      intent: 'navigate',
      path: '/',
      response: 'Going to the home page.',
    };
  }

  // "show my orders"
  if (text.includes('my orders') || text.includes('order history')) {
    return {
      intent: 'navigate',
      path: '/profile',
      response: 'Showing your orders.',
    };
  }

  // "sort by price low to high"
  if (text.includes('sort') && text.includes('low')) {
    return {
      intent: 'sort',
      value: 'price_asc',
      response: 'Sorting products by price, low to high.',
    };
  }

  // "sort by price high to low"
  if (text.includes('sort') && text.includes('high')) {
    return {
      intent: 'sort',
      value: 'price_desc',
      response: 'Sorting products by price, high to low.',
    };
  }

  // "sort by rating"
  if (text.includes('sort') && (text.includes('rating') || text.includes('rated'))) {
    return {
      intent: 'sort',
      value: 'top_rated',
      response: 'Sorting by top rated.',
    };
  }

  // Unknown
  return {
    intent: 'unknown',
    response: "I didn't understand that. Try saying \"show me clothing\", \"search for shoes\", or \"add to cart\".",
  };
}
