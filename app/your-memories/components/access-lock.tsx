import { Lock } from 'lucide-react'

export function AccessDenied() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full mx-4">
        <div className="bg-card border-2 border-red-500/50 rounded-2xl p-8 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="font-playfair text-3xl text-foreground mb-3">
            Access Denied
          </h1>
          <p className="font-montserrat text-muted-foreground mb-6">
            You need the secret key to access this page.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
            <p className="mb-2">The correct URL format is:</p>
            <code className="text-xs bg-background px-3 py-2 rounded block">
              /your-memories?key=YOUR_SECRET_KEY
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}