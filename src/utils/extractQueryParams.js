export function extractQueryParams(query){
    return query
    .slice(1)
    .split("&")
    .reduce((queyParams, param) => {
        const [key, value] = param.split("=");

        queyParams[key] = value

        return queyParams
    }, {})
}