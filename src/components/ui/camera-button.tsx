import * as React from "react"
import { Camera, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CameraButtonProps extends React.HTMLAttributes<HTMLDivElement> {
  onCapture?: (file: File) => void
  variant?: "camera" | "upload"
}

const CameraButton = React.forwardRef<HTMLDivElement, CameraButtonProps>(
  ({ className, onCapture, variant = "camera", ...props }, ref) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null)

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (file && onCapture) {
        onCapture(file)
      }
    }

    const handleClick = () => {
      fileInputRef.current?.click()
    }

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture={variant === "camera" ? "environment" : undefined}
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          onClick={handleClick}
          size="lg"
          className={cn(
            "w-full bg-gradient-primary shadow-glow border-0",
            "hover:shadow-medium transition-all duration-300",
            "text-primary-foreground font-semibold py-6"
          )}
        >
          {variant === "camera" ? (
            <>
              <Camera className="mr-2 h-5 w-5" />
              Take Photo
            </>
          ) : (
            <>
              <Upload className="mr-2 h-5 w-5" />
              Upload Photo
            </>
          )}
        </Button>
      </div>
    )
  }
)
CameraButton.displayName = "CameraButton"

export { CameraButton }