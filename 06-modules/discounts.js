// A NAMED export: whoever imports this asks for `halfPrice` by name.
export function halfPrice(amount) {
  return amount / 2;
}

// The DEFAULT export: whoever imports this can call it what they like.
const saleName = "Winter sale";
export default saleName;