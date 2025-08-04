import { AlertTriangle, RefreshCw } from "lucide-react"
import { Component, type ErrorInfo, type ReactNode } from "react"
import { Button } from "../ui/Button"
import { Typography } from "../ui/Typography"

interface Props {
	children: ReactNode
	fallback?: ReactNode
}

interface State {
	hasError: boolean
	error?: Error
}

class ErrorBoundary extends Component<Props, State> {
	public state: State = {
		hasError: false,
	}

	public static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error }
	}

	public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error("Uncaught error:", error, errorInfo)
	}

	private handleRetry = () => {
		this.setState({ hasError: false, error: undefined })
	}

	public render() {
		if (this.state.hasError) {
			if (this.props.fallback) {
				return this.props.fallback
			}

			return (
				<div className="min-h-96 flex items-center justify-center p-8">
					<div className="text-center max-w-md mx-auto">
						<div className="mb-6">
							<AlertTriangle className="w-16 h-16 text-red-500 mx-auto" />
						</div>

						<Typography variant="h4" className="mb-4">
							Something went wrong
						</Typography>

						<Typography variant="p" className="text-gray-600 mb-6">
							We're sorry! An unexpected error occurred. Please try refreshing
							the page.
						</Typography>

						<div className="space-y-4">
							<Button onClick={this.handleRetry}>
								<RefreshCw className="w-4 h-4 mr-2" />
								Try Again
							</Button>

							{process.env.NODE_ENV === "development" && this.state.error && (
								<details className="text-left bg-gray-100 p-4 rounded-lg text-sm">
									<summary className="cursor-pointer font-medium mb-2">
										Error Details
									</summary>
									<pre className="whitespace-pre-wrap text-red-600">
										{this.state.error.message}
										{"\n"}
										{this.state.error.stack}
									</pre>
								</details>
							)}
						</div>
					</div>
				</div>
			)
		}

		return this.props.children
	}
}

export default ErrorBoundary
