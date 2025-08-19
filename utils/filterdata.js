export const filterTheData = (query, data) => {
  const {industry, country, continent, is_seeking_funding, has_mvp} = query

  if (industry) {
    data = data.filter(item => {
      return industry.toLowerCase() === item.industry.toLowerCase()
    })
  }
  if (country) {
    data = data.filter(item => {
      return country.toLowerCase() === item.country.toLowerCase()
    })
  }
  if (continent) {
    data = data.filter(item => {
      return continent.toLowerCase() === item.continent.toLowerCase()
    })
  }
  if (is_seeking_funding) {
    data = data.filter(item => {
      const istrue = is_seeking_funding === 'true' 
      return istrue === item.is_seeking_funding
    })
  }
  if (has_mvp) {
    data = data.filter(item => {
      const istrue = has_mvp === 'true' 
      return istrue === item.has_mvp
    })
  }

  return data
}

export const filterPathData = (path, data) =>{
  const {field, term} = path
  try {
    data = data.filter( (item) => {
      return item[field].toLowerCase() === term.toLowerCase()
    }
  )
  } catch (err) {
    console.log(err)
  }
  return data
}