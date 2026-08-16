
export class ApiError extends Error {
  statusCode: number;
  data: Record<string, unknown> | null;
  success: boolean;
  errors: Array<string | Error>;

  constructor(
    statusCode: number,
    message: string = "Something went wrong",
    errors: Array<string | Error> = [],
    stack: string = ""
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.success = false;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      // Fix: captureStackTrace is a V8-specific extension (Node.js). 
      if (typeof (Error as any).captureStackTrace === 'function') {
        (Error as any).captureStackTrace(this, this.constructor);
      }
    }
  }
}
