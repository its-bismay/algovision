import { Algorithm } from "./types"

export const selectionSort: Algorithm = {
  id: "5",
  name: "Selection Sort",
  slug: "selection-sort",
  category: "Sorting",
  difficulty: "Easy",
  description: "A simple sorting algorithm that repeatedly finds the minimum element from the unsorted portion and places it at the beginning.",
  overview: `Selection Sort divides the array into sorted and unsorted portions. It repeatedly selects the smallest (or largest) element from the unsorted portion and moves it to the end of the sorted portion.

**How it works:**
1. Find minimum in unsorted portion
2. Swap with first unsorted element
3. Move boundary between sorted/unsorted
4. Repeat until array is sorted

**Use Cases:**
- Small datasets
- When memory writes are expensive
- Simple implementation needed`,
  timeComplexity: {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(1)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function selectionSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    // Find minimum element in unsorted portion
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    
    // Swap minimum with first unsorted element
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  
  return arr;
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(selectionSort(numbers));`
    },
    {
      language: "python",
      label: "Python",
      code: `def selection_sort(arr):
    n = len(arr)
    
    for i in range(n - 1):
        min_idx = i
        
        # Find minimum element in unsorted portion
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        
        # Swap minimum with first unsorted element
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    
    return arr

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
print(selection_sort(numbers))`
    },
    {
      language: "java",
      label: "Java",
      code: `public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            
            // Find minimum element in unsorted portion
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            
            // Swap minimum with first unsorted element
            if (minIdx != i) {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        selectionSort(numbers);
        
        for (int num : numbers) {
            System.out.print(num + " ");
        }
    }
}`
    },
    {
      language: "cpp",
      label: "C++",
      code: `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        
        // Find minimum element in unsorted portion
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        
        // Swap minimum with first unsorted element
        if (minIdx != i) {
            swap(arr[i], arr[minIdx]);
        }
    }
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    selectionSort(numbers);
    
    for (int num : numbers) {
        cout << num << " ";
    }
    
    return 0;
}`
    }
  ]
}
