"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Factory, Truck } from "lucide-react"

const stats = [
  {
    icon: Award,
    value: "5+",
    label: "Years Experience",
    description: "Trusted by professionals",
  },
  {
    icon: Users,
    value: "5K+",
    label: "Happy Customers",
    description: "Across the region",
  },
  {
    icon: Factory,
    value: "1",
    label: "Manufacturing Units",
    description: "State-of-the-art facilities",
  },
  {
    icon: Truck,
    value: "100+",
    label: "Projects Completed",
    description: "Monthly deliveries",
  },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-background pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div
            className={`transform transition-all duration-800 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 sm:mb-6 text-balance">
              Building Excellence Since 2016
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              Adhiplus has been at the forefront of construction material innovation, providing premium quality tile
              adhesives, epoxy solutions, and grout systems to professionals across the industry.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Our commitment to quality, innovation, and customer satisfaction has made us the preferred choice for
              contractors, architects, and builders who demand nothing but the best for their projects.
            </p>

            {/* Key Points */}
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 sm:mt-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-primary mb-1 text-sm sm:text-base">Quality Assurance</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Each product undergoes thorough on-site application testing to ensure optimal performance and customer satisfaction before reaching the market.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 sm:mt-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-primary mb-1 text-sm sm:text-base">Technical Support</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">Expert guidance from our experienced technical team</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 sm:mt-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-primary mb-1 text-sm sm:text-base">Sustainable Practices</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">Environmentally responsible manufacturing processes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div
            className={`transform transition-all duration-800 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <Card key={index} className="text-center p-4 sm:p-6 hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-0">
                      <div className="bg-accent/10 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent" />
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">{stat.value}</div>
                      <div className="font-semibold text-foreground mb-1 text-xs sm:text-sm">{stat.label}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground">{stat.description}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
