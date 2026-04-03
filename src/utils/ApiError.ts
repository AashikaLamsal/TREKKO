
export class ApiError extends Error {
  statusCode: number;
  data: any;
  success: boolean;
  errors: any[];

  constructor(
    statusCode: number,
    message: string = "Something went wrong",
    errors: any[] = [],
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
      // Casting to any to prevent TypeScript errors in web environments.
      if (typeof (Error as any).captureStackTrace === 'function') {
        (Error as any).captureStackTrace(this, this.constructor);
      }
    }
  }
}
