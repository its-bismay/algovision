import { Algorithm } from "./types"

export const linearSearch: Algorithm = {
  id: "6",
  name: "Linear Search",
  slug: "linear-search",
  category: "Searching",
  difficulty: "Easy",
  description: "A simple search algorithm that checks every element in the array sequentially until the target is found or the end is reached.",
  overview: `Linear Search is the simplest search algorithm. It sequentially checks each element of the array until a match is found or the whole array has been searched.

**How it works:**
1. Start from the first element
2. Compare each element with target
3. If match found, return index
4. If end reached, target not found

**Use Cases:**
- Small datasets
- Unsorted arrays
- Simple implementation needed`,
  timeComplexity: {
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)"
  },
  spaceComplexity: "O(1)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Found
    }
  }
  return -1; // Not found
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(linearSearch(numbers, 22)); // Output: 4`
    },
    {
      language: "python",
      label: "Python",
      code: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # Found
    return -1  # Not found

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
print(linear_search(numbers, 22))  # Output: 4`
    },
    {
      language: "java",
      label: "Java",
      code: `public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i; // Found
            }
        }
        return -1; // Not found
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        System.out.println(linearSearch(numbers, 22)); // Output: 4
    }
}`
    },
    {
      language: "cpp",
      label: "C++",
      code: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i; // Found
        }
    }
    return -1; // Not found
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    cout << linearSearch(numbers, 22) << endl; // Output: 4
    
    return 0;
}`
    }
  ]
}
