function calculateTextSimilarity(text1, text2) {
  const words1 = text1.toLowerCase().split(" ");
  const words2 = text2.toLowerCase().split(" ");

  let matchCount = 0;

  words1.forEach(word => {
    if (words2.includes(word)) {
      matchCount++;
    }
  });

  return matchCount / Math.max(words1.length, words2.length);
}

function calculateMatchScore(itemA, itemB) {
  const titleScore = calculateTextSimilarity(itemA.title, itemB.title);
  const descScore = calculateTextSimilarity(itemA.description, itemB.description);

  const locationScore =
    itemA.location.toLowerCase() === itemB.location.toLowerCase()
      ? 1
      : 0;

  const finalScore =
    titleScore * 0.4 +
    descScore * 0.4 +
    locationScore * 0.2;

  return Math.round(finalScore * 100);
}



export const findSmartMatches = (newItem, allItems) => {
  console.log("NEW ITEM:", newItem);
  console.log("ALL ITEMS:", allItems);

  const results = allItems
    .filter(item =>
      item.type !== newItem.type &&
      !item.resolved
    )
    .map(item => ({
      ...item,
      matchScore: calculateMatchScore(newItem, item)
    }))
    .filter(item => item.matchScore > 40)
    .sort((a, b) => b.matchScore - a.matchScore);

  console.log("MATCH RESULTS:", results);

  return results;
}