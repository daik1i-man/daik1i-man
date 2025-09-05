'use client'

import { useEffect, useRef, useState } from "react"

export function useHooks() {
    const [isDark, setIsDark] = useState(true)
    const [activeSection, setActiveSection] = useState("")
    const sectionsRef = useRef<(HTMLElement | null)[]>([])

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark)
    }, [isDark])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in-up")
                        setActiveSection(entry.target.id)
                    }
                })
            },
            { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
        )

        sectionsRef.current.forEach((section) => {
            if (section) observer.observe(section)
        })

        return () => observer.disconnect()
    }, [])

    const toggleTheme = () => {
        setIsDark(!isDark)
    }

    return { isDark, toggleTheme, activeSection, sectionsRef }
}