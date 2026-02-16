import { Algorithm } from "./types"

export const binarySearch: Algorithm = {
  id: "2",
  name: "Binary Search",
  slug: "binary-search",
  category: "Searching",
  difficulty: "Easy",
  description: "An efficient algorithm for finding an item from a sorted list by repeatedly dividing the search interval in half.",
  overview: `Binary Search is a fast search algorithm with O(log n) time complexity. It works on sorted arrays by repeatedly dividing the search space in half.

**How it works:**
1. Start with the middle element
2. If target equals middle, return position
3. If target is less, search left half
4. If target is greater, search right half
5. Repeat until found or space is empty

**Use Cases:**
- Searching in sorted arrays
- Database indexing
- Finding boundaries`,
  timeComplexity: {
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)"
  },
  spaceComplexity: "O(1)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid; // Found
    } else if (arr[mid] < target) {
      left = mid + 1; // Search right half
    } else {
      right = mid - 1; // Search left half
    }
  }
  
  return -1; // Not found
}

// Example usage
const numbers = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(numbers, 7)); // Output: 3`
    },
    {
      language: "python",
      label: "Python",
      code: `def binary_search(arr, target):
    left = 0
    right = len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid  # Found
        elif arr[mid] < target:
            left = mid + 1  # Search right half
        else:
            right = mid - 1  # Search left half
    
    return -1  # Not found

# Example usage
numbers = [1, 3, 5, 7, 9, 11, 13, 15]
print(binary_search(numbers, 7))  # Output: 3`
    },
    {
      language: "java",
      label: "Java",
      code: `public class BinarySearch {
    public static int binarySearch(int[] arr, int target) {
        int left = 0;
        int right = arr.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (arr[mid] == target) {
                return mid; // Found
            } else if (arr[mid] < target) {
                left = mid + 1; // Search right half
            } else {
                right = mid - 1; // Search left half
            }
        }
        
        return -1; // Not found
    }
    
    public static void main(String[] args) {
        int[] numbers = {1, 3, 5, 7, 9, 11, 13, 15};
        System.out.println(binarySearch(numbers, 7)); // Output: 3
    }
}`
    },
    {
      language: "cpp",
      label: "C++",
      code: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) {
            return mid; // Found
        } else if (arr[mid] < target) {
            left = mid + 1; // Search right half
        } else {
            right = mid - 1; // Search left half
        }
    }
    
    return -1; // Not found
}

int main() {
    vector<int> numbers = {1, 3, 5, 7, 9, 11, 13, 15};
    cout << binarySearch(numbers, 7) << endl; // Output: 3
    
    return 0;
}`
    }
  ]
}
