import { Algorithm } from "./types"

export const quickSort: Algorithm = {
  id: "3",
  name: "Quick Sort",
  slug: "quick-sort",
  category: "Sorting",
  difficulty: "Medium",
  description: "An efficient divide-and-conquer sorting algorithm that picks a pivot element and partitions the array around it.",
  overview: `Quick Sort is one of the most efficient sorting algorithms. It uses a divide-and-conquer strategy by selecting a 'pivot' element and partitioning the array so that elements smaller than the pivot come before it and elements greater come after.

**How it works:**
1. Choose a pivot element
2. Partition array around pivot
3. Recursively sort sub-arrays
4. Combine results

**Use Cases:**
- General-purpose sorting
- Large datasets
- In-place sorting needed`,
  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)"
  },
  spaceComplexity: "O(log n)",
  codeSnippets: [
    {
      language: "javascript",
      label: "JavaScript",
      code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(quickSort(numbers));`
    },
    {
      language: "python",
      label: "Python",
      code: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    
    if low < high:
        pivot_index = partition(arr, low, high)
        quick_sort(arr, low, pivot_index - 1)
        quick_sort(arr, pivot_index + 1, high)
    
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
print(quick_sort(numbers))`
    },
    {
      language: "java",
      label: "Java",
      code: `public class QuickSort {
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        }
    }
    
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        
        return i + 1;
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        quickSort(numbers, 0, numbers.length - 1);
        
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

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    quickSort(numbers, 0, numbers.size() - 1);
    
    for (int num : numbers) {
        cout << num << " ";
    }
    
    return 0;
}`
    }
  ]
}
