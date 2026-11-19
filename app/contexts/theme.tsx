import { create } from "zustand"

interface IUseTheme {
  isDark: boolean | null,
  setIsDark: (val: boolean) => void
}

const useTheme = create<IUseTheme>((set) => ({
  isDark: null,

  setIsDark: (val) => {
    return set(state => ({ isDark:val}))
  }
}))



export default useTheme;