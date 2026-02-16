import { Algorithm } from "./types"

export const insertionSort: Algorithm = {
  id: "4",
  name: "Insertion Sort",
  slug: "insertion-sort",
  category: "Sorting",
  difficulty: "Easy",
  description: "A simple sorting algorithm that builds the final sorted array one item at a time by inserting elements into their correct position.",
  overview: `Insertion Sort works similar to how you sort playing cards in your hands. It builds the sorted array one element at a time by comparing each new element with the already sorted elements and inserting it in the correct position.

**How it works:**
1. Start with second element
2. Compare with elements in sorted portion
3. Shift larger elements right
4. Insert element in correct position
5. Repeat for all elements

**Use Cases:**
- Small datasets
- Nearly sorted data
- Online sorting (data arrives over time)`,
  timeComplexity: {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(1)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function insertionSort(arr) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    
    // Move elements greater than key one position ahead
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    
    arr[j + 1] = key;
  }
  
  return arr;
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(insertionSort(numbers));`
    },
    {
      language: "python",
      label: "Python",
      code: `def insertion_sort(arr):
    n = len(arr)
    
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        
        # Move elements greater than key one position ahead
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        
        arr[j + 1] = key
    
    return arr

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
print(insertion_sort(numbers))`
    },
    {
      language: "java",
      label: "Java",
      code: `public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            
            // Move elements greater than key one position ahead
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            
            arr[j + 1] = key;
        }
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        insertionSort(numbers);
        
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

void insertionSort(vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        // Move elements greater than key one position ahead
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    insertionSort(numbers);
    
    for (int num : numbers) {
        cout << num << " ";
    }
    
    return 0;
}`
    }
  ]
}
