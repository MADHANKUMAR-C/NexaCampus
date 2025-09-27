export interface AppError {
  code: string
  message: string
  details?: any
  timestamp: Date
}

export class ErrorHandler {
  static createError(code: string, message: string, details?: any): AppError {
    return {
      code,
      message,
      details,
      timestamp: new Date(),
    }
  }

  static handleApiError(error: any): AppError {
    if (error.response) {
      // API responded with error status
      return this.createError(
        `API_ERROR_${error.response.status}`,
        error.response.data?.message || `API Error: ${error.response.status}`,
        error.response.data,
      )
    } else if (error.request) {
      // Network error
      return this.createError(
        "NETWORK_ERROR",
        "Unable to connect to server. Please check your internet connection.",
        error.request,
      )
    } else {
      // Other error
      return this.createError("UNKNOWN_ERROR", error.message || "An unexpected error occurred", error)
    }
  }

  static handleValidationError(field: string, message: string): AppError {
    return this.createError("VALIDATION_ERROR", `${field}: ${message}`, { field, message })
  }

  static handlePermissionError(action: string): AppError {
    return this.createError("PERMISSION_ERROR", `You don't have permission to ${action}`, { action })
  }
}

export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network connection failed. Please try again.",
  VALIDATION_ERROR: "Please check your input and try again.",
  PERMISSION_ERROR: "You don't have permission to perform this action.",
  NOT_FOUND: "The requested resource was not found.",
  SERVER_ERROR: "Server error occurred. Please try again later.",
  TIMEOUT_ERROR: "Request timed out. Please try again.",
  UNKNOWN_ERROR: "An unexpected error occurred. Please try again.",
}
