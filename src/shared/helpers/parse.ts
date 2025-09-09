import qs from 'qs'

export const getSearchParamsObj = (searchParams: URLSearchParams) => {
  const params: { [key: string]: string } = {}

  searchParams.forEach((value, key) => {
    params[key] = value
  })
  return params
}

export const getQueryParams = (obj: { [key: string]: any }): string => {
  const result: { [key: string]: any } = {}

  Object.entries(obj).forEach(([key, value]) => {
    if (value || value > 0) {
      result[key] = value
    }
  })

  return qs.stringify(result, { addQueryPrefix: true, arrayFormat: 'repeat' })
}
