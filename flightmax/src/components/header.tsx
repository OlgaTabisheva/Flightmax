import { Plane } from "lucide-react"

export default function Header() {


  return (
 
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Plane className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold text-foreground">Flightmax</h1>
          </div>
        </div>
      </header>
  )}
