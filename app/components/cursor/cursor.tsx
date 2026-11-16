import { useEffect, useRef } from "react"

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // اگه دستگاه لمسی هست کرسر سفارشی لازم نیست
    if (window.matchMedia("(pointer: coarse)").matches) return

    const ring = ringRef.current!
    const dot = dotRef.current!

    const mouse = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 } // موقعیت حلقه (با تأخیر)
    let visible = false
    let hovering = false
    let pressed = false
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (!visible) {
        // اولین حرکت: بدون پرش از گوشه
        pos.x = mouse.x
        pos.y = mouse.y
        visible = true
        ring.style.opacity = "1"
        dot.style.opacity = "1"
      }

      // نقطه‌ی وسط دقیقاً زیر ماوس (بدون تأخیر)
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`

      // تشخیص المان‌های قابل کلیک
      const target = e.target as HTMLElement | null
      hovering = !!target?.closest("a, button, input, textarea, select, [role='button'], [data-cursor='hover']")
    }

    const onLeave = () => {
      visible = false
      ring.style.opacity = "0"
      dot.style.opacity = "0"
    }
    const onEnter = () => {
      if (mouse.x === -100) return
      visible = true
      ring.style.opacity = "1"
      dot.style.opacity = "1"
    }
    const onDown = () => (pressed = true)
    const onUp = () => (pressed = false)

    const tick = () => {
      // lerp: هر فریم ۱۸٪ به سمت ماوس نزدیک میشه → حس نرم و دنبال‌کننده
      pos.x += (mouse.x - pos.x) * 0.18
      pos.y += (mouse.y - pos.y) * 0.18

      const scale = pressed ? 0.8 : hovering ? 1 : 0.7
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)
    document.documentElement.addEventListener("mouseleave", onLeave)
    document.documentElement.addEventListener("mouseenter", onEnter)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      document.documentElement.removeEventListener("mouseenter", onEnter)
    }
  }, [])

  return (
    <>
      {/* حلقه‌ی بیرونی: نرم و دنبال‌کننده */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-50 h-6 w-6 rounded-full border border-black opacity-0 transition-[opacity,background-color,border-color] duration-200 will-change-transform dark:border-white"
      />
      {/* نقطه‌ی مرکزی: دقیق و بدون تأخیر */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-50 h-1 w-1 rounded-full bg-black opacity-0 transition-opacity duration-200 will-change-transform dark:bg-white"
      />
    </>
  )
}