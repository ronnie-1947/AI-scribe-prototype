'use client'

function useLocalStorage<T>(): [(key:string)=>string|null, (key:string, value: T)=>void, (key:string) => void] {
  // Function to get the stored value from local storage
  
  function getStoredValue(key: string): string|null {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item): null
  }

  // Function to set the value in local storage
  const setValue = (key: string, value: T) => {
    if(key === 'undefined')return
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  // Remove local value
  const removeVal = (key: string) =>{
    window.localStorage.removeItem(key)
  }

  return [getStoredValue, setValue, removeVal]
}

export default useLocalStorage
