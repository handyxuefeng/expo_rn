declare module 'urlcat' {
  export type Primitive = string | number | boolean | null | undefined
  export type ParamValue = Primitive | Primitive[] | Record<string, unknown>
  export type Params = Record<string, ParamValue>

  interface Urlcat {
    (baseUrl: string, path?: string, params?: Params): string
  }

  const urlcat: Urlcat
  export default urlcat
}

