/** All SDK failures have a stable operation name and never retain raw request or response bodies. */
export class WeComError extends Error {
  constructor(
    readonly operation: string,
    message: string,
  ) {
    super(message)
    this.name = new.target.name
  }
}
export class ConfigurationError extends WeComError {}
export class PermissionError extends WeComError {}
export class RequestValidationError extends WeComError {
  constructor(
    operation: string,
    readonly fields: readonly string[],
  ) {
    super(operation, 'Invalid input for ' + operation + ' (' + fields.join(', ') + ')')
  }
}
export class ResponseValidationError extends WeComError {
  constructor(
    operation: string,
    readonly fields: readonly string[] = [],
  ) {
    super(
      operation,
      'Unexpected response for ' +
        operation +
        (fields.length ? ' (' + fields.join(', ') + ')' : ''),
    )
  }
}
export class ConnectionError extends WeComError {}
export class TimeoutError extends WeComError {
  constructor(operation: string) {
    super(operation, 'Request deadline exceeded')
  }
}
export class AbortError extends WeComError {
  constructor(operation: string) {
    super(operation, 'Request cancelled')
  }
}
export class HTTPError extends WeComError {
  constructor(
    operation: string,
    readonly status: number,
  ) {
    super(operation, 'HTTP ' + status + ' for ' + operation)
  }
}
export class APIError extends WeComError {
  readonly errmsg: string
  constructor(
    operation: string,
    readonly status: number,
    readonly errcode: number,
    message: unknown,
  ) {
    super(operation, 'WeCom error ' + errcode + ' for ' + operation)
    // WeCom may echo a credential, an IP, a phone number or a URL in the error detail.
    const summary = typeof message === 'string' ? message.split(/[,，:：;[\n]/, 1)[0]?.trim() : ''
    this.errmsg =
      summary &&
      /^(invalid (access_token|credential|userid|media_id)|access_token expired|api unauthorized|denied|system busy|forbidden|no permission|ok)$/i.test(
        summary,
      )
        ? summary
        : 'WeCom rejected the request'
  }
}
export class CallbackError extends WeComError {
  constructor(
    readonly code: 'config' | 'signature' | 'identity' | 'decrypt' | 'format' | 'reply' | 'ticket',
  ) {
    super('callback', 'Callback ' + code + ' error')
  }
}
