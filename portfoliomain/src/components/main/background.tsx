import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; radius: number }

const AREA_PER_PARTICLE = 14000
const MAX_PARTICLES = 130
const LINK_DISTANCE = 130
const CURSOR_LINK_DISTANCE = 180
const SPOTLIGHT_RADIUS = 260
const MAX_SPEED = 25 // pixels per second

const Background = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')
        if (!canvas || !ctx) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let particles: Particle[] = []
        let cursor: { x: number; y: number } | null = null
        let width = 0
        let height = 0
        let frame = 0
        let lastTime = 0

        const createParticle = (): Particle => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 2 * MAX_SPEED,
            vy: (Math.random() - 0.5) * 2 * MAX_SPEED,
            radius: 1 + Math.random() * 1.5,
        })

        const drawLink = (x1: number, y1: number, x2: number, y2: number, maxDistance: number, maxAlpha: number) => {
            const distance = Math.hypot(x2 - x1, y2 - y1)
            if (distance >= maxDistance) return
            ctx.strokeStyle = `rgba(14, 165, 233, ${maxAlpha * (1 - distance / maxDistance)})`
            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.stroke()
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height)

            if (cursor) {
                const glow = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, SPOTLIGHT_RADIUS)
                glow.addColorStop(0, 'rgba(14, 165, 233, 0.18)')
                glow.addColorStop(1, 'rgba(14, 165, 233, 0)')
                ctx.fillStyle = glow
                ctx.fillRect(0, 0, width, height)
            }

            ctx.lineWidth = 1
            particles.forEach((particle, i) => {
                for (let j = i + 1; j < particles.length; j++) {
                    drawLink(particle.x, particle.y, particles[j].x, particles[j].y, LINK_DISTANCE, 0.35)
                }
                if (cursor) {
                    drawLink(particle.x, particle.y, cursor.x, cursor.y, CURSOR_LINK_DISTANCE, 0.6)
                }
            })

            ctx.fillStyle = 'rgba(56, 189, 248, 0.7)'
            particles.forEach(({ x, y, radius }) => {
                ctx.beginPath()
                ctx.arc(x, y, radius, 0, Math.PI * 2)
                ctx.fill()
            })
        }

        const animate = (time: number) => {
            // Cap the step so particles don't jump after the tab has been in the background
            const seconds = Math.min((time - lastTime) / 1000, 0.05)
            lastTime = time

            particles.forEach((particle) => {
                particle.x += particle.vx * seconds
                particle.y += particle.vy * seconds
                if (particle.x < 0 || particle.x > width) {
                    particle.vx *= -1
                    particle.x = Math.min(Math.max(particle.x, 0), width)
                }
                if (particle.y < 0 || particle.y > height) {
                    particle.vy *= -1
                    particle.y = Math.min(Math.max(particle.y, 0), height)
                }
            })

            draw()
            frame = requestAnimationFrame(animate)
        }

        const start = () => {
            cancelAnimationFrame(frame)
            if (reducedMotion.matches) {
                cursor = null
                draw()
                return
            }
            lastTime = performance.now()
            frame = requestAnimationFrame(animate)
        }

        const resize = () => {
            const scale = window.devicePixelRatio || 1
            width = canvas.clientWidth
            height = canvas.clientHeight
            canvas.width = width * scale
            canvas.height = height * scale
            ctx.setTransform(scale, 0, 0, scale, 0, 0)

            const count = Math.min(Math.round((width * height) / AREA_PER_PARTICLE), MAX_PARTICLES)
            particles = particles.slice(0, count)
            particles.forEach((particle) => {
                particle.x = Math.min(particle.x, width)
                particle.y = Math.min(particle.y, height)
            })
            while (particles.length < count) particles.push(createParticle())
            draw()
        }

        const handlePointerMove = (event: PointerEvent) => {
            if (event.pointerType === 'touch' || reducedMotion.matches) return
            cursor = { x: event.clientX, y: event.clientY }
        }

        const handlePointerLeave = () => {
            cursor = null
        }

        resize()
        start()

        window.addEventListener('resize', resize)
        window.addEventListener('pointermove', handlePointerMove)
        document.documentElement.addEventListener('pointerleave', handlePointerLeave)
        reducedMotion.addEventListener('change', start)

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('resize', resize)
            window.removeEventListener('pointermove', handlePointerMove)
            document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
            reducedMotion.removeEventListener('change', start)
        }
    }, [])

    return <canvas ref={canvasRef} className="background-effects" aria-hidden="true" />
}

export default Background
