async function getDashboardData(query) {
  const destFetch = fetch(`http://localhost:3333/destinations?search=${query}`);
  const weaFetch = fetch(`http://localhost:3333/weathers?search=${query}`);
  const airFetch = fetch(`http://localhost:3333/airports?search=${query}`);

  const responses = await Promise.all([destFetch, weaFetch, airFetch]);
  const data = await Promise.all([
    responses[0].json(),
    responses[1].json(),
    responses[2].json(),
  ]);

  const dashboard = {
    city: data[0][0].name,
    country: data[0][0].country,
    temperature: data[1][0].temperature,
    weather: data[1][0].weather_description,
    airport: data[2][0].name,
  };

  console.log("Dashboard completa:", dashboard);

  console.log(
    `${dashboard.city} è in ${dashboard.country}.` +
      ` Today there are ${dashboard.temperature} degrees and the weather is ${dashboard.weather}.` +
      ` The main airport is ${dashboard.airport}`
  );

  return dashboard;
}

getDashboardData("london");
